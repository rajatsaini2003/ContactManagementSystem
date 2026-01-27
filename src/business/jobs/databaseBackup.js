const logger = require('../../logger')
class DatabaseBackup{
    constructor({ cronJobRepository }){
        this.cronJobRepository = cronJobRepository;
    }
    async createbackup(){
        try {
            
            const fileName = `ContactDb_${Date.now()}.bak`;
            //set path
            const path = `C:\\DatabaseBackupTemp\\${fileName}`;
            // create backup
            const result = await this.cronJobRepository.createBackup(path);
            logger.info('backup created');
            //verify backup
            await this.cronJobRepository.verifyBackup(path);
            logger.info('backup verified');
            return result;
        } catch (err) {
            logger.error(err,err.stack)
        }
    }
}

module.exports = DatabaseBackup;