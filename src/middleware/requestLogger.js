const logger = require('../logger');

const requestLogger = (req, res, next) => {
  const startTime = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - startTime;

    logger.info('HTTP_REQUEST', {
      method: req.method,
      url: req.originalUrl,
      statusCode: res.statusCode,
      duration: `${duration}ms`,
      ip: req.ip,
      correlationId: req.correlationId(),
      user: req.user?.sub || null
    });
  });

  next();
};

module.exports = requestLogger;
