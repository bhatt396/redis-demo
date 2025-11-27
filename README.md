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
├── server.js          # Express server with caching logic
├── client.js          # Redis client configuration
├── package.json       # Project dependencies
├── .env              # Environment variables (not tracked by Git)
├── .gitignore        # Git ignore rules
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

3. Access the API:
```bash
curl http://localhost:3000/
```

4. The first request fetches from the API, subsequent requests are served from cache for 60 seconds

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

## License

ISC
