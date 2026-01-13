const addressQueries = {
    INSERT_ADDRESS: `
    INSERT INTO contactAddresses (
      contactId,
      addressType,
      streetAddress,
      streetAddress2,
      city,
      stateProvince,
      postalCode,
      country
    )
    OUTPUT INSERTED.*
    VALUES (
      :contactId,
      :addressType,
      :streetAddress,
      :streetAddress2,
      :city,
      :stateProvince,
      :postalCode,
      :country
    );
  `,
    GET_ADDRESS_WITH_CONTACT: `
    SELECT id FROM contactAddresses WHERE id = :addressId AND contactId = :contactId
    `,
  UPDATE_ADDRESS:`
    UPDATE contactAddresses
    SET
      addressType    = COALESCE(:addressType, addressType),
      streetAddress  = COALESCE(:streetAddress, streetAddress),
      streetAddress2 = COALESCE(:streetAddress2, streetAddress2),
      city           = COALESCE(:city, city),
      stateProvince  = COALESCE(:stateProvince, stateProvince),
      postalCode     = COALESCE(:postalCode, postalCode),
      country        = COALESCE(:country, country)
    OUTPUT INSERTED.*
    WHERE id = :addressId;

  `,
  DELETE_ADDRESS: `
    DELETE FROM contactAddresses
    WHERE id = :addressId;
  `,

}

module.exports = addressQueries