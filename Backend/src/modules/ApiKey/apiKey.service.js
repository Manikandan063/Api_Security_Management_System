const { ApiKey, Application } = require('../../models');
const { generateApiKey } = require('../../utils/generateApiKey');
const STATUS = require('../../constants/status');

const verifyApplicationOwnership = async (applicationId, userId) => {
  const application = await Application.findOne({ where: { id: applicationId, userId } });
  if (!application) {
    throw new Error('Application not found or unauthorized');
  }
  return application;
};

const createKey = async (data, userId) => {
  await verifyApplicationOwnership(data.applicationId, userId);
  
  const keyValue = generateApiKey();
  
  return await ApiKey.create({
    ...data,
    key: keyValue
  });
};

const getApplicationKeys = async (applicationId, userId) => {
  await verifyApplicationOwnership(applicationId, userId);
  return await ApiKey.findAll({ where: { applicationId } });
};

const getKeyById = async (id, userId) => {
  const apiKey = await ApiKey.findByPk(id, {
    include: [{ model: Application, as: 'application' }]
  });
  
  if (!apiKey || apiKey.application.userId !== userId) {
    throw new Error('API Key not found or unauthorized');
  }
  return apiKey;
};

const updateKey = async (id, userId, updateData) => {
  const apiKey = await getKeyById(id, userId);
  return await apiKey.update(updateData);
};

const revokeKey = async (id, userId) => {
  const apiKey = await getKeyById(id, userId);
  return await apiKey.update({ status: STATUS.INACTIVE });
};

const deleteKey = async (id, userId) => {
  const apiKey = await getKeyById(id, userId);
  await apiKey.destroy();
  return { message: 'API Key deleted successfully' };
};

const getAllKeysForUser = async (userId) => {
  return await ApiKey.findAll({
    include: [{ 
      model: Application, 
      as: 'application',
      where: { userId }
    }]
  });
};

module.exports = {
  createKey,
  getApplicationKeys,
  getAllKeysForUser,
  getKeyById,
  updateKey,
  revokeKey,
  deleteKey
};
