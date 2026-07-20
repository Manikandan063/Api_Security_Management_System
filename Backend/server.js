require('dotenv').config();
const app = require('./src/app');
const { connectDB, sequelize } = require('./src/config/db');
const logger = require('./src/utils/logger');

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await connectDB();
    
    // Sync models in development
    if (process.env.NODE_ENV === 'development') {
      await sequelize.sync();
      logger.info('Database synchronized successfully.');
    }
    
    app.listen(PORT, () => {
      logger.info(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
