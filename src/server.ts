import express from 'express';
import * as http from 'http';

const app = express();

const server = http.createServer(app);

server.listen(3000, () => {
  console.log('Server running on port 3000');
});

