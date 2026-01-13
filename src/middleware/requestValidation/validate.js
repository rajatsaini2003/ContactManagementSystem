const AppError = require("../../exceptions/AppError");
const ValidationException = require("../../exceptions/ValidationException");
const statusCodes = require("../../utilities/statusCodes.json");

const validate = (schema) => (req, res, next) => {
    try {
        if(!req.body){
            throw new ValidationException('Request body is required', [{
                field: 'body',
                message: 'Request body cannot be empty',
                type: 'object.required'
            }]);
        }
        const { error, value } = schema.validate(req.body,{
            abortEarly: false
        });
        if (error) {
            throw ValidationException.fromJoi(error);
        }
        // Use the validated and sanitized value
        req.body = value; 
        next();
    } catch (error) {
        next(error);
    }
}

module.exports = validate;