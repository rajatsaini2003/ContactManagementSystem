const Joi = require('joi');

const phoneSchema = Joi.object({
        phoneType: Joi.string()
            .valid('primary', 'secondary', 'work', 'mobile', 'home', 'other')
            .required(),
        phoneNumber: Joi.string().trim().max(50)
        .pattern(/^\+?\d{1,4}[-.\s]?\(?\d{1,3}\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/)
        .required()
        .messages({
            'string.pattern.base': 'Invalid phone number format'
        }),
        isPrimary: Joi.boolean().default(false)
    })

const updatePhoneSchema = Joi.object({
    phoneType: Joi.string()
            .valid('primary', 'secondary', 'work', 'mobile', 'home', 'other')
            .required(),
        phoneNumber: Joi.string().trim().max(50)
        .pattern(/^\+?\d{1,4}[-.\s]?\(?\d{1,3}\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/)
        .required()
        .messages({
            'string.pattern.base': 'Invalid phone number format'
        }),
        isPrimary: Joi.boolean().default(false)
});

module.exports = { phoneSchema, updatePhoneSchema };
 