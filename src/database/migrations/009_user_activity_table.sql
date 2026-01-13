CREATE TABLE userActivityLog (
  id INT IDENTITY(1,1)
    CONSTRAINT PK_userActivityLog PRIMARY KEY,

  user_id UNIQUEIDENTIFIER,

  action_type NVARCHAR(30) NOT NULL
    CONSTRAINT CK_userActivityLog_action
    CHECK (action_type IN (
      'login','logout','create','update',
      'delete','export','import','settings_change'
    )),

  entity_type NVARCHAR(50),
  entity_id INT,
  ip_address NVARCHAR(45),
  details NVARCHAR(MAX),

  created_at DATETIME2 NOT NULL DEFAULT SYSDATETIME(),

  CONSTRAINT FK_userActivityLog_user
    FOREIGN KEY (user_id)
    REFERENCES users(id)
);
