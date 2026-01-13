const sendSuccessResponse = (res, statusCode, data = null) => {
  return res.status(statusCode).json({
    success: true,
    statusCode,
    data
  });
};

module.exports = sendSuccessResponse;
