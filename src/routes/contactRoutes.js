const express = require('express');
const router = express.Router();
const { avatarUpload, importFileUpload } = require('../middleware/fileUpload');
const requireFile = require('../middleware/requireFile');

const {
  createContact, getAllContacts, getContactById, updateContactById,
  deleteContactById, uploadAvatar, bulkImport, getImportJob, getContactCSV,
  getImportErrorFile, search, getAllImportJobs, filterByCategory
} = require('../controllers/contact/contactController');

const {
  addContactPhone, updateContactPhone, deleteContactPhone
} = require('../controllers/contact/contactPhoneController');

const {
  addContactEmail, updateContactEmail, deleteContactEmail
} = require('../controllers/contact/contactEmailController');

const {
  addContactAddress, updateContactAddress, deleteContactAddress
} = require('../controllers/contact/contactAddressController');

const {
  insertCategory, removeCategory
} = require('../controllers/contact/contactCategoryController.js')
const {
  createContactSchemaValidator, updateContactSchemaValidator,
  addPhoneSchemaValidator, updatePhoneSchemaValidator,
  addEmailSchemaValidator, updateEmailSchemaValidator,
  addAddressSchemaValidator, updateAddressSchemaValidator
} = require('../middleware/requestValidation/contactValidator');

const {
  idParamsValidator, contactPhoneParamsValidator,
  contactEmailParamsValidator, contactAddressParamsValidator,
  contactCategoryParamsValidator
} = require('../middleware/requestValidation/paramsValidator');

// Contacts
router.post('/', createContactSchemaValidator, createContact);
router.get('/', getAllContacts);

//search
router.get('/search', search);
router.get('/filter/:id', idParamsValidator, filterByCategory);


// Import / Export - Must be before /:id routes
router.post('/import', importFileUpload.single('file'), requireFile, bulkImport);
router.get('/import-job', getAllImportJobs);
router.get('/import-job/:id', idParamsValidator, getImportJob);
router.get('/export', getContactCSV);
router.get('/import-job/:id/errorFile', idParamsValidator, getImportErrorFile);

//contact-category
router.post('/:id/category/:categoryId',contactCategoryParamsValidator,insertCategory);
router.delete('/:id/category/:categoryId', contactCategoryParamsValidator, removeCategory);

// Contact by ID
router.get('/:id', idParamsValidator, getContactById);
router.patch('/:id', idParamsValidator, updateContactSchemaValidator, updateContactById);
router.delete('/:id', idParamsValidator, deleteContactById);

// Phones
router.post('/:id/phones', idParamsValidator, addPhoneSchemaValidator, addContactPhone);
router.patch('/:id/phones/:phoneId', contactPhoneParamsValidator, updatePhoneSchemaValidator, updateContactPhone);
router.delete('/:id/phones/:phoneId', contactPhoneParamsValidator, deleteContactPhone);

// Emails
router.post('/:id/emails', idParamsValidator, addEmailSchemaValidator, addContactEmail);
router.patch('/:id/emails/:emailId', contactEmailParamsValidator, updateEmailSchemaValidator, updateContactEmail);
router.delete('/:id/emails/:emailId', contactEmailParamsValidator, deleteContactEmail);

// Addresses
router.post('/:id/addresses', idParamsValidator, addAddressSchemaValidator, addContactAddress);
router.patch('/:id/addresses/:addressId', contactAddressParamsValidator, updateAddressSchemaValidator, updateContactAddress);
router.delete('/:id/addresses/:addressId', contactAddressParamsValidator, deleteContactAddress);


// Avatar
router.post('/:id/avatar', idParamsValidator, avatarUpload.single('file'), requireFile, uploadAvatar);

module.exports = router;
