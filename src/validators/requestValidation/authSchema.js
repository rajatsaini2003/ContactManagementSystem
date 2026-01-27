const Joi = require('joi');

const registrationSchema = Joi.object({
    name: Joi.string().trim().min(3).max(30).required().example("Akon Bkon"),
    email: Joi.string().trim().email().required(),
    password: Joi.string().min(8)
            .max(255)
            .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
            .required()
            .messages({
                'string.pattern.base': 'Password must contain at least one uppercase letter, one lowercase letter, one number and one special character'
            })
})

const loginSchema = Joi.object({
    email: Joi.string().trim().email().example("user@email.com"),
    password: Joi.string().trim().min(8).required().example("123$456#")
})

module.exports = {
    registrationSchema,
    loginSchema
}