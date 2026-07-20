const { sequelize, Auth, Application, RequestLog, BlockedIP } = require('./src/models');

async function seedData() {
  try {
    await sequelize.authenticate();
    console.log('Connected to DB');

    // Find first user and application
    const user = await Auth.findOne();
    if (!user) {
      console.log('No user found to seed data for.');
      process.exit(1);
    }

    let application = await Application.findOne({ where: { userId: user.id } });
    if (!application) {
      // Create a dummy app if none exists
      application = await Application.create({
        name: 'Production E-commerce API',
        environment: 'production',
        userId: user.id
      });
      console.log('Created a dummy application.');
    }

    const appId = application.id;

    // Seed 5 Request Logs
    const requestLogsData = [
      { applicationId: appId, method: 'GET', endpoint: '/api/v1/products', statusCode: 200, responseTimeMs: 45, ipAddress: '192.168.1.101', userAgent: 'Mozilla/5.0' },
      { applicationId: appId, method: 'POST', endpoint: '/api/v1/checkout', statusCode: 201, responseTimeMs: 120, ipAddress: '192.168.1.105', userAgent: 'PostmanRuntime/7.28.4' },
      { applicationId: appId, method: 'GET', endpoint: '/api/v1/users/profile', statusCode: 401, responseTimeMs: 30, ipAddress: '10.0.0.45', userAgent: 'curl/7.68.0' },
      { applicationId: appId, method: 'PUT', endpoint: '/api/v1/orders/123', statusCode: 200, responseTimeMs: 85, ipAddress: '172.16.2.14', userAgent: 'Mozilla/5.0' },
      { applicationId: appId, method: 'DELETE', endpoint: '/api/v1/cart/items', statusCode: 500, responseTimeMs: 500, ipAddress: '192.168.1.200', userAgent: 'Insomnia/2023.2.0' }
    ];

    await RequestLog.bulkCreate(requestLogsData);
    console.log('5 Request Logs seeded.');

    // Seed 5 Blocked IPs
    const blockedIpsData = [
      { applicationId: appId, ipAddress: '185.15.22.1', reason: 'Brute force login attempts', expiresAt: new Date(Date.now() + 86400000) },
      { applicationId: appId, ipAddress: '45.32.12.99', reason: 'DDoS traffic detected', expiresAt: null },
      { applicationId: appId, ipAddress: '104.28.33.15', reason: 'Rate limit exceeded significantly', expiresAt: new Date(Date.now() + 3600000) },
      { applicationId: appId, ipAddress: '77.241.144.12', reason: 'Malicious payload signature', expiresAt: null },
      { applicationId: appId, ipAddress: '93.184.216.34', reason: 'Botnet activity', expiresAt: new Date(Date.now() + 604800000) }
    ];

    await BlockedIP.bulkCreate(blockedIpsData);
    console.log('5 Blocked IPs seeded.');

    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
}

seedData();
