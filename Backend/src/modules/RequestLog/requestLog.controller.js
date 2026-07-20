const requestLogService = require('./requestLog.service');
const { successResponse, errorResponse } = require('../../utils/responseHandler');

const ingest = async (req, res) => {
  try {
    const apiKey = req.headers['x-api-key'];
    if (!apiKey) {
      return errorResponse(res, 'API Key is missing', [], 401);
    }
    
    await requestLogService.createLog(req.body, apiKey);
    
    // Using 202 Accepted because log ingestion shouldn't block the client
    return successResponse(res, 'Log ingested successfully', {}, 202);
  } catch (error) {
    return errorResponse(res, error.message, [], 400);
  }
};

const getLogs = async (req, res) => {
  try {
    const { applicationId, page, limit } = req.query;
    const data = await requestLogService.getLogs(applicationId, req.user.id, { page, limit });
    return successResponse(res, 'Logs retrieved successfully', data);
  } catch (error) {
    return errorResponse(res, error.message, [], 400);
  }
};

module.exports = {
  ingest,
  getLogs
};
