const settingsService = require('./settings.service');
const { successResponse, errorResponse } = require('../../utils/responseHandler');

const updateProfile = async (req, res) => {
  try {
    await settingsService.updateProfile(req.user.id, req.body);
    return successResponse(res, 'Profile updated successfully', {});
  } catch (error) {
    return errorResponse(res, error.message, [], 400);
  }
};

module.exports = {
  updateProfile
};
