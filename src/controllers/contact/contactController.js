const ContactBusinessLogic = require('../../businessLogic/contactBusinessLogic')
const sendSuccessResponse = require('../../utilities/successResponse.js')
const statusCode = require('../../utilities/statusCodes.json');
const ContactRepository = require('../../repositories/contactRepository.js');
const logger = require('../../logger/index.js');

// will fix this using centralised DI Logic
const contactBusinessLogic = new ContactBusinessLogic(new ContactRepository())

const createContact = async (req, res, next) => {
    try {
        const result = await contactBusinessLogic.createContact(req.user.sub, req.body);
        sendSuccessResponse(res, statusCode.success.CREATED, result)
        logger.info("Contact Created Successfully")
    } catch (err) {
        next(err)
    }
}
const getAllContacts = async (req, res, next) => {
    try {
        const result = await contactBusinessLogic.getAllContacts(req.user.sub,req.query )
        
        sendSuccessResponse(res, statusCode.success.OK ,result);
        logger.info("Contacts Fetched Successfully")
    } catch (err) {
        next(err)
    }
}

const getContactById = async (req, res, next) => {
    try {
        const result = await contactBusinessLogic.getContactById(req.user.sub, req.params.id);
        sendSuccessResponse(res, statusCode.success.OK, result)
    } catch (err) {
        next(err)
    }
}

const updateContactById = async (req, res, next) => {
    try {
        const result = await contactBusinessLogic.updateContactById(req.user.sub,req.params.id,req.body)
        
        sendSuccessResponse(res, statusCode.success.OK ,result);
        logger.info("Contacts Updated Successfully")
    } catch (err) {
        next(err)
    }
}
const deleteContactById = async (req, res, next) => {
    try {
        const result = await contactBusinessLogic.deleteContactById(req.params.id, req.user.sub);
        sendSuccessResponse(res, statusCode.success.OK, result);
        logger.info("Contact Deleted Successfully");
    } catch (err) {
        next(err)
    }
}

const addContactPhone = async (req, res, next) => {
    try {
        const result = await contactBusinessLogic.addContactPhone(req.params.id, req.user.sub, req.body);
        sendSuccessResponse(res, statusCode.success.OK, result);
        logger.info(`Phone Number Added Successfully for User: ${req.user.sub}`);
    } catch (err) {
        next(err)
    }
}

const updateContactPhone = async (req, res, next) => {
    try {
        const result = await contactBusinessLogic.updateContactPhone(req.params.id, req.body,req.user.sub);
        sendSuccessResponse(res, statusCode.success.OK, result);
        logger.info(`Phone Number Update Successfully for User: ${req.user.sub}`);
    } catch (err) {
        next(err)
    }
}

const deleteContactPhone = async (req, res, next) => {
    try {
        const result = await contactBusinessLogic.deleteContactPhone(req.params.id, req.body, req.user.sub);
        sendSuccessResponse(res, statusCode.success.OK, result);
        logger.info(`Phone Number deleted Successfully for User: ${req.user.sub}`);
    } catch (err) {
        next(err)
    }
}

const addcontactEmail = async (req, res, next) => {
    try {
        const result = await contactBusinessLogic.addContactEmail(req.params.id, req.body, req.user.sub);
        sendSuccessResponse(res, statusCode.success.OK, result);
        logger.info(`Email Added Successfully for User: ${req.user.sub}`);
    } catch (err) {
        next(err)
    }
}

const updateContactEmail = async (req, res, next) => {
    try {
        const result = await contactBusinessLogic.updateContactEmail(req.params.id, req.body, req.user.sub);
        sendSuccessResponse(res, statusCode.success.OK, result);
        logger.info(`Email Updated Successfully for User: ${req.user.sub}`);
    } catch (err) {
        next(err)
    }
}

const deleteContactEmail = async (req, res, next) => {
    try {
        const result = await contactBusinessLogic.deleteContactEmail(req.params.id, req.body, req.user.sub);
        sendSuccessResponse(res, statusCode.success.OK, result);
        logger.info(`Email Deleted Successfully for User: ${req.user.sub}`);
    } catch (err) {
        next(err)
    }
}

const addContactAddress = async (req, res, next) => {
    try {
        const result = await contactBusinessLogic.addContactAddress(req.params.id, req.body, req.user.sub);
        sendSuccessResponse(res, statusCode.success.OK, result);
        logger.info(`Address Added Successfully for User: ${req.user.sub}`);
    } catch (err) {
        next(err)
    }
}

const updateContactAddress = async (req, res, next) => {
    try {
        const result = await contactBusinessLogic.updateContactAddress(req.params.id, req.body, req.user.sub);
        sendSuccessResponse(res, statusCode.success.OK, result);
        logger.info(`Address Updated Successfully for User: ${req.user.sub}`);
    } catch (err) {
        next(err)
    }
}

const deleteContactAddress = async (req, res, next) => {
    try {
        const result = await contactBusinessLogic.deleteContactAddress(req.params.id, req.body, req.user.sub);
        sendSuccessResponse(res, statusCode.success.OK, result);
        logger.info(`Address Deleted Successfully for User: ${req.user.sub}`);
    } catch (err) {
        next(err)
    }
}




module.exports = {
    createContact, getAllContacts, getContactById, updateContactById, deleteContactById,
    addContactPhone, updateContactPhone, deleteContactPhone,
    addcontactEmail, updateContactEmail, deleteContactEmail,
    addContactAddress, updateContactAddress, deleteContactAddress
}