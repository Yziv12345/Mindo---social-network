const { createClient } = require('redis');
const logger = require('./logger');

let redisClient = null;

const initRedis = async () => {
  if (redisClient) return redisClient;

  // Uses default localhost:6379 if REDIS_URL not set
  redisClient = createClient({
    url: process.env.REDIS_URL,
    socket: {
      reconnectStrategy: (retries) => {
        if (retries > 2) {
          logger.warn('Redis retry limit exceeded. Disabling cache.');
          return new Error('Retry time exhausted');
        }
        return Math.min(retries * 50, 500);
      }
    }
  });

  redisClient.on('error', (err) => {
    logger.error('Redis Client Error', err);
  });

  redisClient.on('connect', () => {
    logger.info('Connected to Redis server');
  });

  try {
    await redisClient.connect();
  } catch (err) {
    logger.error('Failed to connect to Redis', err);
    // Continue running app even if Redis fails (we'll just not cache)
  }

  return redisClient;
};

const getRedisClient = () => redisClient;

// Cache middleware factory
const cacheMiddleware = (keyPrefix, ttlSeconds = 60) => {
  return async (req, res, next) => {
    if (!redisClient || !redisClient.isReady) {
      return next(); // Skip cache if Redis isn't ready
    }

    const key = `${keyPrefix}:${req.originalUrl}`;
    
    try {
      const cachedResponse = await redisClient.get(key);
      if (cachedResponse) {
        return res.json(JSON.parse(cachedResponse));
      }

      // Hack res.json to intercept responses
      const originalJson = res.json;
      res.json = function(body) {
        // Only cache successful GET responses
        if (res.statusCode >= 200 && res.statusCode < 300) {
          redisClient.setEx(key, ttlSeconds, JSON.stringify(body)).catch(err => {
            logger.error(`Error saving to cache for ${key}`, err);
          });
        }
        return originalJson.call(this, body);
      };
      
      next();
    } catch (err) {
      logger.error('Cache middleware error', err);
      next();
    }
  };
};

module.exports = {
  initRedis,
  getRedisClient,
  cacheMiddleware
};
