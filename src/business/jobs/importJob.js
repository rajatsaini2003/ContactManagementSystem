const path = require('node:path');
const fs = require('node:fs');
const { csvParserFromBuffer } = require('../../utilities/csvParser');
const transformJson = require('../../helpers/transformJson');
const { createContactSchema } = require('../../validators/requestValidation/contactSchema');
const AppError = require('../../exceptions/AppError');
const NotFoundException = require('../../exceptions/NotFoundException');
const {userActivityLogger, ACTION_TYPE_CONSTANTS} = require('../../helpers/userActivityLogger')
const logger = require('../../logger');
const BATCH_SIZE = 50;

class ImportJob{
    constructor(importJobRepository, contactRepository, blobService){
        this.contactRepository = contactRepository
        this.importJobRepository = importJobRepository;
        this.blobService = blobService;
    }
    async createImportJob(userId, file) {
      // Upload file to Azure Blob Storage
      const blobName = `imports/${userId}/${Date.now()}_${path.basename(file.originalname)}`;
      const blobUrl = await this.blobService.uploadImportCSV(file.path, blobName);
      
      // Delete local temp file after upload
      if (fs.existsSync(file.path)) {
        fs.unlinkSync(file.path);
      }

      const job = await this.importJobRepository.create({
        userId,
        filePath: blobUrl
      });

      await userActivityLogger(
        userId,
        ACTION_TYPE_CONSTANTS.IMPORT,
        'CONTACT',
        job.id,
        'Bulk contact import started'
      );

      return { jobId: job.id };
    }

    async getImportJob(userId, jobId) {
      const result = await this.importJobRepository.getImportJob(
        userId,
        jobId
      );

      if (!result) {
        throw new NotFoundException('Import Job');
      }

      return result;
    }

    async getAllImportJobs(userId){
      const result = await this.importJobRepository.getAllImportJobs(
        userId
      );

      if (!result) {
        throw new NotFoundException('Import Job');
      }
      return result;
    }

    async writeErrorCSV(jobId, errors){
      if (!errors.length) return null;

      const header = 'rowNumber,errorType,message,contact\n';
      const rows = errors
            .map(e => {
              const contactString =
                e.contact ? JSON.stringify(e.contact).replaceAll('"', '""') : '';

              return `${e.row},${e.type},"${e.message.replaceAll('"', '""')}","${contactString}"`;
            }).join('\n');
      const fileBuffer =  Buffer.from(header+rows);
      const fileName = `import-errors/${jobId}/${Date.now()}.csv`;
      return await this.blobService.uploadErrorCSV(fileBuffer, fileName)
    }

    async  processImportJob(job) {
      logger.info(`Processing import job ${job.id}`);

      let processed = 0;
      let failed = 0;
      let rowNumber = 1;
      const errorRows = [];

      try {
        // 1. Download CSV from blob and parse
        const csvBuffer = await this.blobService.downloadImportCSV(job.filePath);
        if (!csvBuffer) {
          throw new AppError('Failed to download import file from storage');
        }
        
        const rows = await csvParserFromBuffer(csvBuffer);
        if (!rows.length) {
          throw new AppError('Empty CSV file');
        }

        // 2. Transform CSV → JSON
        const transformedContacts = transformJson(rows);

        // 3. Batch processing
        const batches = this.chunkArray(transformedContacts, BATCH_SIZE);

        for (const batch of batches) {
          const validContacts = [];

          // 3a. Validation
          for (const contact of batch) {
            const { error, value } =
              createContactSchema.validate(contact, { abortEarly: false });

            if (error) {
              failed++;

              errorRows.push({
                row: rowNumber,
                type: 'VALIDATION',
                message: error.details.map(d => d.message).join('; '),
                contact:contact
              });

              rowNumber++;
              continue;
            }

            validContacts.push({ data: value, row: rowNumber });
            rowNumber++;
          }

          // 3b. Insert contacts
          for (const { data, row } of validContacts) {
            try {
              await this.contactRepository.createContact(job.userId, data);
              processed++;
            } catch (err) {
              failed++;

              errorRows.push({
                row,
                type: 'DB_INSERT',
                message: err.message,
                contact: data
              });

              logger.error('Insert failed', err);
            }
          }

          // 3c. Update progress
          await this.importJobRepository.updateJobProgress(
            job.id,
            processed + failed,
            failed
          );
        }

        // 4. Write error file (if needed)
        let errorFilePath = null;
        if (errorRows.length > 0) {
          errorFilePath = await this.writeErrorCSV(job.id, errorRows);
        }

        // 5. Complete job
        let finalStatus ='SUCCESS'
        if(failed > 0){
          finalStatus = failed === transformedContacts.length ? 'FAILED' : 'PARTIAL_SUCCESS'
        }
        await this.importJobRepository.completeJob(
          job.id,
          finalStatus,
          transformedContacts.length,
          processed,
          failed,
          errorFilePath
        );

        logger.info(`Import job ${job.id} completed`, {
          processed,
          failed
        });

      } catch (err) {
        logger.error(`Import job ${job.id} failed`, err);
        await this.importJobRepository.failJob(job.id);
      }
    }

    async lockNextPendingJob(){
      return await this.importJobRepository.lockNextPendingJob()
    }

    chunkArray(array, size) {
      const chunks = [];
      for (let i = 0; i < array.length; i += size) {
        chunks.push(array.slice(i, i + size));
      }
      return chunks;
    }
}

module.exports = ImportJob;