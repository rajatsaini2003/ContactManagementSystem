'use strict';
const container = require('../container');
const logger = require('../logger');

const importJobBL = container.resolve('importJobBL');
const sequelize = container.resolve('sequelize');

const POLL_INTERVAL_MS = 3000;


const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

let shouldRun = true;

async function startWorker() {
  logger.info('Import worker started');

  process.on('SIGTERM', () => {
    logger.info('SIGTERM received. Shutting down worker...');
    shouldRun = false;
  });

  process.on('SIGINT', () => {
    logger.info('SIGINT received. Shutting down worker...');
    shouldRun = false;
  });

  try {
    await sequelize.authenticate();
    logger.info('Database connected');
  } catch (err) {
    logger.error('DB connection failed', err);
    process.exit(1);
  }

  while (shouldRun) {
    try {
      const job = await importJobBL.lockNextPendingJob();

      if (!job) {
        await sleep(POLL_INTERVAL_MS);
        continue;
      }

      await importJobBL.processImportJob(job);

    } catch (err) {
      logger.error('Worker loop error', err);
      await sleep(POLL_INTERVAL_MS);
    }
  }

  logger.info('Import worker stopped gracefully');
}

startWorker();
