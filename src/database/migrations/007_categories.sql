CREATE TABLE categories (
  id INT IDENTITY(1,1)
    CONSTRAINT PK_categories PRIMARY KEY,

  userId UNIQUEIDENTIFIER NOT NULL,

  name NVARCHAR(100) NOT NULL,
  color NVARCHAR(7),
  description NVARCHAR(MAX),

  createdAt DATETIME2 NOT NULL DEFAULT SYSDATETIME(),

  CONSTRAINT FK_categories_user
    FOREIGN KEY (userId)
    REFERENCES users(id)
    ON DELETE CASCADE
);

CREATE INDEX IDX_categories_userId
  ON categories(userId);
