const jwt = require("jsonwebtoken");
const SecurityException = require("../exceptions/SecurityException");
const { StatusCodes } = require("http-status-codes");
const {ROLES} = require('../helpers/roleConstant');
const logger = require("../logger");

// Load and validate secrets on startup
const JWT_SECRET_ACCESS = process.env.JWT_SECRET_ACCESS;
const JWT_SECRET_REFRESH = process.env.JWT_SECRET_REFRESH;
const JWT_EXPIRY_ACCESS = process.env.JWT_EXPIRY_ACCESS || '15m';
const JWT_EXPIRY_REFRESH = process.env.JWT_EXPIRY_REFRESH || '7d';

// Validate secrets exist
if (!JWT_SECRET_ACCESS || JWT_SECRET_ACCESS.length < 32) {
    throw new Error('JWT_SECRET_ACCESS is not defined or too short in environment variables');
}

if (!JWT_SECRET_REFRESH || JWT_SECRET_REFRESH.length < 32) {
    throw new Error('JWT_SECRET_REFRESH is not defined or too short in environment variables');
}

const Auth = (req, res, next) => {
    try {
        const token = req.header('Authorization')?.replace("Bearer ", "");
        if (!token) {
            throw new SecurityException("No Token Provided", StatusCodes.FORBIDDEN);
        }
        const decoded = jwt.verify(token, JWT_SECRET_ACCESS);
        req.user = decoded;
        next();
    } catch (err) {
        if (err.name === 'TokenExpiredError') {
            return next(new SecurityException("Token has expired", StatusCodes.UNAUTHORIZED));
        }
        if (err.name === 'JsonWebTokenError') {
            return next(new SecurityException("Invalid token", StatusCodes.UNAUTHORIZED));
        }
        next(err);
    }
};

const AdminAuth  = (req, res, next) => {
    try {
        const token = req.header('Authorization')?.replace("Bearer ", "");
        if (!token) {
            throw new SecurityException("No Token Provided", StatusCodes.FORBIDDEN);
        }
        const decoded = jwt.verify(token, JWT_SECRET_ACCESS);
        if(decoded.role !==ROLES.ADMIN){
            throw new SecurityException("You don't have Access to requested resource")
        }
        req.user = decoded;
        next();
    } catch (err) {
        if (err.name === 'TokenExpiredError') {
            return next(new SecurityException("Token has expired", StatusCodes.UNAUTHORIZED));
        }
        if (err.name === 'JsonWebTokenError') {
            return next(new SecurityException("Invalid token", StatusCodes.UNAUTHORIZED));
        }
        if (err.name === 'NotBeforeError') {
            return next(new SecurityException("Token not yet valid", StatusCodes.UNAUTHORIZED));
        }
        next(err);
    }
}

// Generate access token
function generateAccessToken(payload) {
    if (!JWT_SECRET_ACCESS) {
        throw new Error('JWT_SECRET_ACCESS is not defined');
    }
    return jwt.sign(payload, JWT_SECRET_ACCESS, {
        expiresIn: JWT_EXPIRY_ACCESS
    });
}

// Generate refresh token
function generateRefreshToken(payload) {
    if (!JWT_SECRET_REFRESH) {
        throw new Error('JWT_SECRET_REFRESH is not defined');
    }
    return jwt.sign(payload, JWT_SECRET_REFRESH, {
        expiresIn: JWT_EXPIRY_REFRESH
    });
}


// Verify refresh token
function verifyRefreshToken(token) {
    if (!JWT_SECRET_REFRESH) {
        throw new Error('JWT_SECRET_REFRESH is not defined');
    }
    return jwt.verify(token, JWT_SECRET_REFRESH);
}

module.exports = {
    Auth,
    AdminAuth,
    generateAccessToken,
    generateRefreshToken,
    verifyRefreshToken,
    JWT_SECRET_ACCESS,
    JWT_SECRET_REFRESH
};