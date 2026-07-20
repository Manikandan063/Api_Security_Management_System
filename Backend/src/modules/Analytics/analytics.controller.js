const analyticsService = require('./analytics.service');
const { successResponse, errorResponse } = require('../../utils/responseHandler');

const getTraffic = async (req, res) => {
  try {
    const { applicationId, timeframe } = req.query;
    if (!applicationId) {
      return errorResponse(res, 'applicationId query parameter is required', [], 400);
    }
    
    const data = await analyticsService.getTrafficStats(applicationId, req.user.id, timeframe);
    return successResponse(res, 'Analytics retrieved successfully', data);
  } catch (error) {
    return errorResponse(res, error.message, [], 400);
  }
};

module.exports = {
  getTraffic
};
