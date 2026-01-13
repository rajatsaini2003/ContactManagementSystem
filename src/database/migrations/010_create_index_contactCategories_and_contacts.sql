CREATE INDEX IDX_contacts_userId_createdAt
ON contacts(userId, createdAt DESC);

CREATE INDEX IDX_contactCategories_contactId
ON contactCategories(contactId);