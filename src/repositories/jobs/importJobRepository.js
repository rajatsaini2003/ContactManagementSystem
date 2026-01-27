const { QueryTypes } = require('sequelize');
const jobQueries = require('../../utilities/sqlQueries/jobQueries');

class ImportJobRepository {
  constructor({ sequelize }) {
    this.sequelize = sequelize;
  }

  async create({ userId, filePath }) {
    const [rows] = await this.sequelize.query(
      jobQueries.CREATE_IMPORT_JOB,
      {
        replacements: { userId, filePath },
        type: QueryTypes.INSERT
      }
    );

    return rows?.[0] || null;
  }

  async getImportJob(userId, jobId) {
    const [rows] = await this.sequelize.query(
      jobQueries.GET_JOB_BY_ID,
      {
        replacements: {
          userId,
          jobId
        }
      }
    );
    return rows?.[0] || null;
  }
    async getAllImportJobs(userId) {
    const [rows] = await this.sequelize.query(
      jobQueries.GET_ALL_JOBS,
      {
        replacements: {
          userId
        }
      }
    );
    return rows || null;
  }

  async lockNextPendingJob() {
    const [rows] = await this.sequelize.query(
      jobQueries.LOCK_NEXT_PENDING_JOB,
      { type: QueryTypes.UPDATE }
    );

    return rows?.[0] || null;
  }

  async updateJobProgress(jobId, processedRows, failedRows) {
    await this.sequelize.query(
      jobQueries.UPDATE_JOB_PROGRESS,
      {
        replacements: { jobId, processedRows, failedRows },
        type: QueryTypes.UPDATE
      }
    );
  }

  async completeJob(jobId, status, totalRows, processedRows, failedRows, errorFilePath) {
    await this.sequelize.query(
      jobQueries.COMPLETE_JOB,
      {
        replacements: {
          jobId,
          status,
          totalRows,
          processedRows,
          failedRows,
          errorFilePath
        },
        type: QueryTypes.UPDATE
      }
    );
  }

  async failJob(jobId) {
    await this.sequelize.query(
      jobQueries.FAIL_JOB,
      {
        replacements: { jobId },
        type: QueryTypes.UPDATE
      }
    );
  }

  async getImportErrorFile(jobId, userId) {
    const rows = await this.sequelize.query(
      jobQueries.GET_IMPORT_ERROR_FILE,
      {
        replacements: { jobId, userId },
        type: QueryTypes.SELECT
      }
    );

    return rows[0]?.errorFilePath || null;
  }

  
}

module.exports = ImportJobRepository;
