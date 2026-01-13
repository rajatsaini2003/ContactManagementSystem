CREATE TABLE contactAddresses (
  id INT IDENTITY(1,1)
    CONSTRAINT PK_contactAddresses PRIMARY KEY,

  contactId INT NOT NULL,

  addressType NVARCHAR(20) NOT NULL
    CONSTRAINT CK_contactAddresses_type
    CHECK (addressType IN ('home','work','other')),

  streetAddress NVARCHAR(255),
  streetAddress2 NVARCHAR(255),
  city NVARCHAR(100),
  stateProvince NVARCHAR(100),
  postalCode NVARCHAR(20),
  country NVARCHAR(100),

  createdAt DATETIME2 NOT NULL DEFAULT SYSDATETIME(),

  CONSTRAINT FK_contactAddresses_contact
    FOREIGN KEY (contactId)
    REFERENCES contacts(id)
    ON DELETE CASCADE
);

CREATE INDEX IDX_contactAddresses_contactId
  ON contactAddresses(contactId);
