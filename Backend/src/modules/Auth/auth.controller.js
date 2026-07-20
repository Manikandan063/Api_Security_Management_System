const { successResponse, errorResponse } = require('../../utils/responseHandler');
const authService = require('./auth.service');

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const data = await authService.loginUser(email, password);
    return successResponse(res, 'Login successful', data);
  } catch (error) {
    return errorResponse(res, error.message, [], 400);
  }
};

const register = async (req, res, next) => {
  try {
    const data = await authService.registerUser(req.body);
    return successResponse(res, 'User registered successfully', data, 201);
  } catch (error) {
    return errorResponse(res, error.message, [], 400);
  }
};

module.exports = {
  login,
  register
};
