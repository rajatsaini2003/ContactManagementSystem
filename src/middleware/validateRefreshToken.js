const SecurityException = require('../exceptions/SecurityException');
const { StatusCodes } = require('http-status-codes');

/**
 * Middleware to validate that refresh token exists in cookies
 */
const validateRefreshToken = (req, res, next) => {
    try {
        const refreshToken = req.cookies?.refreshToken;
        
        if (!refreshToken) {
            throw new SecurityException("No refresh token provided", StatusCodes.UNAUTHORIZED);
        }
        
        // Attach refresh token to request for controller to use
        req.refreshToken = refreshToken;
        next();
    } catch (err) {
        next(err);
    }
};

module.exports = validateRefreshToken;
