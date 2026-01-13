const devLogger = require('./devLogger');
const productionLogger = require('./productionLogger');

let logger = null;

if (process.env.NODE_ENV === 'production') {
    logger = productionLogger();
} else if (process.env.NODE_ENV === 'dev') {
    logger = devLogger();
} else {
    // Fallback to dev logger if NODE_ENV is not set
    logger = devLogger();
}

// Ensure logger is never null
if (!logger) {
    console.warn('Logger initialization failed, using console fallback');
    logger = {
        info: console.log,
        error: console.error,
        warn: console.warn,
        debug: console.log
    };
}

module.exports = logger;