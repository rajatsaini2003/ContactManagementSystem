const AppError = require('../exceptions/AppError');
const { StatusCodes } = require('http-status-codes');

const requireFile = (req, res, next) => {
  if (!req.file) {
    return next(
      new AppError(
        'File is required',
        StatusCodes.BAD_REQUEST,
        'FILE_REQUIRED',
        'VALIDATION'
      )
    );
  }
  next();
};

module.exports = requireFile;
