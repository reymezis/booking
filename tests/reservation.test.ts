import { expect, test, describe } from 'vitest'
import { randomUUID } from 'node:crypto'
import request from 'supertest'
import { app } from '../src/server'

describe('Test race condition for booking', () => {
  const CONCURRENT_USERS = 50

  test('exactly one reservation succeeds', async () => {
    const userIds = Array.from({ length: CONCURRENT_USERS }, () => randomUUID())

    const results = await Promise.allSettled(
      userIds.map((userId) =>
        request(app)
          .post('/reserve')
          .send({ user_id: userId, seat_id: 'A1' })
      )
    )

    const responses = results
      .filter((r) => r.status === 'fulfilled')
      .map((r) => r.value)

    const successes = responses.filter((r) => r.status === 200)
    const conflicts = responses.filter((r) => r.status === 409)

    expect(successes.length).toBe(1)
    expect(conflicts.length).toBe(CONCURRENT_USERS - 1)
  })
})