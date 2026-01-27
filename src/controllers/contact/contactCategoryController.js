const { StatusCodes } = require('http-status-codes');
const sendSuccessResponse = require('../../utilities/successResponse');
const logger = require('../../logger');

const createCategory = async (req, res, next) => {
    try {
        const categoryBL = req.container.resolve('categoryBL');
        const result = await categoryBL.createCategory(
            req.user.sub,
            req.body
        );
        sendSuccessResponse(res, StatusCodes.CREATED, "Category Created Successfully", result);
        logger.info(`Category created for user: ${req.user.sub}`);
    } catch (err) {
        next(err);
    }
};
const getAllCategories = async (req, res, next) => {
    try {
        const categoryBL = req.container.resolve('categoryBL');
        const result = await categoryBL.getAllCategories(
            req.user.sub
        );
        sendSuccessResponse(res, StatusCodes.OK, "Categories fetched Successfully", result);
        logger.info(`Categories fetched for user: ${req.user.sub}`);
    } catch (err) {
        next(err);
    }
};

const updateCategory = async (req, res, next) => {
    try {
        const categoryBL = req.container.resolve('categoryBL');
        const result = await categoryBL.updateCategory(
            req.params.id,
            req.body,
            req.user.sub
        );
        sendSuccessResponse(res, StatusCodes.OK, "Category Updated Successfully", result);
        logger.info(`Category updated for user: ${req.user.sub}`);
    } catch (err) {
        next(err);
    }
};

const deleteCategory = async (req, res, next) => {
    try {
        const categoryBL = req.container.resolve('categoryBL');
        await categoryBL.deleteCategory(
            req.params.id,
            req.user.sub
        );
        sendSuccessResponse(res, StatusCodes.OK, "Category Deleted Successfully");
        logger.info(`Category deleted for user: ${req.user.sub}`);
    } catch (err) {
        next(err);
    }
};

const insertCategory = async (req, res, next) => {
    try {
        const categoryBL = req.container.resolve('categoryBL');
        const result = await categoryBL.insertCategory(req.params.id, req.params.categoryId, req.user.sub);
        sendSuccessResponse(res, StatusCodes.OK, "Category Inserted In contact", result);
    } catch (err) {
        next(err);
    }
}
const removeCategory = async (req, res, next) => {
    try {
        const categoryBL = req.container.resolve('categoryBL');
        const result = await categoryBL.removeCategory(req.params.id, req.params.categoryId, req.user.sub);
        sendSuccessResponse(res, StatusCodes.OK, "Category Removed From contact", result);
    } catch (err) {
        next(err);
    }
}

module.exports = {
    createCategory,
    getAllCategories,
    updateCategory,
    deleteCategory,
    insertCategory,
    removeCategory
};
