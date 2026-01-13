const sendSuccessResponse = (res, statusCode,message, data = null) => {
  return res.status(statusCode).json({
    success: true,
    message: message,
    data
  });
};

module.exports = sendSuccessResponse;
