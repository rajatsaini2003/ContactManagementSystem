const Joi = require('joi');

const createUserSchema = Joi.object({
    name: Joi.string().trim().min(3).max(30).required().example("Akon Bkon"),
    email: Joi.string().trim().email().required(),
    password: Joi.string().min(8)
      .max(128)
      .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
      .required()
      .messages({
        'string.pattern.base': 'Password must contain at least one uppercase letter, one lowercase letter, one number and one special character'
      }),
    role: Joi.string().trim().min(3).max(10).valid('user', 'admin', 'sys_admin')
})

const updateUserSchema = Joi.object({
    name: Joi.string().trim().min(3).max(30).required().example("Akon Bkon").allow(null, "").optional(),
    email: Joi.string().trim().email().required().allow(null, "").optional(),
    password: Joi.string().min(8)
            .max(255)
            .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
            .messages({
                'string.pattern.base': 'Password must contain at least one uppercase letter, one lowercase letter, one number and one special character'
            }).optional(),
    role: Joi.string().trim().min(3).max(10).valid('user', 'admin', 'sys_admin').allow(null, "").optional(),
    isActive: Joi.boolean().allow(null, "").optional()
}).min(1)

module.exports = {
    createUserSchema, updateUserSchema
}