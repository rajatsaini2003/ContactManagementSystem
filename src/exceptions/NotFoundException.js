const { StatusCodes } = require('http-status-codes');
const AppError = require('./AppError')
class NotFoundException extends AppError {
  constructor(resource) {
    super(`${resource} not found`, StatusCodes.NOT_FOUND, "NOT_FOUND", "CUSTOMER");
  }
}

module.exports = NotFoundException