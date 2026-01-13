const express = require('express')
const router = express.Router();

const {createContact, getAllContacts,getContactById, updateContactById, deleteContactById, 
    addContactPhone, updateContactPhone, deleteContactPhone,
    addcontactEmail, updateContactEmail, deleteContactEmail,
    addContactAddress, updateContactAddress, deleteContactAddress
} = require('../controllers/contact/contactController');
const {createContactSchemaValidator} = require('../middleware/requestValidation/contactValidator')


router.post('/create', createContactSchemaValidator ,createContact);
router.get('/getContacts', getAllContacts);
router.get('/getContact/:id', getContactById)
router.delete('/deleteContact/:id', deleteContactById);
router.patch('/updateContact/:id', updateContactById);

// contactPhone 
router.post('/addContactPhone/:id',addContactPhone);
router.patch('/updateContactPhone/:id', updateContactPhone);
router.delete('/deleteContactPhone/:id', deleteContactPhone);

// contactEmail 
router.post('/addContactEmail/:id',addcontactEmail );
router.patch('/updateContactEmail/:id', updateContactEmail );
router.delete('/deleteContactEmail/:id', deleteContactEmail );

// contactAddress 
router.post('/addContactAddress/:id',addContactAddress);
router.patch('/updateContactAddress/:id', updateContactAddress);
router.delete('/deleteContactAddress/:id', deleteContactAddress);

module.exports = router;
