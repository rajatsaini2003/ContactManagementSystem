const fs = require('node:fs');
const logger = require('../../logger');
class CleanupJob{
    constructor(cronJobRepository, blobService){
        this.cronJobRepository = cronJobRepository;
        this.blobService = blobService;
    }
    // SUCCESS imports -> delete main CSV after 1 day
    async cleanSuccessfulImportFiles() {
        logger.info("Running cleanup job for successful imports");
        const jobs = await this.cronJobRepository.getSuccessfulImports(1);

        for (const job of jobs) {
            try {
                // Delete import CSV from blob storage
                if (job.filePath) {
                    await this.blobService.deleteImportCSV(job.filePath);
                }

                await this.cronJobRepository.markFileCleaned(job.id);

                logger.info('Successful import file cleaned', {
                    jobId: job.id
                });

            } catch (err) {
                logger.error('Failed to clean successful import file', {
                    jobId: job.id,
                    error: err.message
                });
            }
        }
    }
    // FAILED / PARTIAL imports -> delete CSV + error file after 7 days
    async cleanFailedImportFiles() {
        logger.info("Running cleanup job for unsuccessful imports");
        const jobs = await this.cronJobRepository.getExpiredFailedImports(7);
        for (const job of jobs) {
            try {
                // Delete import CSV from blob storage
                if (job.filePath) {
                    await this.blobService.deleteImportCSV(job.filePath);
                    await this.cronJobRepository.markFileCleaned(job.id);
                }

                // Delete error CSV from blob storage
                if(job.errorFilePath){
                    await this.blobService.deleteErrorCSV(job.errorFilePath)
                    await this.cronJobRepository.markErrorFileCleaned(job.id);
                }

                logger.info('Expired import files cleaned', {
                    jobId: job.id
                });

            } catch (err) {
                logger.error('Failed to clean expired import files', {
                    jobId: job.id,
                    error: err.message
                });
            }
        }
    }


}

module.exports = CleanupJob;