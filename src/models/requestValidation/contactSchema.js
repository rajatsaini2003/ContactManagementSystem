const Joi = require('joi');

const createContactSchema = Joi.object({
    firstName: Joi.string().trim().min(1).max(255).required(),
    lastName: Joi.string().trim().min(1).max(255).required(),
    company: Joi.string().trim().max(100).allow(null, ''),
    jobTitle: Joi.string().trim().max(100).allow(null, ''),
    notes: Joi.string().allow(null, ''),
    avatarUrl: Joi.string().uri().max(255).allow(null, ''),
    isFavorite: Joi.boolean().default(false),
    phones: Joi.array()
    .items(
        Joi.object({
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
    )
    .min(1)
    .required(),
    emails: Joi.array().items(
        Joi.object({
        emailType: Joi.string()
            .valid('primary', 'secondary', 'work', 'personal', 'other')
            .required(),
        emailAddress: Joi.string().email().max(255).required()
        })
    ).default([]),

    addresses: Joi.array().items(
        Joi.object({
        addressType: Joi.string()
            .valid('home', 'work', 'other')
            .required(),
        streetAddress: Joi.string().max(255).allow(null, ''),
        streetAddress2: Joi.string().max(255).allow(null, ''),
        city: Joi.string().max(100).allow(null, ''),
        stateProvince: Joi.string().max(100).allow(null, ''),
        postalCode: Joi.string().max(20).allow(null, ''),
        country: Joi.string().max(100).allow(null, '')
        })
    ).default([]),

    categoryIds: Joi.array()
        .items(Joi.number().integer().positive())
        .default([])
})



module.exports = {
    createContactSchema
};