CREATE TABLE refreshToken (
  id INT IDENTITY(1,1)
    CONSTRAINT PK_refreshToken PRIMARY KEY,

  userId UNIQUEIDENTIFIER NOT NULL,

  tokenHash NVARCHAR(255) NOT NULL,
  expiresAt DATETIME2 NOT NULL,

  revoked BIT NOT NULL DEFAULT 0,
  replacedByToken NVARCHAR(255),

  createdAt DATETIME2 NOT NULL DEFAULT SYSDATETIME(),

  CONSTRAINT FK_refreshToken_user
    FOREIGN KEY (userId)
    REFERENCES users(id)
    ON DELETE CASCADE
);

CREATE INDEX IDX_refreshToken_userId
  ON refreshToken(userId);
