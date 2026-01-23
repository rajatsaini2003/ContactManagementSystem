const jobQueries = {
  CREATE_IMPORT_JOB: `
    INSERT INTO importJobs (
      userId, filePath, status, processedRows, failedRows
    )
    OUTPUT INSERTED.*
    VALUES (
      :userId, :filePath, 'PENDING', 0, 0
    )
  `,
  GET_IMPORT_ERROR_FILE: `
    SELECT errorFilePath
    FROM importJobs
    WHERE id = :jobId
    AND userId = :userId
  `
,

  GET_JOB_BY_ID: `
    SELECT id,status,totalRows,processedRows,failedRows FROM importJobs 
    WHERE id = :jobId AND userId = :userId
  `,
   GET_ALL_JOBS: `
    SELECT id, status,totalRows,createdAt FROM importJobs 
    WHERE userId = :userId
  `,

  LOCK_NEXT_PENDING_JOB: `
    UPDATE importJobs
    SET
      status = 'PROCESSING',
      startedAt = SYSDATETIME(),
      updatedAt = SYSDATETIME()
    OUTPUT INSERTED.*
    WHERE id = (
      SELECT TOP 1 id
      FROM importJobs WITH (ROWLOCK, READPAST)
      WHERE status = 'PENDING'
      ORDER BY id
    )
  `,

  UPDATE_JOB_PROGRESS: `
    UPDATE importJobs
    SET
      processedRows = :processedRows,
      failedRows = :failedRows,
      updatedAt = SYSDATETIME()
    WHERE id = :jobId
  `,

  COMPLETE_JOB: `
    UPDATE importJobs
    SET
      status = :status,
      totalRows = :totalRows,
      processedRows = :processedRows,
      failedRows = :failedRows,
      errorFilePath = :errorFilePath,
      completedAt = SYSDATETIME(),
      updatedAt = SYSDATETIME()
    WHERE id = :jobId
  `,

  FAIL_JOB: `
    UPDATE importJobs
    SET
      status = 'FAILED',
      updatedAt = SYSDATETIME()
    WHERE id = :jobId
  `,

 VERIFY_BACKUP: `RESTORE VERIFYONLY FROM DISK = :filePath`,
  GET_SUCCESSFUL_IMPORTS: `
    SELECT id, filePath
    FROM importJobs
    WHERE status = 'SUCCESS'
      AND completedAt < :cutoffDate
      AND fileCleanedAt IS NULL
  `,

  GET_EXPIRED_IMPORTS: `
    SELECT
      id,
      filePath,
      errorFilePath
    FROM importJobs
    WHERE status IN ('FAILED', 'PARTIAL_SUCCESS')
      AND completedAt < :cutoffDate
      AND (
        (filePath IS NOT NULL AND fileCleanedAt IS NULL)
        OR
        (errorFilePath IS NOT NULL AND errorFileCleanedAt IS NULL)
      )
  `,


  MARK_FILE_CLEANED: `
    UPDATE importJobs
    SET fileCleanedAt = GETDATE()
    WHERE id = :jobId
  `,
  MARK_ERROR_FILE_CLEANED: `
    UPDATE importJobs
    SET errorFileCleanedAt  = GETDATE()
    WHERE id = :jobId
  `

};

module.exports = jobQueries;
