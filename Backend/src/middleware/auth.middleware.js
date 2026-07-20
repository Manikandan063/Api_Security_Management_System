const { verifyToken } = require('../utils/encryption');
const { errorResponse } = require('../utils/responseHandler');
const { Auth } = require('../models');

const authMiddleware = async (req, res, next) => {
  try {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }
    
    if (!token) {
      return errorResponse(res, 'Not authorized to access this route', [], 401);
    }
    
    const decoded = verifyToken(token);
    const user = await Auth.findByPk(decoded.id);
    
    if (!user) {
      return errorResponse(res, 'User not found', [], 404);
    }
    
    req.user = user;
    next();
  } catch (error) {
    return errorResponse(res, 'Not authorized to access this route', [error.message], 401);
  }
};

module.exports = authMiddleware;
