CREATE TABLE contactCategories (
  contactId INT NOT NULL,
  categoryId INT NOT NULL,

  assignedAt DATETIME2 NOT NULL DEFAULT SYSDATETIME(),

  CONSTRAINT PK_contactCategories
    PRIMARY KEY (contactId, categoryId),

  -- Cascade when a CONTACT is deleted
  CONSTRAINT FK_cc_contact
    FOREIGN KEY (contactId)
    REFERENCES contacts(id)
    ON DELETE CASCADE,

  -- NO cascade when a CATEGORY is deleted
  CONSTRAINT FK_cc_category
    FOREIGN KEY (categoryId)
    REFERENCES categories(id)
    ON DELETE NO ACTION
);
