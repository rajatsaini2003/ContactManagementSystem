const adminQueries = {
  GET_ALL_USERS: `
    SELECT * FROM users;
  `,

  FIND_USER_BY_EMAIL: `
    SELECT id, email FROM users WHERE email = :email;
  `,

  FIND_USER_BY_ID: `
    SELECT id, email, name, role, isActive FROM users WHERE id = :userId;
  `,

  FIND_USER_BY_EMAIL_EXCLUDING_ID: `
    SELECT id, email FROM users WHERE email = :email AND id != :userId;
  `,

  GET_USER_ACTIVITY_LOG: `
    SELECT *
    FROM userActivityLog
    WHERE user_id = :userId
    ORDER BY created_at DESC
  `,

  CREATE_USER: `
    INSERT INTO users (email, name, password, role)
    OUTPUT
      INSERTED.id,
      INSERTED.email,
      INSERTED.name,
      INSERTED.createdAt,
      INSERTED.role
    VALUES (:email, :name, :password, :role);
  `,
  UPDATE_USER: `
    UPDATE users
    SET
      name       = COALESCE(:name, name),
      email      = COALESCE(:email, email),
      password   = COALESCE(:password, password),
      role       = COALESCE(:role, role),
      isActive  = COALESCE(:isActive, isActive),
      updatedAt = SYSDATETIME()
    OUTPUT INSERTED.*
    WHERE id = :userId;
  `,
  DELETE_USER_BY_ID: `
    DELETE FROM users
    OUTPUT DELETED.id
    WHERE id = :userId
  `

};

module.exports = adminQueries;
