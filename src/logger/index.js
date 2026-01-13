const { createLogger, format, transports } = require('winston');

const env = process.env.NODE_ENV || 'development';
const isProd = env === 'production';

const logger = createLogger({
  level: process.env.LOG_LEVEL || (isProd ? 'info' : 'debug'),

  defaultMeta: {
    service: 'contact-management-api',
    env
  },

  format: isProd
    ? format.combine(
        format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        format.errors({ stack: true }),
        format.json()
      )
    : format.combine(
        format.colorize(),
        format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        format.errors({ stack: true }),
        format.printf(({ timestamp, level, message, stack, ...meta }) => {
          return `
${timestamp} [${level}]: ${message}
${stack || ''}
${Object.keys(meta).length ? JSON.stringify(meta, null, 2) : ''}
`;
        })
      ),

  transports: [
    new transports.Console()
],

  exitOnError: false,
});

module.exports = logger;
