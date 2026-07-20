const blockedIPService = require('./blockedIP.service');
const { successResponse, errorResponse } = require('../../utils/responseHandler');

const block = async (req, res) => {
  try {
    const data = await blockedIPService.blockIP(req.body, req.user.id);
    return successResponse(res, 'IP blocked successfully', data, 201);
  } catch (error) {
    return errorResponse(res, error.message, [], 400);
  }
};

const unblock = async (req, res) => {
  try {
    const data = await blockedIPService.unblockIP(req.params.id, req.user.id);
    return successResponse(res, 'IP unblocked successfully', data);
  } catch (error) {
    return errorResponse(res, error.message, [], 400);
  }
};

const getBlocked = async (req, res) => {
  try {
    const { applicationId } = req.query;
    if (!applicationId) {
      return errorResponse(res, 'applicationId query parameter is required', [], 400);
    }
    const data = await blockedIPService.getBlockedIPs(applicationId, req.user.id);
    return successResponse(res, 'Blocked IPs retrieved successfully', data);
  } catch (error) {
    return errorResponse(res, error.message, [], 400);
  }
};

module.exports = {
  block,
  unblock,
  getBlocked
};
