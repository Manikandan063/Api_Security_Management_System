const { errorResponse } = require('../utils/responseHandler');
const logger = require('../utils/logger');

const errorMiddleware = (err, req, res, next) => {
  logger.error(err.message, { stack: err.stack, url: req.originalUrl, method: req.method });
  
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  return errorResponse(res, err.message || 'Internal Server Error', [], statusCode);
};

module.exports = errorMiddleware;
