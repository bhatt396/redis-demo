# Redis Demo - Caching with Express

A simple demonstration of how to use Redis for caching API responses with Express.js to reduce latency and improve performance.

## Features

- **Express Server**: Simple HTTP server that fetches data from an external API
- **Redis Caching**: Caches API responses with configurable TTL (Time To Live)
- **Performance**: Dramatically reduces latency by serving cached results
- **Environment Configuration**: Uses `.env` file for secure configuration management

## Prerequisites

- Node.js (v14 or higher)
- Redis server running locally (default: `localhost:6379`)
- npm

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd redish-demo
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory with your configuration:
```bash
PORT=3000
REDIS_HOST=localhost
REDIS_PORT=6379
API_URL=https://jsonplaceholder.typicode.com
CACHE_TTL=60
```

## Configuration

The project uses environment variables for configuration. Create a `.env` file based on the template above:

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 3000 |
| `REDIS_HOST` | Redis server hostname | localhost |
| `REDIS_PORT` | Redis server port | 6379 |
| `API_URL` | External API base URL | https://jsonplaceholder.typicode.com |
| `CACHE_TTL` | Cache expiration time in seconds | 60 |

## Project Structure

```
.
├── server.js          # Express server with all endpoints
├── client.js          # Redis client configuration
├── utils.js           # Cache utility functions
├── logger.js          # Logger and error handlers
├── test.sh            # API testing script
├── package.json       # Project dependencies
├── .env              # Environment variables (not tracked by Git)
├── .gitignore        # Git ignore rules
├── Dockerfile        # Docker configuration
├── docker-compose.yml # Docker Compose orchestration
└── README.md         # This file
```

## How It Works

1. **First Request**: When you make a request to the server, it checks Redis for cached data
2. **Cache Miss**: If data isn't in cache, it fetches from the external API
3. **Cache Hit**: Future requests within the TTL period are served directly from Redis
4. **TTL Expiration**: Cache automatically expires after the configured TTL, forcing a fresh API call

### Latency Comparison

- **Without Caching**: ~30-40ms per request (API call overhead)
- **With Caching**: ~1-5ms per request (served from Redis)

## Usage

1. Make sure Redis is running:
```bash
redis-server
```

2. Start the server:
```bash
node server.js
```

3. Access the API at `http://localhost:3000/`

## API Endpoints

### Fetch Todos (with Caching)
```bash
GET /api/todos
```
Returns todos from cache if available, otherwise fetches from API.

**Response:**
```json
{
  "status": "success",
  "source": "cache|api",
  "data": [...],
  "stats": {
    "hits": 5,
    "misses": 1,
    "requests": 6
  }
}
```

### Cache Statistics
```bash
GET /api/stats
```
View overall cache performance metrics.

**Response:**
```json
{
  "status": "success",
  "statistics": {
    "totalRequests": 10,
    "cacheHits": 8,
    "cacheMisses": 2,
    "hitRate": "80.00%"
  }
}
```

### List Cache Keys
```bash
GET /api/cache/keys
```
Get all keys currently stored in Redis.

**Response:**
```json
{
  "status": "success",
  "keys": ["todos", "users"],
  "count": 2
}
```

### Get Specific Cache Value
```bash
GET /api/cache/:key
```
Retrieve a specific value from the cache.

**Response:**
```json
{
  "status": "success",
  "key": "todos",
  "value": [...]
}
```

### Delete Specific Cache Key
```bash
DELETE /api/cache/:key
```
Remove a specific key from the cache.

**Example:**
```bash
curl -X DELETE http://localhost:3000/api/cache/todos
```

### Clear All Cache
```bash
DELETE /api/cache
```
Flush all data from the Redis cache and reset statistics.

**Example:**
```bash
curl -X DELETE http://localhost:3000/api/cache
```

### Health Check
```bash
GET /api/health
```
Check server and Redis connection status.

**Response:**
```json
{
  "status": "success",
  "message": "Server is healthy",
  "redis": "connected",
  "uptime": 125.34
}
```

## Testing the API

Run the included test script to test all endpoints:

```bash
bash test.sh
```

Or use curl commands individually:

```bash
# Get todos from cache
curl http://localhost:3000/api/todos | jq

# View cache statistics
curl http://localhost:3000/api/stats | jq

# List all cache keys
curl http://localhost:3000/api/cache/keys | jq

# Clear all cache
curl -X DELETE http://localhost:3000/api/cache | jq
```



## Environment Variables

The `.env` file contains sensitive configuration and should **never** be committed to Git. It's included in `.gitignore` for security.

## Dependencies

- **express**: Web framework for Node.js
- **axios**: HTTP client for making API requests
- **ioredis**: Redis client library
- **dotenv**: Load environment variables from `.env` file

## Future Improvements

- Add error handling and retry logic
- Implement cache invalidation strategies
- Add logging and monitoring
- Support for multiple cache keys
- Add API rate limiting
- Database integration
- User authentication
- Cache warming strategies
- Real-time cache monitoring dashboard

## License

ISC
