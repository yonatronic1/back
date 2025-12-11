import express from 'express'
import cors from 'cors'
import authRoutes from './routes/auth.js'
import tutorRoutes from './routes/tutors.js'
import bookingRoutes from './routes/bookings.js'

const app = express()
app.use(cors())
app.use(express.json())

app.use('/auth', authRoutes)
app.use('/tutors', tutorRoutes)
app.use('/bookings', bookingRoutes)

export default app