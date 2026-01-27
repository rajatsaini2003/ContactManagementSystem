const sendSuccessResponse = require('../../utilities/successResponse.js')
const { StatusCodes } = require('http-status-codes')
const logger = require('../../logger/index.js');
const getAllUsers = async (req, res, next) => {
    try {
        const adminBL = req.container.resolve('adminBL');
        const result = await adminBL.getAllUsers(req.user.sub);
        sendSuccessResponse(res, StatusCodes.OK,"Users Fetched Successfully", result)
        logger.info("Users Fetched Successfully");
    } catch (err) {
        next(err)
    }
}
const updateUser = async (req, res, next) => {
    try {
        const adminBL = req.container.resolve('adminBL');
        const result = await adminBL.updateUser( req.params.id, req.body);
        sendSuccessResponse(res, StatusCodes.OK,"User Updated Successfully", result)
        logger.info("User Updated Successfully");
    } catch (err) {
        
        next(err);
    }
}

const createUser = async (req, res, next) => {
    try {
        const adminBL = req.container.resolve('adminBL');
        const result = await adminBL.createUser(req.body);
        sendSuccessResponse(res, StatusCodes.CREATED, "User Created Successfully", result)
        logger.info("User Created Successfully");
    } catch (err) {
        next(err);
    }
}
const getUserActivityLogs = async (req, res, next) => {
    try {
        const adminBL = req.container.resolve('adminBL');
        const result = await adminBL.getUserActivityLogs(req.params.id);
        sendSuccessResponse(res, StatusCodes.OK, "Activity Logs Fetched Successfully", result)
        logger.info("Activity Logs Fetched Successfully");
    } catch (err) {
        next(err);
    }
}
const deleteUserById = async (req, res, next) => {
    try {
        const adminBL = req.container.resolve('adminBL');
        await adminBL.deleteUserById(req.params.id);
        sendSuccessResponse(res,StatusCodes.OK, "User Deleted Successfully");
        logger.info("User Deleted Successfully");
    } catch (err) {
        next(err);
    }
}
module.exports = {
    getAllUsers,
    updateUser,
    createUser,
    getUserActivityLogs,
    deleteUserById
}