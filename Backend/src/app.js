const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');
const cookieParser = require('cookie-parser');
const errorMiddleware = require('./middleware/error.middleware');
const rateLimitMiddleware = require('./middleware/rateLimit.middleware');
const routes = require('./routes/index');

const app = express();

// Security Middleware
app.use(helmet());
app.use(cors());

// Rate Limiting (Disabled for Main Admin Dashboard)
// app.use(rateLimitMiddleware);

// Utility Middleware
app.use(compression());
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logging
app.use(morgan('dev'));

// API Routes
app.use('/api/v1', routes);

// 404 Route
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    errors: []
  });
});

// Global Error Handler
app.use(errorMiddleware);

module.exports = app;
