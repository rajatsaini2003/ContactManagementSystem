const { QueryTypes } = require("sequelize");
const jobQueries = require("../../utilities/sqlQueries/jobQueries");

class CronJobRepository{
    constructor({ sequelize }) {
        this.sequelize = sequelize;
    }
    async getSuccessfulImports(days) {
         const cutoffDate = new Date(
            Date.now() - days * 24 * 60 * 60 * 1000
        );

        return this.sequelize.query(
            jobQueries.GET_SUCCESSFUL_IMPORTS,
            {
            replacements: { cutoffDate },
            type: QueryTypes.SELECT
            }
        );
    }

    async getExpiredFailedImports(days) {
        const cutoffDate = new Date(
            Date.now() - days * 24 * 60 * 60 * 1000
        );

        return this.sequelize.query(
            jobQueries.GET_EXPIRED_IMPORTS,
            {
                replacements: { cutoffDate },
                type: QueryTypes.SELECT
            }
        );
    }



    async markFileCleaned(jobId){
        await this.sequelize.query(
            jobQueries.MARK_FILE_CLEANED,
            {
                replacements:{jobId},
                type: QueryTypes.UPDATE
            }
        )
    }
    async markErrorFileCleaned(jobId){
        await this.sequelize.query(
            jobQueries.MARK_ERROR_FILE_CLEANED,
            {
                replacements:{jobId},
                type:QueryTypes.UPDATE
            }
        )
    }
    async createBackup(filePath) {
        const dbName = process.env.DB_NAME; 

        const sql = `
            BACKUP DATABASE [${dbName}]
            TO DISK = N'${filePath}'
            WITH INIT
        `;

        await this.sequelize.query(sql, {
            type: QueryTypes.RAW
        });
    }

    async verifyBackup(filePath) {

        await this.sequelize.query(jobQueries.VERIFY_BACKUP, {
            replacements:{
                filePath
            },
            type: QueryTypes.RAW
        });
    }

}

module.exports = CronJobRepository;