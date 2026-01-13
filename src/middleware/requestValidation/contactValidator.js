const contactSchema = require('../../models/requestValidation/contactSchema');
const validate = require('./validate')

const createContactSchemaValidator = validate(contactSchema.createContactSchema);
module.exports = {createContactSchemaValidator}