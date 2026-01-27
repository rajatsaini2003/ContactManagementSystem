const contactQueries = {

    INSERT_CONTACT: `
        INSERT INTO contacts (
        userId,
        firstName,
        lastName,
        company,
        jobTitle,
        notes,
        isFavorite,
        avatarUrl
        )
        OUTPUT INSERTED.*
        VALUES (
        :userId,
        :firstName,
        :lastName,
        :company,
        :jobTitle,
        :notes,
        :isFavorite,
        :avatarUrl
        );
    `,
    GET_ALL_CONTACTS: `
      SELECT
        c.id,
        c.userId,
        c.firstName,
        c.lastName,
        c.company,
        c.jobTitle,
        c.notes,
        c.isFavorite,
        c.avatarUrl,

        ISNULL((
          SELECT
            cp.id,
            cp.phoneType,
            cp.phoneNumber,
            cp.isPrimary
          FROM contactPhones cp
          WHERE cp.contactId = c.id
          FOR JSON PATH
        ), '[]') AS phones,

        ISNULL((
          SELECT
            ce.id,
            ce.emailType,
            ce.emailAddress
          FROM contactEmails ce
          WHERE ce.contactId = c.id
          FOR JSON PATH
        ), '[]') AS emails,

        ISNULL((
          SELECT
            ca.id,
            ca.addressType,
            ca.streetAddress,
            ca.streetAddress2,
            ca.city,
            ca.stateProvince,
            ca.postalCode,
            ca.country
          FROM contactAddresses ca
          WHERE ca.contactId = c.id
          FOR JSON PATH
        ), '[]') AS addresses,

        ISNULL((
          SELECT
            cat.id,
            cat.name,
            cat.color
          FROM contactCategories cc
          JOIN categories cat ON cat.id = cc.categoryId
          WHERE cc.contactId = c.id
          FOR JSON PATH
        ), '[]') AS categories

      FROM contacts c
      WHERE c.userId = :userId
      ORDER BY c.createdAt DESC
      OFFSET :offset ROWS
      FETCH NEXT :limit ROWS ONLY;
    `,
    GET_ALL_CONTACTS_FOR_EXPORT: `
      SELECT
        c.id,
        c.userId,
        c.firstName,
        c.lastName,
        c.company,
        c.jobTitle,
        c.notes,
        c.isFavorite,
        c.avatarUrl,

        ISNULL((
          SELECT
            cp.id,
            cp.phoneType,
            cp.phoneNumber,
            cp.isPrimary
          FROM contactPhones cp
          WHERE cp.contactId = c.id
          FOR JSON PATH
        ), '[]') AS phones,

        ISNULL((
          SELECT
            ce.id,
            ce.emailType,
            ce.emailAddress
          FROM contactEmails ce
          WHERE ce.contactId = c.id
          FOR JSON PATH
        ), '[]') AS emails,

        ISNULL((
          SELECT
            ca.id,
            ca.addressType,
            ca.streetAddress,
            ca.streetAddress2,
            ca.city,
            ca.stateProvince,
            ca.postalCode,
            ca.country
          FROM contactAddresses ca
          WHERE ca.contactId = c.id
          FOR JSON PATH
        ), '[]') AS addresses,

        ISNULL((
          SELECT
            cat.id,
            cat.name,
            cat.color
          FROM contactCategories cc
          JOIN categories cat ON cat.id = cc.categoryId
          WHERE cc.contactId = c.id
          FOR JSON PATH
        ), '[]') AS categories

      FROM contacts c
      WHERE c.userId = :userId
      ORDER BY c.createdAt DESC;
    `,
    GET_CONTACTS_COUNT: `
    SELECT COUNT(*) AS totalCount
    FROM contacts
    WHERE userId = :userId;
    `,
    FIND_CONTACT_BY_ID: `
    SELECT id FROM contacts WHERE id = :contactId AND userId = :userId
    `,
    GET_CONTACT_BY_ID: `
        SELECT
        c.id,
        c.userId,
        c.firstName,
        c.lastName,
        c.company,
        c.jobTitle,
        c.notes,
        c.isFavorite,
        c.avatarUrl,
        c.createdAt,
        c.updatedAt,

        ISNULL((
            SELECT
            cp.id,
            cp.phoneType,
            cp.phoneNumber,
            cp.isPrimary
            FROM contactPhones cp
            WHERE cp.contactId = c.id
            FOR JSON PATH
        ), '[]') AS phones,

        ISNULL((
            SELECT
            ce.id,
            ce.emailType,
            ce.emailAddress
            FROM contactEmails ce
            WHERE ce.contactId = c.id
            FOR JSON PATH
        ), '[]') AS emails,

        ISNULL((
            SELECT
            ca.id,
            ca.addressType,
            ca.streetAddress,
            ca.streetAddress2,
            ca.city,
            ca.stateProvince,
            ca.postalCode,
            ca.country
            FROM contactAddresses ca
            WHERE ca.contactId = c.id
            FOR JSON PATH
        ), '[]') AS addresses,

        ISNULL((
            SELECT
            cat.id,
            cat.name,
            cat.color
            FROM contactCategories cc
            JOIN categories cat ON cat.id = cc.categoryId
            WHERE cc.contactId = c.id
            FOR JSON PATH
        ), '[]') AS categories

        FROM contacts c
        WHERE c.userId = :userId
        AND c.id = :contactId;
    `,
    UPDATE_CONTACT_CORE: `
        UPDATE contacts
        SET
        firstName  = COALESCE(:firstName, firstName),
        lastName   = COALESCE(:lastName, lastName),
        company    = COALESCE(:company, company),
        jobTitle   = COALESCE(:jobTitle, jobTitle),
        notes      = COALESCE(:notes, notes),
        isFavorite = COALESCE(:isFavorite, isFavorite),
        avatarUrl  = COALESCE(:avatarUrl, avatarUrl),
        updatedAt  = SYSDATETIME()
        OUTPUT INSERTED.*
        WHERE id = :contactId
        AND userId = :userId;
    `,
    DELETE_CONTACT_BY_ID: `
        DELETE FROM contacts
        OUTPUT DELETED.*
        WHERE id = :contactId
        AND userId = :userId;
    `,
    CREATE_IMPORT_JOB: `
      INSERT INTO importJobs (
        userId,
        filePath,
        status,
        totalRows,
        processedRows,
        failedRows
      )
      OUTPUT
        INSERTED.id,
        INSERTED.userId,
        INSERTED.status,
        INSERTED.createdAt
      VALUES (
        :userId,
        :filePath,
        'PENDING',
        NULL,
        0,
        0
      );
    `,
  
   SEARCH: `
    SELECT
      id,
      firstname,
      lastname,
      company
    FROM contacts
    WHERE userId = :userId
      AND (
        firstname LIKE CONCAT( '%', :keyword, '%')
        OR company LIKE CONCAT('%', :keyword, '%')
      )
  `,
  FILTER_BY_CATEGORY:`
  SELECT DISTINCT c.id, c.firstName, c.lastName, company
  FROM contacts c
  INNER JOIN contactCategories cc
    ON cc.contactId = c.id
  WHERE cc.categoryId = :categoryId
    AND c.userId = :userId;
`,
  FIND_DUPLICATE: `
      SELECT TOP 1 c.id 
      FROM contacts c
      INNER JOIN contactPhones cp ON c.id = cp.contactId
      WHERE cp.phoneNumber = :primaryPhone 
      AND c.userId = :userId
  `
};

module.exports = contactQueries