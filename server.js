import dotenv from 'dotenv'
dotenv.config()

import express from 'express'
import cors from 'cors'
import authRoutes from './src/routes/auth.js'
import tutorsRoutes from './src/routes/tutors.js'
import bookingsRoutes from './src/routes/bookings.js'


const app = express()
app.use(cors())
app.use(express.json())

app.use('/auth', authRoutes)
app.use('/tutors', tutorsRoutes)
app.use('/bookings', bookingsRoutes)

console.log('Loaded JWT_SECRET:', process.env.JWT_SECRET)

app.listen(5000, () => console.log('Server running on port 5000'))

