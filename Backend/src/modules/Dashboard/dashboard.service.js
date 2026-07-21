const { Sequelize } = require('sequelize');
const { Application, RequestLog, ApiKey, BlockedIP } = require('../../models');

const getDashboardSummary = async (userId, filterAppId) => {
  const whereClause = { userId };
  if (filterAppId) {
    whereClause.id = filterAppId;
  }
  const applications = await Application.findAll({ where: whereClause });
  const appIds = applications.map(app => app.id);

  if (appIds.length === 0) {
    return {
      totalApplications: 0,
      totalRequests24h: 0,
      activeApiKeys: 0,
      totalBlockedIPs: 0
    };
  }

  const date24hAgo = new Date();
  date24hAgo.setHours(date24hAgo.getHours() - 24);

  const logs = await RequestLog.findAll({
    attributes: ['createdAt'],
    where: {
      applicationId: { [Sequelize.Op.in]: appIds },
      createdAt: { [Sequelize.Op.gte]: date24hAgo }
    }
  });

  const totalRequests = logs.length;

  const activeApiKeys = await ApiKey.count({
    where: {
      applicationId: { [Sequelize.Op.in]: appIds },
      status: 'active'
    }
  });

  const totalBlockedIPs = await BlockedIP.count({
    where: {
      applicationId: { [Sequelize.Op.in]: appIds }
    }
  });

  // Create chart data bucketing by 4-hour intervals for the last 24h
  const buckets = {
    '00:00': 0, '04:00': 0, '08:00': 0, '12:00': 0, '16:00': 0, '20:00': 0, '24:00': 0
  };
  
  const now = new Date();
  
  logs.forEach(log => {
    // Determine how many hours ago this log was
    const diffHours = (now - new Date(log.createdAt)) / (1000 * 60 * 60);
    
    // We map diffHours (0-24) to the labels (e.g. 24h ago is 00:00, 0h ago is 24:00)
    // Map backwards: if diffHours is close to 0, it belongs to the most recent bucket
    if (diffHours <= 2) buckets['24:00']++;
    else if (diffHours <= 6) buckets['20:00']++;
    else if (diffHours <= 10) buckets['16:00']++;
    else if (diffHours <= 14) buckets['12:00']++;
    else if (diffHours <= 18) buckets['08:00']++;
    else if (diffHours <= 22) buckets['04:00']++;
    else buckets['00:00']++;
  });

  const chartData = Object.keys(buckets).map(time => ({
    time,
    requests: buckets[time]
  }));

  return {
    totalApplications: applications.length,
    totalRequests24h: totalRequests,
    activeApiKeys,
    totalBlockedIPs,
    chartData
  };
};

module.exports = {
  getDashboardSummary
};
