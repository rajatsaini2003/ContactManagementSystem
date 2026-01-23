const Joi = require('joi');

const addressSchema = Joi.object({
    addressType: Joi.string()
        .valid('home', 'work', 'other')
        .required(),
    
    streetAddress: Joi.string()
        .max(255)
        .required(),
    
    streetAddress2: Joi.string()
        .max(255)
        .allow(null, ''),
    
    city: Joi.string()
        .max(100)
        .allow(null, ''),
    
    stateProvince: Joi.string()
        .max(100)
        .allow(null, ''),
    
    postalCode: Joi.string()
        .pattern(/^\d{5,10}$/)
        .allow(null, ''),
    
    country: Joi.string()
        .max(100)
        .allow(null, '')
});

const updateAddressSchema = Joi.object({
    addressType: Joi.string()
        .valid('home', 'work', 'other')
        .required(),
    
    streetAddress: Joi.string()
        .max(255)
        .required(),
    
    streetAddress2: Joi.string()
        .max(255)
        .allow(null, ''),
    
    city: Joi.string()
        .max(100)
        .allow(null, ''),
    
    stateProvince: Joi.string()
        .max(100)
        .allow(null, ''),
    
    postalCode: Joi.string()
        .pattern(/^\d{5,10}$/)
        .allow(null, ''),
    
    country: Joi.string()
        .max(100)
        .allow(null, '')
});

module.exports = { addressSchema, updateAddressSchema };
 