const { addressSchema, updateAddressSchema } = require('../../validators/requestValidation/addressSchema');
const {createContactSchema, updateContactSchema} = require('../../validators/requestValidation/contactSchema');
const { emailSchema, updateEmailSchema } = require('../../validators/requestValidation/emailSchema');
const { phoneSchema, updatePhoneSchema } = require('../../validators/requestValidation/phoneSchema');
const {createCategorySchema,updateCategorySchema} = require('../../validators/requestValidation/categorySchema')
const validate = require('./validate')

const createContactSchemaValidator = validate(createContactSchema);
const updateContactSchemaValidator = validate(updateContactSchema)

const addPhoneSchemaValidator = validate(phoneSchema);
const updatePhoneSchemaValidator  = validate(updatePhoneSchema);

const addEmailSchemaValidator = validate(emailSchema);
const updateEmailSchemaValidator = validate(updateEmailSchema);

const addAddressSchemaValidator = validate(addressSchema);
const updateAddressSchemaValidator = validate(updateAddressSchema) ;

const createCategorySchemaValidator = validate(createCategorySchema);
const updateCategorySchemaValidator = validate(updateCategorySchema)

module.exports = {
    createContactSchemaValidator, updateContactSchemaValidator,
    addPhoneSchemaValidator, updatePhoneSchemaValidator,
    addEmailSchemaValidator, updateEmailSchemaValidator,
    addAddressSchemaValidator, updateAddressSchemaValidator,
    createCategorySchemaValidator, updateCategorySchemaValidator
}