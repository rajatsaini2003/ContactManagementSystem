const { StatusCodes } = require('http-status-codes');
const AppError = require('./AppError')
class SecurityException extends AppError {
  constructor(
    message = "Unauthorized access",
    statusCode = StatusCodes.UNAUTHORIZED,
    errorCode = "SECURITY_VIOLATION"
  ) {
    super(message, statusCode, errorCode, "SECURITY");
    this.isSecurityError = true;
  }
}

module.exports = SecurityException