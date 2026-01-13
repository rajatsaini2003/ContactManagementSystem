const emailQueries = {
    INSERT_EMAIL: `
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
    GET_EMAIL_WITH_CONTACT: `
    SELECT id FROM contactEmails WHERE id = :emailId AND contactId = :contactId
    `,
    UPDATE_EMAIL:`
    UPDATE contactEmails
    SET
      emailType = COALESCE(:emailType, emailType),
      emailAddress = COALESCE(:emailAddress, emailAddress)
    OUTPUT INSERTED.*
    WHERE id = :emailId;
  `,
    DELETE_EMAIL: `
    DELETE FROM contactEmails
    WHERE id = :emailId;
  `,
}

module.exports = emailQueries