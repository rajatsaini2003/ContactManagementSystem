const express = require('express');
const router = express.Router();
const {
  createCategory, getAllCategories, updateCategory,
  deleteCategory
} = require('../controllers/contact/contactCategoryController.js')

const {
  idParamsValidator
} = require('../middleware/requestValidation/paramsValidator');

const {createCategorySchemaValidator, updateCategorySchemaValidator} = require('../middleware/requestValidation/contactValidator.js')
//Category
router.post('/', createCategorySchemaValidator , createCategory);
router.get('/', getAllCategories);
router.patch('/:id',idParamsValidator, updateCategorySchemaValidator, updateCategory);
router.delete('/:id', idParamsValidator, deleteCategory);

module.exports = router;