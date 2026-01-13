const { createLogger, format, transports } = require('winston');
const os = require('node:os');

const productionLogger = () => {
  return createLogger({
    level: 'info', //  capture info + warn + error
    defaultMeta: {
      service: 'contact-management-api',
      env: 'production',
      host: os.hostname()
    },
    format: format.combine(
      format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
      format.errors({ stack: true }), // keep stack traces
      format.json() // structured logs
    ),
    transports: [
      // Console for containerized environments (Docker/K8s)
      new transports.Console(),

      new transports.File({
        filename: 'logs/error.log',
        level: 'error'
      }),
      new transports.File({
        filename: 'logs/combined.log'
      })
    ],
    exitOnError: false
  });
};

module.exports = productionLogger;
