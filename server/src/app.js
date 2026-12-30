import express from 'express'
import cors from 'cors'
import healthRoutes from './routes/healthRoutes.js'
import authRoutes from './routes/authRoutes.js'
import employeeRoutes from './routes/employeeRoutes.js'
import leaveRoutes from './routes/leaveRoutes.js'
import adminRoutes from './routes/adminRoutes.js'
import { notFound, errorHandler } from './middleware/errorMiddleware.js'

const app = express()

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }))
app.use(express.json())

app.use((req, res, next) => {
  req.body = req.body || {}
  next()
})

app.use('/api/health', healthRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/employee', employeeRoutes)
app.use('/api/leaves', leaveRoutes)
app.use('/api/admin', adminRoutes)

app.use(notFound)
app.use(errorHandler)

export default app
