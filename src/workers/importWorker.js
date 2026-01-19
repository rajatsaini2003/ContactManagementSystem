const { getSequelizeInstance } = require('../database/databaseConnection');
const ImportJobRepository = require('../repositories/contact/importJobRepository');
const ContactRepository = require('../repositories/contact/contactRepository');

const csvParser = require('../utilities/csvParser');
const transformJson = require('../helpers/transformJson');
const { createContactSchema } = require('../validators/requestValidation/contactSchema');

const fs = require('node:fs');
const logger = require('../logger');

const sequelize = getSequelizeInstance();
const importJobRepository = new ImportJobRepository(sequelize);
const contactRepository = new ContactRepository(sequelize);

const POLL_INTERVAL_MS = 3000;
const BATCH_SIZE = 50;

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

function chunkArray(array, size) {
  const chunks = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
}

async function processImportJob(job) {
  logger.info(`Processing import job ${job.id}`);

  let processed = 0;
  let failed = 0;

  try {
    //  Parse CSV file
    const rows = await csvParser({ path: job.filePath });
    if (!rows.length) {
      throw new Error('Empty CSV');
    }

    //  ransform csv to json
    const transformedContacts = transformJson(rows);

    //  Batch processing
    const batches = chunkArray(transformedContacts, BATCH_SIZE);

    for (const batch of batches) {
      const validContacts = [];

      for (const contact of batch) {
        const { error, value } =
          createContactSchema.validate(contact, { abortEarly: false });

        if (error) {
          failed++;
          logger.warn('Validation failed', error.details);
          continue;
        }

        validContacts.push(value);
      }

      // Insert batch sequentially (safe)
      for (const contact of validContacts) {
        try {
          await contactRepository.createContact(job.userId, contact);
          processed++;
        } catch (err) {
          failed++;
          logger.error('Insert failed', err);
        }
      }

      //  Update progress after each batch
      await importJobRepository.updateJobProgress(
        job.id,
        processed + failed,
        failed
      );
    }

    //  Complete job
    const finalStatus =
      failed > 0 ? 'COMPLETED_WITH_ERRORS' : 'COMPLETED';

    await importJobRepository.completeJob(
      job.id,
      finalStatus,
      transformedContacts.length,
      processed,
      failed
    );

    // Cleanup file
    if (fs.existsSync(job.filePath)) {
      fs.unlinkSync(job.filePath);
    }

    logger.info(`Import job ${job.id} completed`);
  } catch (err) {
    logger.error(`Import job ${job.id} failed`, err);
    await importJobRepository.failJob(job.id);
  }
}

let shouldRun = true;


async function startWorker() {
    logger.info('Import worker started');
    
    try {
    await sequelize.authenticate();
    logger.info('Database connected');
  } catch (err) {
    logger.error('DB connection failed', err);
    process.exit(1);
  }

  while (shouldRun) {
      process.on('SIGTERM', () => {
        logger.info('SIGTERM received. Shutting down worker...');
        shouldRun = false;
      });
      
      process.on('SIGINT', () => {
        logger.info('SIGINT received. Shutting down worker...');
        shouldRun = false;
      });
    try {
      const job = await importJobRepository.lockNextPendingJob();

      if (!job) {
        await sleep(POLL_INTERVAL_MS);
        continue;
      }

      await processImportJob(job);
    } catch (err) {
      logger.error('Worker loop error', err);
      await sleep(POLL_INTERVAL_MS);
    }
  }

  logger.info('Worker stopped gracefully');
}

startWorker();

