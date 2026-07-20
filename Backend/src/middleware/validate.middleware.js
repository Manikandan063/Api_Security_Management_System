const { errorResponse } = require('../utils/responseHandler');

const validateMiddleware = (schema) => {
  return (req, res, next) => {
    try {
      if (schema.body) {
        req.body = schema.body.parse(req.body);
      }
      if (schema.query) {
        req.query = schema.query.parse(req.query);
      }
      if (schema.params) {
        req.params = schema.params.parse(req.params);
      }
      next();
    } catch (error) {
      if (error.errors) {
        const formattedErrors = error.errors.map(err => ({
          field: err.path.join('.'),
          message: err.message
        }));
        return errorResponse(res, 'Validation Error', formattedErrors, 400);
      }
      return errorResponse(res, 'Validation Error', [error.message], 400);
    }
  };
};

module.exports = validateMiddleware;
