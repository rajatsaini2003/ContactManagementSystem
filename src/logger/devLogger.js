const { createLogger, format, transports } = require('winston');

const devLogger = () => {
  return createLogger({
    level: 'debug',
    format: format.combine(
      format.colorize(),
      format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
      format.errors({ stack: true }), 
      format.printf(({ timestamp, level, message, stack, ...meta }) => {
        return `
${timestamp} [${level}]: ${message}
${stack ? stack : ''}
${Object.keys(meta).length ? JSON.stringify(meta, null, 2) : ''}
`;
      })
    ),
    transports: [
      new transports.Console(),
      new transports.File({ filename: 'logs/error.log', level: 'error' }),
      new transports.File({ filename: 'logs/combined.log' })
    ]
  });
};

module.exports = devLogger;
