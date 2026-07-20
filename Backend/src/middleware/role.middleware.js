const { errorResponse } = require('../utils/responseHandler');

const roleMiddleware = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return errorResponse(res, 'User role is not authorized to access this route', [], 403);
    }
    next();
  };
};

module.exports = roleMiddleware;
