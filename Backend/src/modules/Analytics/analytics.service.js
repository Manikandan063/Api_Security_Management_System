const { Sequelize } = require('sequelize');
const { RequestLog, Application } = require('../../models');

const verifyApplicationOwnership = async (applicationId, userId) => {
  const application = await Application.findOne({ where: { id: applicationId, userId } });
  if (!application) {
    throw new Error('Application not found or unauthorized');
  }
  return application;
};

const getTrafficStats = async (applicationId, userId, timeframe = '24h') => {
  await verifyApplicationOwnership(applicationId, userId);

  // Set timeframe condition
  let dateFrom = new Date();
  if (timeframe === '24h') dateFrom.setHours(dateFrom.getHours() - 24);
  else if (timeframe === '7d') dateFrom.setDate(dateFrom.getDate() - 7);
  else if (timeframe === '30d') dateFrom.setDate(dateFrom.getDate() - 30);

  // Aggregate requests by status code
  const statusStats = await RequestLog.findAll({
    attributes: [
      'statusCode',
      [Sequelize.fn('COUNT', Sequelize.col('id')), 'count']
    ],
    where: {
      applicationId,
      createdAt: { [Sequelize.Op.gte]: dateFrom }
    },
    group: ['statusCode']
  });

  // Calculate average response time
  const avgResponse = await RequestLog.findOne({
    attributes: [
      [Sequelize.fn('AVG', Sequelize.col('responseTimeMs')), 'avgTime']
    ],
    where: {
      applicationId,
      createdAt: { [Sequelize.Op.gte]: dateFrom }
    }
  });

  // Top endpoints
  const topEndpoints = await RequestLog.findAll({
    attributes: [
      'endpoint',
      [Sequelize.fn('COUNT', Sequelize.col('id')), 'count']
    ],
    where: {
      applicationId,
      createdAt: { [Sequelize.Op.gte]: dateFrom }
    },
    group: ['endpoint'],
    order: [[Sequelize.fn('COUNT', Sequelize.col('id')), 'DESC']],
    limit: 5
  });

  return {
    statusStats,
    averageResponseTimeMs: Math.round(avgResponse?.getDataValue('avgTime') || 0),
    topEndpoints
  };
};

module.exports = {
  getTrafficStats
};
