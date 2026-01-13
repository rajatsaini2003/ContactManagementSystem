const { StatusCodes } = require("http-status-codes");

class AppError extends Error {
  constructor(message, statusCode = StatusCodes.INTERNAL_SERVER_ERROR, errorCode = "GENERIC_ERROR", category = "SYSTEM") {
    super(message);
 
    this.statusCode = statusCode;
    this.errorCode = errorCode;
 
    // Explicit classification
    this.category = category;  
    // CUSTOMER | BUSINESS | SYSTEM | SECURITY | VALIDATION
 
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}
 
module.exports = AppError;