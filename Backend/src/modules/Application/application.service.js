const { Application } = require('../../models');

const createApplication = async (data, userId) => {
  return await Application.create({ ...data, userId });
};

const getUserApplications = async (userId) => {
  return await Application.findAll({ where: { userId } });
};

const getApplicationById = async (id, userId) => {
  const application = await Application.findOne({ where: { id, userId } });
  if (!application) {
    throw new Error('Application not found');
  }
  return application;
};

const updateApplication = async (id, userId, updateData) => {
  const application = await getApplicationById(id, userId);
  return await application.update(updateData);
};

const deleteApplication = async (id, userId) => {
  const application = await getApplicationById(id, userId);
  await application.destroy();
  return { message: 'Application deleted successfully' };
};

module.exports = {
  createApplication,
  getUserApplications,
  getApplicationById,
  updateApplication,
  deleteApplication
};
