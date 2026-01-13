const AppError = require('./AppError')
class NotFoundException extends AppError {
  constructor(resource) {
    super(`${resource} not found`, 404, "NOT_FOUND", "CUSTOMER");
  }
}

module.exports = NotFoundException