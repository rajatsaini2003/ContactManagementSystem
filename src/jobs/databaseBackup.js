const cron= require('node-cron')
const container = require('../container');

const databaseBackupJobBL = container.resolve('databaseBackupJobBL');

// daily at 2:00 AM
cron.schedule('0 2 * * *', () => {
    databaseBackupJobBL.createbackup();
});


