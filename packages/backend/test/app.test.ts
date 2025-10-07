import { describe, expect, it } from 'vitest'
import request from 'supertest'
import { app } from '../app.ts'

describe('API', () => {
    it('should return health status', async () => {
        const res = await request(app).get('/api/health')
        expect(res.statusCode).toEqual(200)
        expect(res.body).toEqual({ status: 'ok', uptime: expect.any(Number) })
    })
})
