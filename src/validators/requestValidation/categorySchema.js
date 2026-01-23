const Joi = require('joi');

const createCategorySchema = Joi.object({
  name: Joi.string().trim().max(100).required(),
  color: Joi.string()
    .pattern(/^#([0-9A-Fa-f]{6})$/)
    .allow(null, ''),
  description: Joi.string().trim().allow(null, '')
});

const updateCategorySchema = Joi.object({
  name: Joi.string().trim().max(100).allow(null, ''),
  color: Joi.string()
    .pattern(/^#([0-9A-Fa-f]{6})$/)
    .allow(null, ''),
  description: Joi.string().trim().allow(null, '')
}).min(1);

module.exports = { createCategorySchema, updateCategorySchema }