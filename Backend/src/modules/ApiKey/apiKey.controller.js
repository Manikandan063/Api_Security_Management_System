const apiKeyService = require('./apiKey.service');
const { successResponse, errorResponse } = require('../../utils/responseHandler');

const create = async (req, res) => {
  try {
    const data = await apiKeyService.createKey(req.body, req.user.id);
    return successResponse(res, 'API Key created successfully', data, 201);
  } catch (error) {
    return errorResponse(res, error.message, [], 400);
  }
};

const getForApplication = async (req, res) => {
  try {
    const { applicationId } = req.query;
    let data;
    if (applicationId) {
      data = await apiKeyService.getApplicationKeys(applicationId, req.user.id);
    } else {
      data = await apiKeyService.getAllKeysForUser(req.user.id);
    }
    return successResponse(res, 'API Keys retrieved successfully', data);
  } catch (error) {
    return errorResponse(res, error.message, [], 400);
  }
};

const getById = async (req, res) => {
  try {
    const data = await apiKeyService.getKeyById(req.params.id, req.user.id);
    return successResponse(res, 'API Key retrieved successfully', data);
  } catch (error) {
    return errorResponse(res, error.message, [], 404);
  }
};

const update = async (req, res) => {
  try {
    const data = await apiKeyService.updateKey(req.params.id, req.user.id, req.body);
    return successResponse(res, 'API Key updated successfully', data);
  } catch (error) {
    return errorResponse(res, error.message, [], 400);
  }
};

const revoke = async (req, res) => {
  try {
    const data = await apiKeyService.revokeKey(req.params.id, req.user.id);
    return successResponse(res, 'API Key revoked successfully', data);
  } catch (error) {
    return errorResponse(res, error.message, [], 400);
  }
};

const remove = async (req, res) => {
  try {
    const data = await apiKeyService.deleteKey(req.params.id, req.user.id);
    return successResponse(res, 'API Key deleted successfully', data);
  } catch (error) {
    return errorResponse(res, error.message, [], 404);
  }
};

module.exports = {
  create,
  getForApplication,
  getById,
  update,
  revoke,
  remove
};
