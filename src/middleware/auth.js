const jwt = require("jsonwebtoken");
const SecurityException = require("../exceptions/SecurityException");
const statusCode = require('../utilities/statusCodes.json')
const Auth = (req, res, next) => {
    try {
        const token = req.header('Authorization')?.replace("Bearer ","");
        if (!token){
            throw new SecurityException("No Token Provided",statusCode.clientError.FORBIDDEN)
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET_ACCESS);
        req.user = decoded;
        next();
    } catch (err) {
        next(err)
    }
};
module.exports = Auth