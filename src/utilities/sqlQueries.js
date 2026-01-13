/**
 * sqlQueries.js
 * ---------------------------------------------------
 * Centralized SQL queries for Contact Management App
 * Aligned with normalized schema and PATCH semantics
 * ---------------------------------------------------
 */

/* ===========================
   USER / AUTH QUERIES
   =========================== */

const findUserByEmail = `
  SELECT *
  FROM users
  WHERE email = :email;
`;

const createUser = `
  INSERT INTO users (email, name, password)
  OUTPUT
    INSERTED.id,
    INSERTED.email,
    INSERTED.name,
    INSERTED.createdAt,
    INSERTED.role
  VALUES (:email, :name, :password);
`;

const createRefreshToken = `
  INSERT INTO refreshToken (userId, tokenHash, expiresAt)
  OUTPUT INSERTED.*
  VALUES (:userId, :tokenHash, :expiresAt);
`;


/* ===========================
   CONTACT QUERIES
   =========================== */

const contactQueries = {

  /* ---------- CREATE ---------- */

  insertContact: `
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

  insertPhone: `
    INSERT INTO contactPhones (
      contactId,
      phoneType,
      phoneNumber,
      isPrimary
    )
    OUTPUT INSERTED.*
    VALUES (
      :contactId,
      :phoneType,
      :phoneNumber,
      :isPrimary
    );
  `,

  insertEmail: `
    INSERT INTO contactEmails (
      contactId,
      emailType,
      emailAddress
    )
    OUTPUT INSERTED.*
    VALUES (
      :contactId,
      :emailType,
      :emailAddress
    );
  `,

  insertAddress: `
    INSERT INTO contactAddresses (
      contactId,
      addressType,
      streetAddress,
      streetAddress2,
      city,
      stateProvince,
      postalCode,
      country
    )
    OUTPUT INSERTED.*
    VALUES (
      :contactId,
      :addressType,
      :streetAddress,
      :streetAddress2,
      :city,
      :stateProvince,
      :postalCode,
      :country
    );
  `,

  insertCategory: `
    INSERT INTO contactCategories (
      contactId,
      categoryId
    )
    VALUES (
      :contactId,
      :categoryId
    );
  `,

  /* ---------- READ (LIST) ---------- */

    getAllContacts: `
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
    
    getContactsCount: `
    SELECT COUNT(*) AS totalCount
    FROM contacts
    WHERE userId = :userId;
    `,
    
    findContactById: `
    SELECT id FROM contacts WHERE id = :contactId AND userId = :userId
    `,
    getPhoneWithContact: `
    SELECT id FROM contactPhones WHERE id = :phoneId AND contactId = :contactId
    `,
    getEmailWithContact: `
    SELECT id FROM contactEmails WHERE id = :emailId AND contactId = :contactId
    `,
    getAddressWithContact: `
    SELECT id FROM contactAddresses WHERE id = :addressId AND contactId = :contactId
    `,
  /* ---------- READ (DETAIL) ---------- */

  getContactById: `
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
  
  /* ---------- UPDATE (PATCH) ---------- */

  updateContactcore: `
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
  updatePhone:`
    UPDATE contactPhones
    SET
      phoneType = COALESCE(:phoneType, phoneType),
      phoneNumber = COALESCE(:phoneNumber, phoneNumber),
      isPrimary = COALESCE(:isPrimary, isPrimary)
    OUTPUT INSERTED.*
    WHERE id = :phoneId;

  `,
  updateEmail:`
    UPDATE contactEmails
    SET
      emailType = COALESCE(:emailType, emailType),
      emailAddress = COALESCE(:emailAddress, emailAddress)
    OUTPUT INSERTED.*
    WHERE id = :emailId;
  `,
  updateAddress:`
    UPDATE contactAddresses
    SET
      addressType    = COALESCE(:addressType, addressType),
      streetAddress  = COALESCE(:streetAddress, streetAddress),
      streetAddress2 = COALESCE(:streetAddress2, streetAddress2),
      city           = COALESCE(:city, city),
      stateProvince  = COALESCE(:stateProvince, stateProvince),
      postalCode     = COALESCE(:postalCode, postalCode),
      country        = COALESCE(:country, country)
    OUTPUT INSERTED.*
    WHERE id = :addressId;

  `,
/* ---------- Sub Resource DELETE ---------- */
  deletePhone: `
    DELETE FROM contactPhones
    WHERE id = :phoneId;
  `,

  deleteEmail: `
    DELETE FROM contactEmails
    WHERE id = :emailId;
  `,

  deleteAddress: `
    DELETE FROM contactAddresses
    WHERE id = :addressId;
  `,

  deleteContactCategories: `
    DELETE FROM contactCategories
    WHERE contactId = :contactId;
  `,

  /* ---------- DELETE ---------- */

  deleteContactById: `
    DELETE FROM contacts
    OUTPUT DELETED.*
    WHERE id = :contactId
      AND userId = :userId;
  `
};


/* ===========================
   USER ACTIVITY LOG
   =========================== */

const userQueries = {
  insertUserActivityLog: `
    INSERT INTO userActivityLog (
      user_id,
      action_type,
      entity_type,
      entity_id
    )
    OUTPUT INSERTED.*
    VALUES (
      :userId,
      :actionType,
      :entityType,
      :entityId
    );
  `
};


/* ===========================
   EXPORTS
   =========================== */

module.exports = {
  findUserByEmail,
  createUser,
  createRefreshToken,
  contactQueries,
  userQueries
};
