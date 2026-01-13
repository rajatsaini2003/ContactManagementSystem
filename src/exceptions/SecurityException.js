const AppError = require('./AppError')
class SecurityException extends AppError {
  constructor(
    message = "Unauthorized access",
    statusCode = 401,
    errorCode = "SECURITY_VIOLATION"
  ) {
    super(message, statusCode, errorCode, "SECURITY");
    this.isSecurityError = true;
  }
}

module.exports = SecurityException