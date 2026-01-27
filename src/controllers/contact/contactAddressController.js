const { StatusCodes } = require('http-status-codes');
const sendSuccessResponse = require('../../utilities/successResponse');
const logger = require('../../logger');

const addContactAddress = async (req, res, next) => {
    try {
        const contactAddressBL = req.container.resolve('contactAddressBL');
        const result = await contactAddressBL.addAddress(
            req.params.id,
            req.body,
            req.user.sub
        );
        sendSuccessResponse(res, StatusCodes.OK, "Address Added Successfully", result);
        logger.info(`Address added for user: ${req.user.sub}`);
    } catch (err) {
        next(err);
    }
};

const updateContactAddress = async (req, res, next) => {
    try {
        const contactAddressBL = req.container.resolve('contactAddressBL');
        const result = await contactAddressBL.updateAddress(
            req.params.id,
            req.params.addressId,
            req.body,
            req.user.sub
        );
        sendSuccessResponse(res, StatusCodes.OK, "Address Updated Successfully", result);
        logger.info(`Address updated for user: ${req.user.sub}`);
    } catch (err) {
        next(err);
    }
};

const deleteContactAddress = async (req, res, next) => {
    try {
        const contactAddressBL = req.container.resolve('contactAddressBL');
        await contactAddressBL.deleteAddress(
            req.params.id,
            req.params.addressId,
            req.user.sub
        );
        sendSuccessResponse(res, StatusCodes.OK, "Address Deleted Successfully");
        logger.info(`Address deleted for user: ${req.user.sub}`);
    } catch (err) {
        next(err);
    }
};

module.exports = {
    addContactAddress,
    updateContactAddress,
    deleteContactAddress
};
