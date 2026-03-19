## Description

Simple Booking API with Redis

## Project setup

### 1. Create .env file by .env.example file
### 2. Build all services and start app:
```bash
$ docker-compose up --build -d
```
## Scripts
```bash
# Start in dev mode
npm run dev

# Run stress/load tests via Autocannon
npm run test-stress

# Run tests with Vitest
npm test
```
## API

### `POST /reserve`

Reserve a seat for a user.

**Request body**

```json
{
  "user_id": "user1",
  "seat_id": "seat-1A"
}
```

Both fields are required.

**Example request:**

```bash
curl -X POST http://localhost:3000/reserve \
  -H "Content-Type: application/json" \
  -d '{ "user_id": "user1", "seat_id": "seat-1A" }'
```

```json
{
  "success": true,
  "user_id": "user1",
  "seat_id": "seat-1A"
}
```