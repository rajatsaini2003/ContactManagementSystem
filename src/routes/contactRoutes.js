const express = require('express')
const router = express.Router();
const {avatarUpload, importFileUpload} = require('../middleware/fileUpload');

const {createContact, getAllContacts,
    getContactById, updateContactById, 
    deleteContactById, uploadAvatar,
    bulkImport, getImportJob, getContactCSV
} = require('../controllers/contact/contactController');

const {addContactPhone, updateContactPhone, deleteContactPhone    
} = require('../controllers/contact/contactPhoneController')

const {addContactEmail, updateContactEmail, deleteContactEmail    
}  = require('../controllers/contact/contactEmailController')

const {addContactAddress, updateContactAddress, deleteContactAddress
}  = require('../controllers/contact/contactAddressController')


const {
    createContactSchemaValidator, updateContactSchemaValidator,
    addAddressSchemaValidator, updateAddressSchemaValidator,
    addPhoneSchemaValidator, updatePhoneSchemaValidator,
    addEmailSchemaValidator, updateEmailSchemaValidator
} = require('../middleware/requestValidation/contactValidator')

// Contact Routes
router.post('/create', createContactSchemaValidator ,createContact);
router.get('/getContacts', getAllContacts);
router.get('/getContact/:id', getContactById)
router.delete('/deleteContact/:id', deleteContactById);
router.patch('/updateContact/:id', updateContactSchemaValidator, updateContactById);

// contactPhone 
router.post('/addContactPhone/:id', addPhoneSchemaValidator, addContactPhone);
router.patch('/updateContactPhone/:id', updatePhoneSchemaValidator, updateContactPhone);
router.delete('/deleteContactPhone/:id', deleteContactPhone);

// contactEmail 
router.post('/addContactEmail/:id', addEmailSchemaValidator, addContactEmail );
router.patch('/updateContactEmail/:id', updateEmailSchemaValidator, updateContactEmail );
router.delete('/deleteContactEmail/:id', deleteContactEmail );

// contactAddress 
router.post('/addContactAddress/:id', addAddressSchemaValidator,addContactAddress);
router.patch('/updateContactAddress/:id', updateAddressSchemaValidator, updateContactAddress);
router.delete('/deleteContactAddress/:id', deleteContactAddress);

//Avatar 
router.post('/avatar/:id', avatarUpload.single('file') , uploadAvatar);

// import 
router.post('/import',importFileUpload.single('file'), bulkImport)
router.get('/import-job/:id', getImportJob)

router.get('/export', getContactCSV);

module.exports = router;
