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

  GET_JOB_BY_ID: `
    SELECT * FROM importJobs 
    WHERE id = :jobId AND userId = :userId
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
  `
};

module.exports = jobQueries;
