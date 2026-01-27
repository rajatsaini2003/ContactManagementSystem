const cron= require('node-cron')
const logger = require('../logger')
const container = require('../container');

const cleanupJobBL = container.resolve('cleanupJobBL');

// Every 6 hours
cron.schedule('0 */6 * * *', async () => {
  try {
    await cleanupJobBL.cleanSuccessfulImportFiles();
  } catch (err) {
    logger.error('Cleanup job failed', {
      job: 'cleanSuccessfulImports',
      error: err.message
    });
  }
});

// daily at 4:30 AM
cron.schedule('30 4 * * *', async () => {
  try {
    await cleanupJobBL.cleanFailedImportFiles();
  } catch (err) {
    logger.error('Cleanup job failed', {
      job: 'cleanSuccessfulImports',
      error: err.message
    });
  }
});

