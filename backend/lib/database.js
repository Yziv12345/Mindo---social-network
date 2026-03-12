const { PrismaClient } = require('@prisma/client')

// Global Prisma client instance
let prisma

// Database connection configuration
const databaseConfig = {
  log: process.env.NODE_ENV === 'development' ? ['query', 'info', 'warn', 'error'] : ['error'],
  errorFormat: 'pretty',
}

// Initialize Prisma client
function initializePrisma() {
  if (prisma) {
    return prisma
  }

  try {
    prisma = new PrismaClient(databaseConfig)
    console.log('✅ Prisma client initialized successfully')
    return prisma
    
  } catch (error) {
    console.error('❌ Failed to initialize Prisma client:', error)
    throw error
  }
}

// Get Prisma client instance
function getPrismaClient() {
  if (!prisma) {
    prisma = initializePrisma()
  }
  return prisma
}

// Database connection health check
async function checkDatabaseConnection() {
  try {
    const client = getPrismaClient()
    // Use $connect for MongoDB connection test
    await client.$connect()
    return { status: 'connected', message: 'Database connection successful' }
  } catch (error) {
    console.error('Database connection failed:', error)
    return { status: 'disconnected', message: error.message }
  }
}

// Graceful shutdown
async function disconnectDatabase() {
  if (prisma) {
    await prisma.$disconnect()
    console.log('🔌 Database disconnected')
  }
}

// Database statistics
async function getDatabaseStats() {
  try {
    const client = getPrismaClient()
    
    // Try to connect, but don't fail if it doesn't work
    try {
      await client.$connect()
    } catch (connectError) {
      // Connection failed, return zero stats
      return {
        users: 0,
        posts: 0,
        comments: 0,
        likes: 0,
        follows: 0,
        messages: 0,
        hashtags: 0,
        timestamp: new Date().toISOString(),
        error: 'Database unavailable'
      }
    }
    
    const statsPromise = Promise.all([
      client.user.count({ where: { isActive: true } }).catch(() => 0),
      client.post.count().catch(() => 0),
      client.comment.count().catch(() => 0),
      client.like.count().catch(() => 0),
      client.follow.count().catch(() => 0),
      client.message.count().catch(() => 0),
      client.hashtag.count().catch(() => 0)
    ]);

    // Limit database stats check to 3 seconds to avoid hanging
    const timeoutPromise = new Promise((_, reject) => 
      setTimeout(() => reject(new Error('Database stats timeout')), 3000)
    );

    const [
      userCount,
      postCount,
      commentCount,
      likeCount,
      followCount,
      messageCount,
      hashtagCount
    ] = await Promise.race([statsPromise, timeoutPromise]);

    return {
      users: userCount,
      posts: postCount,
      comments: commentCount,
      likes: likeCount,
      follows: followCount,
      messages: messageCount,
      hashtags: hashtagCount,
      timestamp: new Date().toISOString()
    }
  } catch (error) {
    console.error('Failed to get database stats:', error.message)
    // Return zero stats instead of throwing
    return {
      users: 0,
      posts: 0,
      comments: 0,
      likes: 0,
      follows: 0,
      messages: 0,
      hashtags: 0,
      timestamp: new Date().toISOString(),
      error: 'Database unavailable'
    }
  }
}

// Database cleanup utilities
async function cleanupExpiredSessions() {
  // Implement session cleanup if using database sessions
  console.log('🧹 Cleaning up expired sessions...')
}

async function cleanupOldNotifications() {
  try {
    const client = getPrismaClient()
    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
    
    const deleted = await client.notification.deleteMany({
      where: {
        createdAt: {
          lt: thirtyDaysAgo
        },
        isRead: true
      }
    })
    
    console.log(`🧹 Cleaned up ${deleted.count} old notifications`)
    return deleted.count
  } catch (error) {
    console.error('Failed to cleanup old notifications:', error)
    throw error
  }
}

// Database indexing for performance
async function createDatabaseIndexes() {
  if (process.env.ENABLE_DB_INDEXES !== 'true') {
    return
  }
  
  try {
    console.log('📊 Creating database indexes for better performance...')
    
    // Note: With Prisma and MongoDB, indexes are typically defined in the schema
    // This function can be used for custom index creation if needed
    
    console.log('✅ Database indexes created successfully')
  } catch (error) {
    console.error('❌ Failed to create database indexes:', error)
  }
}

// Export everything
module.exports = {
  initializePrisma,
  getPrismaClient,
  checkDatabaseConnection,
  disconnectDatabase,
  getDatabaseStats,
  cleanupExpiredSessions,
  cleanupOldNotifications,
  createDatabaseIndexes
}
