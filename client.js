//here we create a redis client using ioredis
import Redis from "ioredis";

const redis = new Redis(); //by default it connects to localhost:6379

export default redis;   