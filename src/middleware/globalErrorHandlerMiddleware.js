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

    // VALIDATION → input validation failures
    if (err.category === "VALIDATION") {
      return res.status(400).json({
        statusCode: err.statusCode,
        message: err.details[0].message || err.message,
        errorCode: err.errorCode
      });
    }
 
    // CUSTOMER / BUSINESS → return safe business messages
    if (err.category === "CUSTOMER" || err.category === "BUSINESS") {
      return res.status(err.statusCode).json({
        statusCode: err.statusCode,
        message: err.message,
        errorCode: err.errorCode
      });
    }
 
    // SYSTEM → Infra / dependency failure
    if (err.category === "SYSTEM") {
      return res.status(503).json({
        statusCode: 503,
        message: "Service temporarily unavailable",
        errorCode: "SYSTEM_FAILURE"
      });
    }
 
    // SECURITY → auth / permission / tampering
    if (err.category === "SECURITY") {
      return res.status(401).json({
        statusCode: 401,
        message: "Unauthorized access",
        errorCode: "SECURITY_VIOLATION"
      });
    }
 
    // Unexpected / Bug
    return this.handleUnexpected(err, req, res);
  }
 
  handleUnexpected(err, req, res) {
 
    if (this.env !== "production") {
      return res.status(500).json({
        statusCode: 500,
        message: err.message,
        stack: err.stack
      });
    }
 
    return res.status(500).json({
      statusCode: err.statusCode,
      message: "Something went wrong",
      errorCode: "INTERNAL_SERVER_ERROR"
    });
  }
}
 
module.exports = GlobalErrorHandlerMiddleware;