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