const { RequestLog, Application, ApiKey } = require('../../models');

const verifyApiKey = async (keyValue) => {
  const apiKey = await ApiKey.findOne({ 
    where: { key: keyValue, status: 'active' },
    include: [{ model: Application, as: 'application' }]
  });
  
  if (!apiKey || apiKey.application.status !== 'active') {
    throw new Error('Invalid or inactive API Key');
  }
  
  // Update last used at
  await apiKey.update({ lastUsedAt: new Date() });
  
  return apiKey.applicationId;
};

const createLog = async (data, keyValue) => {
  const applicationId = await verifyApiKey(keyValue);
  
  return await RequestLog.create({
    ...data,
    applicationId
  });
};

const getLogs = async (applicationId, userId, options) => {
  // Ensure the application belongs to the user
  const application = await Application.findOne({ where: { id: applicationId, userId } });
  if (!application) {
    throw new Error('Application not found or unauthorized');
  }

  const { page = 1, limit = 50 } = options;
  const offset = (page - 1) * limit;

  const { count, rows } = await RequestLog.findAndCountAll({
    where: { applicationId },
    order: [['createdAt', 'DESC']],
    limit: parseInt(limit),
    offset: parseInt(offset)
  });

  return {
    total: count,
    page: parseInt(page),
    limit: parseInt(limit),
    totalPages: Math.ceil(count / limit),
    logs: rows
  };
};

module.exports = {
  createLog,
  getLogs
};
