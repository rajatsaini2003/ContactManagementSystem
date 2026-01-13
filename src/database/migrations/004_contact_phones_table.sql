CREATE TABLE contactPhones (
  id INT IDENTITY(1,1)
    CONSTRAINT PK_contactPhones PRIMARY KEY,

  contactId INT NOT NULL,

  phoneType NVARCHAR(20) NOT NULL
    CONSTRAINT CK_contactPhones_type
    CHECK (phoneType IN ('primary','secondary','work','mobile','home','other')),

  phoneNumber NVARCHAR(50) NOT NULL,
  isPrimary BIT NOT NULL DEFAULT 0,

  createdAt DATETIME2 NOT NULL DEFAULT SYSDATETIME(),

  CONSTRAINT FK_contactPhones_contact
    FOREIGN KEY (contactId)
    REFERENCES contacts(id)
    ON DELETE CASCADE
);

CREATE INDEX IDX_contactPhones_contactId
  ON contactPhones(contactId);
