const sendSuccessResponse = require('../../utilities/successResponse.js')
const { StatusCodes, ReasonPhrases } = require('http-status-codes')
const logger = require('../../logger/index.js');
const register = async (req, res, next) => {
    try {
        const authBL = req.container.resolve('authBL');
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
        const authBL = req.container.resolve('authBL');
        const loginData = req.body;
        const {result, refreshToken} = await authBL.login(loginData);
        res.cookie("refreshToken", refreshToken, {
            sameSite: "None",
            secure: true,
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
            httpOnly: true,
        });
        sendSuccessResponse(res, StatusCodes.OK,ReasonPhrases.OK ,result);
        logger.info("User Logged In Successfully")
    } catch (err) {
        next(err)
    }
}

const logout = async (req, res, next) => {
    try {
        const authBL = req.container.resolve('authBL');
        const result = await authBL.logout(req.user.sub);
        res.clearCookie("refreshToken", {
            sameSite: "None",
            secure: true,
            httpOnly: true,
        });
        sendSuccessResponse(res, StatusCodes.OK, "Logged out successfully", result);
        logger.info("User Logged Out Successfully");
    } catch (err) {
        next(err);
    }
}

const refreshToken = async (req, res, next) => {
    try {
        const authBL = req.container.resolve('authBL');
        // Refresh token is validated and attached by middleware
        const result = await authBL.refreshToken(req.refreshToken);
        
        // Set new refresh token in cookie
        res.cookie("refreshToken", result.refreshToken, {
            sameSite: "None",
            secure: true,
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
            httpOnly: true,
        });
        
        sendSuccessResponse(res, StatusCodes.OK, "Token refreshed successfully", {
            accessToken: result.accessToken
        });
        logger.info("Token Refreshed Successfully");
    } catch (err) {
        next(err);
    }
}

module.exports = {register, login, logout, refreshToken}