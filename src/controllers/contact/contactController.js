const { StatusCodes } = require('http-status-codes');
const sendSuccessResponse = require('../../utilities/successResponse');
const logger = require('../../logger');
const { contactBL } = require('../../container');
const {streamContactsToCsv} = require('../../utilities/csvExporter')
const createContact = async (req, res, next) => {
  try {
    const result = await contactBL.createContact(req.user.sub, req.body);
    sendSuccessResponse(res, StatusCodes.CREATED, "Contact Created Successfully", result);
    logger.info("Contact Created Successfully");
  } catch (err) {
    next(err);
  }
};

const getAllContacts = async (req, res, next) => {
  try {
    const result = await contactBL.getAllContacts(req.user.sub, req.query);
    sendSuccessResponse(res, StatusCodes.OK, "Contacts Fetched Successfully", result);
  } catch (err) {
    next(err);
  }
};

const getContactById = async (req, res, next) => {
  try {
    const result = await contactBL.getContactById(req.user.sub, req.params.id);
    sendSuccessResponse(res, StatusCodes.OK, "Contact Fetched Successfully", result);
  } catch (err) {
    next(err);
  }
};

const updateContactById = async (req, res, next) => {
  try {
    const result = await contactBL.updateContactById(
      req.user.sub,
      req.params.id,
      req.body
    );
    sendSuccessResponse(res, StatusCodes.OK, "Contact Updated Successfully", result);
  } catch (err) {
    next(err);
  }
};

const deleteContactById = async (req, res, next) => {
  try {
    const result = await contactBL.deleteContactById(req.params.id, req.user.sub);
    sendSuccessResponse(res, StatusCodes.OK, "Contact Deleted Successfully", result);
  } catch (err) {
    next(err);
  }
};

const uploadAvatar = async (req, res, next) => {
    try {
        const result = await contactBL.uploadAvatar(req.user.sub, req.params.id, req.file);
        await contactBL.updateContactById(req.user.sub, req.params.id, result);
        sendSuccessResponse(res, StatusCodes.OK, "Image Uploaded Successfully", result);
    } catch (err) {
        next(err);
    }
}

const bulkImport = async (req, res, next) => {
  try {
    const result = await contactBL.bulkImport(req.user.sub, req.file);
    sendSuccessResponse(res, StatusCodes.ACCEPTED, "Import Request Has Been Accepted", result)
  } catch (err) {
    next(err);
  }
}

const getImportJob = async (req, res, next) => {
  try {
    const result = await contactBL.getImportJob(req.user.sub, req.params.id);
    sendSuccessResponse(res, StatusCodes.OK, "Import Job Fetched Successfully", result)
  } catch (err) {
    next(err);
  }
}

const getContactCSV = async (req, res, next) => {
  try {
    const result = await contactBL.getContactCSV(req.user.sub);
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader(
      'Content-Disposition',
      'attachment; filename="contacts-export.csv"'
    );

    streamContactsToCsv(result, res);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createContact,
  getAllContacts,
  getContactById,
  updateContactById,
  deleteContactById,
  uploadAvatar,
  bulkImport,
  getImportJob,
  getContactCSV
};
