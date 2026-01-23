const Joi = require('joi');

const createUserSchema = Joi.object({
    name: Joi.string().trim().min(3).max(30).required().example("Akon Bkon"),
    email: Joi.string().trim().email().required(),
    password: Joi.string().trim().min(8).required().example("123$456#"),
    role: Joi.string().trim().min(3).max(10).valid('user', 'admin', 'sys_admin')
})

const updateUserSchema = Joi.object({
    name: Joi.string().trim().min(3).max(30).required().example("Akon Bkon").allow(null, "").optional(),
    email: Joi.string().trim().email().required().allow(null, "").optional(),
    password: Joi.string().trim().min(8).required().example("123$456#").allow(null, "").optional(),
    role: Joi.string().trim().min(3).max(10).valid('user', 'admin', 'sys_admin').allow(null, "").optional(),
    isActive: Joi.boolean().allow(null, "").optional()
}).min(1)

module.exports = {
    createUserSchema, updateUserSchema
}