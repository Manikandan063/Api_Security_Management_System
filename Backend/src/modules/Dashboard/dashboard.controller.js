const dashboardService = require('./dashboard.service');
const { successResponse, errorResponse } = require('../../utils/responseHandler');

const getSummary = async (req, res) => {
  try {
    const appId = req.query.appId;
    const data = await dashboardService.getDashboardSummary(req.user.id, appId);
    return successResponse(res, 'Dashboard summary retrieved successfully', data);
  } catch (error) {
    return errorResponse(res, error.message, [], 400);
  }
};

module.exports = {
  getSummary
};
