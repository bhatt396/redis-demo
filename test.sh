#!/bin/bash

# Redis Demo - Test Script

BASE_URL="http://localhost:3000"

echo "=== Testing Redis Caching Demo API ==="
echo ""

# Test 1: Health Check
echo "1. Testing Health Check..."
curl -s "${BASE_URL}/api/health" | jq .
echo ""

# Test 2: Get todos (first call - from API)
echo "2. Getting todos (first call - should be from API)..."
curl -s "${BASE_URL}/api/todos" | jq '.stats'
echo ""

# Test 3: Get todos (second call - from cache)
echo "3. Getting todos (second call - should be from cache)..."
curl -s "${BASE_URL}/api/todos" | jq '.stats'
echo ""

# Test 4: View cache statistics
echo "4. Viewing cache statistics..."
curl -s "${BASE_URL}/api/stats" | jq .
echo ""

# Test 5: List all cache keys
echo "5. Listing all cache keys..."
curl -s "${BASE_URL}/api/cache/keys" | jq .
echo ""

# Test 6: Get specific cache value
echo "6. Getting specific cache value..."
curl -s "${BASE_URL}/api/cache/todos" | jq '.data | length'
echo ""

# Test 7: Clear specific cache key
echo "7. Clearing specific cache key..."
curl -s -X DELETE "${BASE_URL}/api/cache/todos" | jq .
echo ""

# Test 8: Clear all cache
echo "8. Clearing all cache..."
curl -s -X DELETE "${BASE_URL}/api/cache" | jq .
echo ""

echo "=== Tests Complete ==="
