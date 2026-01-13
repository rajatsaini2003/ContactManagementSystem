const { StatusCodes } = require('http-status-codes');
const AppError = require('./AppError');

class ValidationException extends AppError {
  constructor(message, details = []) {
    super(message, StatusCodes.BAD_REQUEST, "VALIDATION_ERROR", "VALIDATION");
    this.details = details;
    this.isValidationError = true;
  }

  static fromJoi(error) {
    const details = error.details.map(detail => ({
      field: detail.path.join('.'),
      message: detail.message,
      type: detail.type
    }));
    
    return new ValidationException('Validation failed', details);
  }
}

module.exports = ValidationException;
