import redis from "./client.js";

// Generic cache wrapper function
export const cacheMiddleware = (key, ttl = 60) => {
  return async (req, res, next) => {
    try {
      const cachedData = await redis.get(key);
      
      if (cachedData) {
        res.locals.cached = true;
        res.locals.data = JSON.parse(cachedData);
        return next();
      }
      
      res.locals.cached = false;
      next();
    } catch (error) {
      console.error("Cache middleware error:", error);
      next();
    }
  };
};

// Set cache with TTL
export const setCache = async (key, value, ttl = 60) => {
  try {
    await redis.set(key, JSON.stringify(value));
    await redis.expire(key, ttl);
    return true;
  } catch (error) {
    console.error("Cache set error:", error);
    return false;
  }
};

// Get cache
export const getCache = async (key) => {
  try {
    const data = await redis.get(key);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error("Cache get error:", error);
    return null;
  }
};

// Delete cache
export const deleteCache = async (key) => {
  try {
    return await redis.del(key) > 0;
  } catch (error) {
    console.error("Cache delete error:", error);
    return false;
  }
};

// Clear all cache
export const clearAllCache = async () => {
  try {
    await redis.flushdb();
    return true;
  } catch (error) {
    console.error("Clear cache error:", error);
    return false;
  }
};

// Get cache info
export const getCacheInfo = async () => {
  try {
    const keys = await redis.keys("*");
    return {
      totalKeys: keys.length,
      keys: keys
    };
  } catch (error) {
    console.error("Cache info error:", error);
    return { totalKeys: 0, keys: [] };
  }
};
