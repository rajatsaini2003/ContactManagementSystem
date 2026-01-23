const { StatusCodes } = require('http-status-codes');
const logger = require('../logger');
class GlobalErrorHandlerMiddleware {
 
  constructor(env = "dev") {
    this.env = env;
  }
  handle = (err, req, res, next) => {
    this.handleError(err, req, res);
  };
 
  handleError(err, req, res) {
    logger.error('APPLICATION_ERROR', {
      message: err.message,
      errorCode: err.errorCode,
      category: err.category,
      statusCode: err.statusCode,
      method: req.method,
      path: req.originalUrl,
      correlationId: req.correlationId(),
      ip: req.ip,
      user: req.user?.id || null,
      stack: err.stack
    });

    // JSON PARSE ERROR → invalid JSON in request body
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        message: "Invalid JSON format in request body",
        errorCode: "INVALID_JSON"
      });
    }

    // VALIDATION → input validation failures
    if (err.category === "VALIDATION") {
      return res.status(StatusCodes.BAD_REQUEST).json({
        message: err.details?.[0]?.message || err.message,
        errorCode: err.errorCode
      });
    }
 
    // CUSTOMER / BUSINESS → return safe business messages
    if (err.category === "CUSTOMER" || err.category === "BUSINESS") {
      return res.status(err.statusCode).json({
        message: err.message,
        errorCode: err.errorCode
      });
    }
 
    // SYSTEM → Infra / dependency failure
    if (err.category === "SYSTEM") {
      return res.status(StatusCodes.SERVICE_UNAVAILABLE).json({
        message: "Service temporarily unavailable",
        errorCode: "SYSTEM_FAILURE"
      });
    }
 
    // SECURITY → auth / permission / tampering
    if (err.category === "SECURITY") {
      return res.status(err.statusCode || StatusCodes.FORBIDDEN).json({
        message: err.message || "Unauthorized access",
        errorCode: err.errorCode || "SECURITY_VIOLATION"
      });
    }
 
    // Unexpected / Bug
    return this.handleUnexpected(err, req, res);
  }
 
  handleUnexpected(err, req, res) {
 
    if (this.env !== "production") {
      return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
        message: err.message,
        stack: err.stack
      });
    }
 
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      message: "Something went wrong",
      errorCode: "INTERNAL_SERVER_ERROR"
    });
  }
}
 
module.exports = GlobalErrorHandlerMiddleware;