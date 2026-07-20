const applicationService = require('./application.service');
const { successResponse, errorResponse } = require('../../utils/responseHandler');

const create = async (req, res) => {
  try {
    const data = await applicationService.createApplication(req.body, req.user.id);
    return successResponse(res, 'Application created successfully', data, 201);
  } catch (error) {
    return errorResponse(res, error.message, [], 400);
  }
};

const getAll = async (req, res) => {
  try {
    const data = await applicationService.getUserApplications(req.user.id);
    return successResponse(res, 'Applications retrieved successfully', data);
  } catch (error) {
    return errorResponse(res, error.message, [], 400);
  }
};

const getById = async (req, res) => {
  try {
    const data = await applicationService.getApplicationById(req.params.id, req.user.id);
    return successResponse(res, 'Application retrieved successfully', data);
  } catch (error) {
    return errorResponse(res, error.message, [], 404);
  }
};

const update = async (req, res) => {
  try {
    const data = await applicationService.updateApplication(req.params.id, req.user.id, req.body);
    return successResponse(res, 'Application updated successfully', data);
  } catch (error) {
    return errorResponse(res, error.message, [], 400);
  }
};

const remove = async (req, res) => {
  try {
    const data = await applicationService.deleteApplication(req.params.id, req.user.id);
    return successResponse(res, 'Application deleted successfully', data);
  } catch (error) {
    return errorResponse(res, error.message, [], 404);
  }
};

module.exports = {
  create,
  getAll,
  getById,
  update,
  remove
};
