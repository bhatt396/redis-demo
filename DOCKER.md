# Docker Deployment Guide

## Quick Start with Docker Compose

The easiest way to run the entire project with Redis:

```bash
docker-compose up
```

This will:
- Build the Node.js application image
- Start a Redis container
- Start the Express server
- Automatically connect them

The server will be available at `http://localhost:3000`

## Stopping the Services

```bash
docker-compose down
```

To also remove volumes (clears Redis data):
```bash
docker-compose down -v
```

## Building Manually

### Build the Docker image:

```bash
docker build -t redish-demo .
```

### Run the container with Docker:

```bash
docker run -p 3000:3000 \
  -e REDIS_HOST=host.docker.internal \
  -e REDIS_PORT=6379 \
  redish-demo
```

## Environment Variables in Docker

When using Docker Compose, environment variables are automatically configured. For manual Docker runs, use `-e` flag:

```bash
docker run -p 3000:3000 \
  -e PORT=3000 \
  -e REDIS_HOST=redis \
  -e REDIS_PORT=6379 \
  -e API_URL=https://jsonplaceholder.typicode.com \
  -e CACHE_TTL=60 \
  redish-demo
```

## Debugging in Docker

View logs:
```bash
docker-compose logs -f
```

Access the container:
```bash
docker-compose exec app sh
```

Check Redis:
```bash
docker-compose exec redis redis-cli
```

## Production Considerations

- Use specific Node.js version tags
- Implement multi-stage builds for smaller images
- Add security scanning
- Use secrets management for sensitive data
- Configure proper logging
- Set resource limits

## Files Included

- `Dockerfile`: Contains instructions to build the Node.js application image
- `docker-compose.yml`: Orchestrates the app and Redis services
- `.dockerignore`: Specifies files to exclude from the Docker build context
