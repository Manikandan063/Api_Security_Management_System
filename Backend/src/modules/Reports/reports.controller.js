const reportsService = require('./reports.service');
const { successResponse, errorResponse } = require('../../utils/responseHandler');

const getReport = async (req, res) => {
  try {
    const { applicationId, timeframe } = req.query;
    if (!applicationId) {
      return errorResponse(res, 'applicationId query parameter is required', [], 400);
    }
    const data = await reportsService.generateTrafficReport(applicationId, req.user.id, timeframe || '30d');
    return successResponse(res, 'Report generated successfully', data);
  } catch (error) {
    return errorResponse(res, error.message, [], 400);
  }
};

module.exports = {
  getReport
};
