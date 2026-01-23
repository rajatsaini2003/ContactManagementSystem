const phoneQueries = {
    INSERT_PHONE: `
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
    GET_PHONE_WITH_CONTACT: `
     SELECT id FROM contactPhones WHERE id = :phoneId AND contactId = :contactId
    `,
    FIND_DUPLICATE_PHONE: `
    SELECT TOP 1 id FROM contactPhones 
    WHERE contactId = :contactId AND phoneNumber = :phoneNumber
    `,
    FIND_PRIMARY_PHONE: `
    SELECT TOP 1 id FROM contactPhones 
    WHERE contactId = :contactId AND isPrimary = 1
    `,
    UNSET_PRIMARY_PHONES: `
    UPDATE contactPhones 
    SET isPrimary = 0 
    WHERE contactId = :contactId AND isPrimary = 1
    `,
    UPDATE_PHONE:`
        UPDATE contactPhones
        SET
        phoneType = COALESCE(:phoneType, phoneType),
        phoneNumber = COALESCE(:phoneNumber, phoneNumber),
        isPrimary = COALESCE(:isPrimary, isPrimary)
        OUTPUT INSERTED.*
        WHERE id = :phoneId;
    `,
    DELETE_PHONE: `
    DELETE FROM contactPhones
    WHERE id = :phoneId;
  `,
}
module.exports = phoneQueries;