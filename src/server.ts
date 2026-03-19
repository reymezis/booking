import express from 'express';
import * as http from 'http';
import { Redis } from 'ioredis';

const redis = new Redis({
  host: process.env.REDIS_HOST ?? "localhost",
  port: parseInt(process.env.REDIS_PORT ?? "6379", 10),
});

const app = express();

const server = http.createServer(app);

server.listen(3000, () => {
  console.log('Server running on port 3000');
});

