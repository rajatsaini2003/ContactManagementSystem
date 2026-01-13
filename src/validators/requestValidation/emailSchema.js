const Joi = require('joi');

const emailSchema = Joi.object({
    emailType: Joi.string()
        .valid('primary', 'secondary', 'work', 'personal', 'other')
        .required(),
    
    email: Joi.string()
        .email()
        .max(255)
        .required()
});

const updateEmailSchema = Joi.object({
    emailType: Joi.string()
        .valid('primary', 'secondary', 'work', 'personal', 'other')
        .required(),
    
    email: Joi.string()
        .email()
        .max(255)
        .required()
});

module.exports = { emailSchema, updateEmailSchema }