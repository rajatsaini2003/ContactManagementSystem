CREATE TABLE contactEmails (
  id INT IDENTITY(1,1)
    CONSTRAINT PK_contactEmails PRIMARY KEY,

  contactId INT NOT NULL,

  emailType NVARCHAR(20) NOT NULL
    CONSTRAINT CK_contactEmails_type
    CHECK (emailType IN ('primary','secondary','work','personal','other')),

  emailAddress NVARCHAR(255) NOT NULL,

  createdAt DATETIME2 NOT NULL DEFAULT SYSDATETIME(),

  CONSTRAINT FK_contactEmails_contact
    FOREIGN KEY (contactId)
    REFERENCES contacts(id)
    ON DELETE CASCADE
);

CREATE INDEX IDX_contactEmails_contactId
  ON contactEmails(contactId);
