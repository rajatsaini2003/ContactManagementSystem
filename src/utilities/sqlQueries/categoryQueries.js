const categoryQueries = {
  CREATE_CATEGORY:`
    INSERT INTO categories (
    userId,
    name,
    color,
    description
    )
    OUTPUT INSERTED.*
    VALUES (
      :userId,
      :name,
      :color,
      :description
    );
  `,
  GET_ALL_CATEGORIES: `
    SELECT
    id,
    name,
    color,
    description 
    FROM categories
    WHERE userId = :userId
  `,
  UPDATE_CATEGORY: `
    UPDATE categories
    SET
      name = COALESCE(:name, name),
      color = COALESCE(:color, color),
      description = COALESCE(:description, description)
    OUTPUT INSERTED.*
    WHERE id = :categoryId 
    AND userId = :userId;

  `,
  DELETE_CATEGORY: `
  DELETE FROM categories 
  WHERE userId= :userId
  AND id= :categoryId`
  ,
  GET_CATEGORY_BY_ID: `
    SELECT id, name
    FROM categories
    WHERE id = :categoryId
      AND userId = :userId
  `,
  
  REMOVE_CATEGORY:`
    DELETE FROM contactCategories
    WHERE contactId = :contactId
    AND categoryId = :categoryId
     `
  ,
  CHECK_CONTACT_CATEGORY: `
    SELECT 1
    FROM contactCategories
    WHERE contactId = :contactId
      AND categoryId = :categoryId
  `,
  INSERT_CATEGORY: `
    INSERT INTO contactCategories (
      contactId,
      categoryId
    )
    VALUES (
      :contactId,
      :categoryId
    );
  `,
  DELETE_CONTACT_CATEGORIES: `
    DELETE FROM contactCategories
    WHERE contactId = :contactId;
  `,
  VALIDATE_CATEGORIES:`
    SELECT id
    FROM categories
    WHERE id IN (:categoryIds)
      AND userId = :userId;
  `

};



module.exports =  categoryQueries;
