import express from 'express';
import * as http from 'http';
import { Redis } from 'ioredis';

export interface IReserveResponse {
  success: boolean;
  user_id: string | number;
  seat_id: string | number;
}

const redis = new Redis({
  host: process.env.REDIS_HOST ?? "localhost",
  port: parseInt(process.env.REDIS_PORT ?? "6379", 10),
});

export const app = express();
app.use(express.json({ limit: "10kb" }));

app.post('/reserve', async (req, res) => {
  const { user_id, seat_id } = req.body;

  if (!user_id || !seat_id) {
    return res.status(400).send({ error: 'user_id and seat_id are required' });
  }

  try {
    const redisKey = `seat_reserve:${seat_id}`;

    const result = await redis.set(redisKey, String(user_id), 'NX');

    if (result === 'OK') {
      return res.status(200).send({
        success: true,
        seat_id,
        user_id
      } as IReserveResponse);
    } else {
      return res.status(409).send({
        success: false,
        seat_id,
        user_id
      } as IReserveResponse);
    }
  } catch (err) {
    console.error('err', err)
    return res.status(500).json({ message: 'Internal error' });
  }
});

const server = http.createServer(app);

server.listen(3000, () => {
  console.log('Server running on port 3000');
});

const gracefulShutdown = () => {
  server.close(async () => {
    try {
      await redis.quit();
      console.log('Shutdown complete');
      process.exit(0);
    } catch (e) {
      console.error('Error during DB shutdown', e);
      process.exit(1);
    }
  });
  setTimeout(() => process.exit(1), 100000).unref();
};

process.on("SIGTERM", () => gracefulShutdown());
process.on("SIGINT", () => gracefulShutdown());
