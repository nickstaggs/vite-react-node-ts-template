import 'dotenv/config'
import express from 'express'
import helmet from 'helmet'
import cors from 'cors'
import compression from 'compression'
import rateLimit from 'express-rate-limit'
import winston from 'winston'

const app = express()
app.use(express.json({ limit: process.env.REQUEST_LIMIT || '1mb' }))
app.use(express.urlencoded({ extended: true }))

app.use(compression())
app.use(
    cors({
        origin: process.env.CORS_ORIGIN?.split(',') || [
            'http://localhost:5173',
            'http://localhost:8081',
        ],
        credentials: true,
    })
)
app.use(helmet())

const logger = winston.createLogger({
    level: 'info',
    format: winston.format.json(),
    transports: [new winston.transports.Console()],
})

const limiter = rateLimit({
    windowMs: 1 * 60 * 1000,
    max: 100,
})

app.use(limiter)

app.get('/api/health', (_, res) => {
    res.status(200).json({ status: 'ok', uptime: process.uptime() })
})

if (process.env.NODE_ENV === 'production') {
    app.listen(process.env.PORT || 8081, () => {
        logger.info(
            `API listening on http://localhost:${process.env.PORT || 8081}`
        )
    })
}

export { app }
