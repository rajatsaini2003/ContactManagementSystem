const Joi = require('joi');
const {addressSchema} = require('./addressSchema');
const {phoneSchema} = require('./phoneSchema');
const {emailSchema} = require('./emailSchema')
const createContactSchema = Joi.object({
    firstName: Joi.string().trim().min(1).max(255).required(),
    lastName: Joi.string().trim().min(1).max(255).required(),
    company: Joi.string().trim().max(100).allow(null, ''),
    jobTitle: Joi.string().trim().max(100).allow(null, ''),
    notes: Joi.string().allow(null, ''),
    avatarUrl: Joi.string().uri().max(255).allow(null, ''),
    isFavorite: Joi.boolean().default(false),

    phones: Joi.array().items(phoneSchema).min(1).required(),

    emails: Joi.array().items(emailSchema).default([]),

    addresses: Joi.array().items(addressSchema).default([]),

    categoryIds: Joi.array().items(Joi.number().integer().positive()).default([])
})

const updateContactSchema = Joi.object({
    firstName: Joi.string().trim().min(3).max(255).optional(),
    lastName: Joi.string().trim().min(3).max(255).optional(),
    company: Joi.string().trim().max(100).allow(null, "").optional(),
    jobTitle: Joi.string().trim().max(100).allow(null, "").optional(),
    notes: Joi.string().allow(null, "").optional(),
    avatarUrl: Joi.string().uri().max(255).allow(null, "").optional(),
    isFavorite: Joi.boolean().default(false),
}).min(1);

module.exports = {
    createContactSchema,
    updateContactSchema
};