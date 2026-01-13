const categoryQueries = {
 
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
};



module.exports =  categoryQueries;
