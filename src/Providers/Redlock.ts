// src/infra/redlock.provider.ts
import Redis from 'ioredis';
import Redlock from 'redlock';

const redisClient = new Redis({ host: 'localhost', port: 6379 });

export const redlock = new Redlock([redisClient], {
  driftFactor: 0.01, //TTL Possible error
  retryCount: 3,
  retryDelay: 200, //ms
});

export default redisClient;