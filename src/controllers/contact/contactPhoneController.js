const { StatusCodes } = require('http-status-codes');
const sendSuccessResponse = require('../../utilities/successResponse');
const logger = require('../../logger');

const addContactPhone = async (req, res, next) => {
    try {
        const contactPhoneBL = req.container.resolve('contactPhoneBL');
        const result = await contactPhoneBL.addPhone(
            req.params.id,
            req.body,
            req.user.sub
        );
        sendSuccessResponse(res, StatusCodes.OK, "Phone Number Added Successfully", result);
        logger.info(`Phone Number added for user: ${req.user.sub}`);
    } catch (err) {
        next(err);
    }
};

const updateContactPhone = async (req, res, next) => {
    try {
        const contactPhoneBL = req.container.resolve('contactPhoneBL');
        const result = await contactPhoneBL.updatePhone(
            req.params.id,
            req.params.phoneId,
            req.body,
            req.user.sub
        );
        sendSuccessResponse(res, StatusCodes.OK, "Phone Number Updated Successfully", result);
        logger.info(`Phone Number updated for user: ${req.user.sub}`);
    } catch (err) {
        next(err);
    }
};

const deleteContactPhone = async (req, res, next) => {
    try {
        const contactPhoneBL = req.container.resolve('contactPhoneBL');
        await contactPhoneBL.deletePhone(
            req.params.id,
            req.params.phoneId,
            req.user.sub
        );
        sendSuccessResponse(res, StatusCodes.OK, "Phone Number Deleted Successfully");
        logger.info(`Phone Number deleted for user: ${req.user.sub}`);
    } catch (err) {
        next(err);
    }
};

module.exports = {
    addContactPhone,
    updateContactPhone,
    deleteContactPhone
};
