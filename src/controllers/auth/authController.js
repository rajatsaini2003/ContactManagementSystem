const AuthBusinessLogic = require('../../businessLogic/AuthBusinessLogic.js')
const sendSuccessResponse = require('../../utilities/successResponse.js')
const statusCode = require('../../utilities/statusCodes.json');
const RefreshTokenRepository = require('../../repositories/refreshTokenRepository.js');
const UserRepository = require('../../repositories/userRepository.js');
const logger = require('../../logger/index.js');
// will fix this using centralised DI Logic
const authLogic = new AuthBusinessLogic(new UserRepository(), new RefreshTokenRepository())
const register = async (req, res, next) => {
    try {
        const registerData = req.body;
        const result = await authLogic.register(registerData);
        sendSuccessResponse(res, statusCode.success.CREATED, result)
        logger.info("User Created Successfully")
    } catch (err) {
        next(err)
    }
}
const login = async (req, res, next) => {
    try {
        const loginData = req.body;
        const {result, refreshToken} = await authLogic.login(loginData);
        res.cookie("refreshToken", refreshToken, {
            sameSite: "None",
            secure: true,
            maxAge: 7 * 60 * 60 * 1000,
            httpOnly: true,
        });
        sendSuccessResponse(res, statusCode.success.OK ,result);
        logger.info("User Logged In Successfully")
    } catch (err) {
        next(err)
    }
}

module.exports = {register, login}