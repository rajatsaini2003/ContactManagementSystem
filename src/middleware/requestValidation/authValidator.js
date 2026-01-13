const authSchema = require('../../validators/requestValidation/authSchema');
const validate = require('./validate')

const registrationSchemaValidator = validate(authSchema.registrationSchema);
const loginSchemaValidator = validate(authSchema.loginSchema)
module.exports = {registrationSchemaValidator, loginSchemaValidator}