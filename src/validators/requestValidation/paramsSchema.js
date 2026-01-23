const Joi = require('joi');

const idParamSchema = Joi.object({
  id: Joi.number().integer().positive().required()
});

const userIdParamSchema = Joi.object({
  id: Joi.string().guid().required()
})
const contactPhoneParamsSchema = Joi.object({
  id: Joi.number().integer().positive().required(),      // contactId
  phoneId: Joi.number().integer().positive().required()
});

const contactEmailParamsSchema = Joi.object({
  id: Joi.number().integer().positive().required(),      // contactId
  emailId: Joi.number().integer().positive().required()
});

const contactAddressParamsSchema = Joi.object({
  id: Joi.number().integer().positive().required(),      // contactId
  addressId: Joi.number().integer().positive().required()
});
const contactCategoryParamsSchema = Joi.object({
  id: Joi.number().integer().positive().required(),      // contactId
  categoryId: Joi.number().integer().positive().required()
});

module.exports = {
  idParamSchema,
  userIdParamSchema,
  contactPhoneParamsSchema,
  contactEmailParamsSchema,
  contactAddressParamsSchema,
  contactCategoryParamsSchema
};
