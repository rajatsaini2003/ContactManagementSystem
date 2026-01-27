const { StatusCodes } = require('http-status-codes');
const sendSuccessResponse = require('../../utilities/successResponse');
const logger = require('../../logger');

const addContactEmail = async (req, res, next) => {
    try {
        const contactEmailBL = req.container.resolve('contactEmailBL');
        const result = await contactEmailBL.addEmail(
            req.params.id,
            req.body,
            req.user.sub
        );
        sendSuccessResponse(res, StatusCodes.OK, "Email Added Successfully", result);
        logger.info(`Email added for user: ${req.user.sub}`);
    } catch (err) {
        next(err);
    }
};

const updateContactEmail = async (req, res, next) => {
    try {
        const contactEmailBL = req.container.resolve('contactEmailBL');
        const result = await contactEmailBL.updateEmail(
            req.params.id,
            req.params.emailId,
            req.body,
            req.user.sub
        );
        sendSuccessResponse(res, StatusCodes.OK, "Email Updated Successfully", result);
        logger.info(`Email updated for user: ${req.user.sub}`);
    } catch (err) {
        next(err);
    }
};

const deleteContactEmail = async (req, res, next) => {
    try {
        const contactEmailBL = req.container.resolve('contactEmailBL');
        await contactEmailBL.deleteEmail(
            req.params.id,
            req.params.emailId,
            req.user.sub
        );
        sendSuccessResponse(res, StatusCodes.OK, "Email Deleted Successfully");
        logger.info(`Email deleted for user: ${req.user.sub}`);
    } catch (err) {
        next(err);
    }
};

module.exports = {
    addContactEmail,
    updateContactEmail,
    deleteContactEmail
};
