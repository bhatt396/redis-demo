import express from "express";
import axios from "axios";
import redis from "./client.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware for JSON parsing
app.use(express.json());

// Cache statistics
let cacheStats = {
  hits: 0,
  misses: 0,
  requests: 0
};

// Utility function to log requests
const logRequest = (method, endpoint, status, message) => {
  console.log(`[${new Date().toISOString()}] ${method} ${endpoint} - ${status} - ${message}`);
};

// GET todos from cache or API
app.get("/api/todos", async (req, res) => {
  try {
    cacheStats.requests++;
    
    const cacheResults = await redis.get("todos");

    if (cacheResults) {
      cacheStats.hits++;
      logRequest("GET", "/api/todos", 200, "Served from cache");
      return res.json({
        status: "success",
        source: "cache",
        data: JSON.parse(cacheResults),
        stats: cacheStats
      });
    }

    cacheStats.misses++;
    logRequest("GET", "/api/todos", 200, "Fetching from API");
    
    const response = await axios.get(`${process.env.API_URL}/todos`);
    await redis.set("todos", JSON.stringify(response.data));
    await redis.expire("todos", parseInt(process.env.CACHE_TTL) || 60);

    res.json({
      status: "success",
      source: "api",
      data: response.data,
      stats: cacheStats
    });
  } catch (error) {
    logRequest("GET", "/api/todos", 500, error.message);
    res.status(500).json({
      status: "error",
      message: "Failed to fetch todos",
      error: error.message
    });
  }
});

// GET cache statistics
app.get("/api/stats", (req, res) => {
  const hitRate = cacheStats.requests > 0 
    ? ((cacheStats.hits / cacheStats.requests) * 100).toFixed(2)
    : 0;
  
  logRequest("GET", "/api/stats", 200, "Stats retrieved");
  res.json({
    status: "success",
    statistics: {
      totalRequests: cacheStats.requests,
      cacheHits: cacheStats.hits,
      cacheMisses: cacheStats.misses,
      hitRate: `${hitRate}%`
    }
  });
});

// GET all cache keys
app.get("/api/cache/keys", async (req, res) => {
  try {
    const keys = await redis.keys("*");
    logRequest("GET", "/api/cache/keys", 200, "Cache keys retrieved");
    res.json({
      status: "success",
      keys: keys,
      count: keys.length
    });
  } catch (error) {
    logRequest("GET", "/api/cache/keys", 500, error.message);
    res.status(500).json({
      status: "error",
      message: "Failed to retrieve cache keys",
      error: error.message
    });
  }
});

// GET specific cache value
app.get("/api/cache/:key", async (req, res) => {
  try {
    const { key } = req.params;
    const value = await redis.get(key);
    
    if (!value) {
      logRequest("GET", `/api/cache/${key}`, 404, "Key not found");
      return res.status(404).json({
        status: "error",
        message: `Cache key '${key}' not found`
      });
    }

    logRequest("GET", `/api/cache/${key}`, 200, "Cache value retrieved");
    res.json({
      status: "success",
      key: key,
      value: JSON.parse(value)
    });
  } catch (error) {
    logRequest("GET", `/api/cache/${req.params.key}`, 500, error.message);
    res.status(500).json({
      status: "error",
      message: "Failed to retrieve cache value",
      error: error.message
    });
  }
});

// DELETE (clear) specific cache key
app.delete("/api/cache/:key", async (req, res) => {
  try {
    const { key } = req.params;
    const deleted = await redis.del(key);

    if (deleted === 0) {
      logRequest("DELETE", `/api/cache/${key}`, 404, "Key not found");
      return res.status(404).json({
        status: "error",
        message: `Cache key '${key}' not found`
      });
    }

    logRequest("DELETE", `/api/cache/${key}`, 200, "Cache key deleted");
    res.json({
      status: "success",
      message: `Cache key '${key}' deleted successfully`
    });
  } catch (error) {
    logRequest("DELETE", `/api/cache/${req.params.key}`, 500, error.message);
    res.status(500).json({
      status: "error",
      message: "Failed to delete cache key",
      error: error.message
    });
  }
});

// DELETE all cache (flush)
app.delete("/api/cache", async (req, res) => {
  try {
    await redis.flushdb();
    cacheStats = { hits: 0, misses: 0, requests: 0 };
    
    logRequest("DELETE", "/api/cache", 200, "All cache cleared");
    res.json({
      status: "success",
      message: "All cache cleared successfully"
    });
  } catch (error) {
    logRequest("DELETE", "/api/cache", 500, error.message);
    res.status(500).json({
      status: "error",
      message: "Failed to clear cache",
      error: error.message
    });
  }
});

// Health check endpoint
app.get("/api/health", async (req, res) => {
  try {
    const redisHealth = await redis.ping();
    logRequest("GET", "/api/health", 200, "Health check passed");
    res.json({
      status: "success",
      message: "Server is healthy",
      redis: redisHealth === "PONG" ? "connected" : "disconnected",
      uptime: process.uptime()
    });
  } catch (error) {
    logRequest("GET", "/api/health", 500, "Health check failed");
    res.status(500).json({
      status: "error",
      message: "Health check failed",
      error: error.message
    });
  }
});

// Root endpoint
app.get("/", (req, res) => {
  res.json({
    status: "success",
    message: "Redis Caching Demo API",
    endpoints: {
      "GET /api/todos": "Fetch todos with caching",
      "GET /api/stats": "View cache statistics",
      "GET /api/cache/keys": "List all cache keys",
      "GET /api/cache/:key": "Get specific cache value",
      "DELETE /api/cache/:key": "Delete specific cache key",
      "DELETE /api/cache": "Clear all cache",
      "GET /api/health": "Health check"
    }
  });
});



// Listen on port
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`API Documentation: http://localhost:${PORT}/`);
});
