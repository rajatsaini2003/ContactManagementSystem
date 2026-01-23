const adminSchema = require('../../validators/requestValidation/adminSchema');
const validate = require('./validate')

const createUserSchemaSchemaValidator = validate(adminSchema.createUserSchema);
const updateUserSchemaValidator = validate(adminSchema.updateUserSchema)
module.exports = {createUserSchemaSchemaValidator, updateUserSchemaValidator}