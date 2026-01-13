const {authBL} = require('../../container/index.js')
const sendSuccessResponse = require('../../utilities/successResponse.js')
const { StatusCodes, ReasonPhrases } = require('http-status-codes')
const logger = require('../../logger/index.js');
const register = async (req, res, next) => {
    try {
        const registerData = req.body;
        const result = await authBL.register(registerData);
        sendSuccessResponse(res, StatusCodes.CREATED,ReasonPhrases.CREATED, result)
        logger.info("User Created Successfully")
    } catch (err) {
        next(err)
    }
}
const login = async (req, res, next) => {
    try {
        const loginData = req.body;
        const {result, refreshToken} = await authBL.login(loginData);
        res.cookie("refreshToken", refreshToken, {
            sameSite: "None",
            secure: true,
            maxAge: 7 * 60 * 60 * 1000,
            httpOnly: true,
        });
        sendSuccessResponse(res, StatusCodes.OK,ReasonPhrases.OK ,result);
        logger.info("User Logged In Successfully")
    } catch (err) {
        next(err)
    }
}

module.exports = {register, login}