const rateLimit = require('express-rate-limit');

const authLimiter = rateLimit({
  windowMs: 2 * 60 * 1000, // 2 minutes
  max: 10, // 10 attempts
  message: 'Too many attempts, please try again after 2 minutes',
  standardHeaders: true,
  legacyHeaders: false,
});

const apiLimiter = rateLimit({
  windowMs: 2 * 60 * 1000,
  max: 100, // 100 requests per 2 minutes,
  message: "Too many requests, please try again later"
});

module.exports = { authLimiter, apiLimiter };