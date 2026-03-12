const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

// Import utilities
const logger = require('./lib/logger');
const { initRedis } = require('./lib/redis');

// Import database utilities
const { 
  initializePrisma, 
  checkDatabaseConnection, 
  disconnectDatabase,
  getDatabaseStats,
  createDatabaseIndexes
} = require('./lib/database');

// Import routes
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const postRoutes = require('./routes/posts');
const marketplaceRoutes = require('./routes/marketplace');
const coursesRoutes = require('./routes/courses');
const messageRoutes = require('./routes/messages');
const notificationRoutes = require('./routes/notifications');

const app = express();
const PORT = process.env.PORT || 5000;

// Security middleware
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));

// Rate limiting with environment configuration
const limiter = rateLimit({
  windowMs: process.env.RATE_LIMIT_WINDOW_MS || 15 * 60 * 1000, // 15 minutes
  max: process.env.RATE_LIMIT_MAX_REQUESTS || 100, // limit each IP to 100 requests per windowMs
  message: {
    error: 'Too many requests from this IP, please try again later.',
    retryAfter: Math.ceil((process.env.RATE_LIMIT_WINDOW_MS || 15 * 60 * 1000) / 1000)
  },
  standardHeaders: true,
  legacyHeaders: false
});
app.use(limiter);

// Body parsing middleware
app.use(express.json({ limit: process.env.MAX_FILE_SIZE || '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Initialize database connection (will be done in server startup)

// Enhanced health check with database status
app.get('/health', async (req, res) => {
  try {
    const dbStatus = await checkDatabaseConnection();
    const stats = await getDatabaseStats();
    
    const statusCode = dbStatus.status === 'connected' ? 200 : 503;
    
    res.status(statusCode).json({ 
      status: dbStatus.status === 'connected' ? 'OK' : 'DEGRADED', 
      timestamp: new Date().toISOString(),
      database: dbStatus,
      stats: stats,
      version: process.env.npm_package_version || '1.0.0',
      environment: process.env.NODE_ENV || 'development'
    });
  } catch (error) {
    res.status(503).json({
      status: 'ERROR',
      timestamp: new Date().toISOString(),
      error: 'Database connection failed',
      message: error.message
    });
  }
});

// Database stats endpoint
app.get('/api/stats', async (req, res) => {
  try {
    const stats = await getDatabaseStats();
    if (stats.error) {
      res.status(503).json(stats);
    } else {
      res.json(stats);
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve database statistics', message: error.message });
  }
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/marketplace', marketplaceRoutes);
app.use('/api/courses', coursesRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/notifications', notificationRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  logger.error(`${err.status || 500} - ${err.message} - ${req.originalUrl} - ${req.method} - ${req.ip}`, { stack: err.stack });
  
  // Don't leak stack traces in production
  const errorResponse = process.env.NODE_ENV === 'production' 
    ? { error: 'An unexpected error occurred' } 
    : { error: err.message, stack: err.stack };
    
  res.status(err.status || 500).json(errorResponse);
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Graceful shutdown handling
process.on('SIGINT', async () => {
  logger.info('🛑 Shutting down gracefully...');
  await disconnectDatabase();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  logger.info('🛑 Shutting down gracefully...');
  await disconnectDatabase();
  process.exit(0);
});

// Start server
app.listen(PORT, async () => {
  logger.info(`🚀 MindDo Backend Server Starting on port ${PORT}...`);
  
  try {
    // Initialize Redis Caching
    logger.info('🔄 Initializing Redis connection...');
    await initRedis();

    // Initialize Prisma client first
    logger.info('🔄 Initializing database connection...');
    initializePrisma();
    
    // Check database connection
    const dbStatus = await checkDatabaseConnection();
    if (dbStatus.status === 'connected') {
      logger.info('✅ Database connected successfully');
      
      // Create indexes for better performance
      await createDatabaseIndexes();
      
      // Get initial stats
      try {
        const stats = await getDatabaseStats();
        if (!stats.error) {
          console.log('📊 Database Statistics:');
          console.log(`   👥 Users: ${stats.users}`);
          console.log(`   📝 Posts: ${stats.posts}`);
          logger.info(`   💬 Comments: ${stats.comments}`);
          logger.info(`   ❤️  Likes: ${stats.likes}`);
          logger.info(`   🔗 Follows: ${stats.follows}`);
          logger.info(`   💌 Messages: ${stats.messages}`);
          logger.info(`   🏷️  Hashtags: ${stats.hashtags}`);
        }
      } catch (error) {
        logger.warn(`⚠️  Could not retrieve database statistics: ${error.message}`);
      }
    } else {
      logger.error(`❌ Database connection failed: ${dbStatus.message}`);
      logger.warn('⚠️  Server will continue running but database features will be unavailable.');
    }
    
    logger.info('🌐 Server Information:');
    logger.info(`   🏠 Server: http://localhost:${PORT}`);
    logger.info(`   🏥 Health: http://localhost:${PORT}/health`);
    logger.info(`   📊 Stats: http://localhost:${PORT}/api/stats`);
    logger.info(`   🎯 Environment: ${process.env.NODE_ENV || 'development'}`);
    logger.info(`   🔒 CORS Origin: ${process.env.FRONTEND_URL || 'http://localhost:3000'}`);
    logger.info('✨ MindDo Backend is ready to connect minds! ✨');
    
  } catch (error) {
    logger.error('❌ Failed to start server:', error);
  }
});
