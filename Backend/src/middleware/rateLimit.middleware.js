const rateLimit = require('express-rate-limit');
const { DEFAULT_WINDOW_MS, DEFAULT_MAX_REQUESTS } = require('../constants/rateLimit');

const apiLimiter = rateLimit({
  windowMs: DEFAULT_WINDOW_MS,
  max: DEFAULT_MAX_REQUESTS,
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again after 15 minutes',
    errors: []
  }
});

module.exports = apiLimiter;
