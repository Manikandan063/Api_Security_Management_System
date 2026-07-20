const { BlockedIP, Application } = require('../../models');

const verifyApplicationOwnership = async (applicationId, userId) => {
  const application = await Application.findOne({ where: { id: applicationId, userId } });
  if (!application) {
    throw new Error('Application not found or unauthorized');
  }
  return application;
};

const blockIP = async (data, userId) => {
  await verifyApplicationOwnership(data.applicationId, userId);
  
  // Check if IP is already blocked for this application
  const existingBlock = await BlockedIP.findOne({ 
    where: { applicationId: data.applicationId, ipAddress: data.ipAddress } 
  });
  
  if (existingBlock) {
    return await existingBlock.update(data);
  }
  
  return await BlockedIP.create(data);
};

const unblockIP = async (id, userId) => {
  const blockedIP = await BlockedIP.findByPk(id, {
    include: [{ model: Application, as: 'application' }]
  });
  
  if (!blockedIP || blockedIP.application.userId !== userId) {
    throw new Error('Blocked IP record not found or unauthorized');
  }
  
  await blockedIP.destroy();
  return { message: 'IP address unblocked successfully' };
};

const getBlockedIPs = async (applicationId, userId) => {
  await verifyApplicationOwnership(applicationId, userId);
  return await BlockedIP.findAll({ where: { applicationId } });
};

module.exports = {
  blockIP,
  unblockIP,
  getBlockedIPs
};
