const cron= require('node-cron')

const {databaseBackupJobBL} = require('../container/index')

// daily at 2:00 AM
cron.schedule('0 2 * * *', () => {
    databaseBackupJobBL.createbackup();
});


