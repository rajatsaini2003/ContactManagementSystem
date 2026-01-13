const morgan = require('morgan');
const logger = require('../logger/index');

// Attach correlationId token
morgan.token('correlationId', (req) => req.correlationId());

// Log user (if authenticated)
morgan.token('user', (req) => req.user?.sub || 'anonymous');

const stream = {
  write: (message) => {
    logger.info(message.trim());
  },
};

const morganMiddleware = morgan(
  `:method :url 
  status=:status 
  content-length=:res[content-length] 
  response-time=:response-time ms  
  correlationId=:correlationId
  user=:user 
  ip=:remote-addr`,
  { stream }
);

module.exports = morganMiddleware;
