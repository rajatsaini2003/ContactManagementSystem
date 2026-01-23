const {
  idParamSchema,
  userIdParamSchema,
  contactPhoneParamsSchema,
  contactEmailParamsSchema,
  contactAddressParamsSchema,
  contactCategoryParamsSchema
} = require('../../validators/requestValidation/paramsSchema');

const validateParams = require('./validateParams');

const idParamsValidator =
  validateParams(idParamSchema);

const userIdParamsValidator = 
    validateParams(userIdParamSchema);

const contactPhoneParamsValidator =
  validateParams(contactPhoneParamsSchema);

const contactEmailParamsValidator =
  validateParams(contactEmailParamsSchema);

const contactAddressParamsValidator =
  validateParams(contactAddressParamsSchema);

const contactCategoryParamsValidator = 
  validateParams(contactCategoryParamsSchema)

module.exports = {
  idParamsValidator,
  userIdParamsValidator,
  contactPhoneParamsValidator,
  contactEmailParamsValidator,
  contactAddressParamsValidator,
  contactCategoryParamsValidator
};
