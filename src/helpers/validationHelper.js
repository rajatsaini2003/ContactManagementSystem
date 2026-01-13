const SecurityException = require('../exceptions/SecurityException');
const { StatusCodes } = require('http-status-codes');

const validateUser = (userId) => {
    if (!userId) {
        throw new SecurityException(
            "User Details Not Found",
            StatusCodes.FORBIDDEN,
            "USER_ID_UNAVAILABLE"
        );
    }
};

module.exports = {
    validateUser
};
