const userQueries ={
  FIND_USER_BY_EMAIL : `
    SELECT *
    FROM users
    WHERE email = :email;
  `,

  CREATE_USER : `
    INSERT INTO users (email, name, password)
    OUTPUT
      INSERTED.id,
      INSERTED.email,
      INSERTED.name,
      INSERTED.createdAt,
      INSERTED.role
    VALUES (:email, :name, :password);
  `,
  INSERT_USER_ACTIVITY_LOG: `
    INSERT INTO userActivityLog (
      user_id,
      action_type,
      entity_type,
      entity_id,
      details,
      ip_address
    )
    OUTPUT INSERTED.*
    VALUES (
      :userId,
      :actionType,
      :entityType,
      :entityId,
      :description,
      :ipAddress
    );
  `
}
module.exports = userQueries;