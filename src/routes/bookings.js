// src/routes/bookings.js
import { Router } from 'express'
import { pool } from '../db.js'
import jwt from 'jsonwebtoken'

const router = Router()
const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey123'

// Middleware to verify token and extract student_id
function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization
  if (!authHeader) return res.status(401).json({ error: 'No token provided' })

  const token = authHeader.split(' ')[1]
  try {
    const decoded = jwt.verify(token, JWT_SECRET)
    req.student_id = decoded.id
    next()
  } catch (err) {
    console.error('JWT error:', err.message)
    return res.status(401).json({ error: 'Invalid token' })
  }
}

// Create a booking
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { tutor_id, date } = req.body
    const student_id = req.student_id

    console.log('Booking attempt:', { student_id, tutor_id, date })

    if (!student_id || !tutor_id || !date) {
      return res.status(400).json({ error: 'Missing student_id, tutor_id or date' })
    }

    const result = await pool.query(
      'INSERT INTO bookings (student_id, tutor_id, booking_date) VALUES ($1, $2, $3) RETURNING *',
      [student_id, tutor_id, date]
    )

    res.json({ booking: result.rows[0] })
  } catch (err) {
    console.error('Booking error:', err.message)
    res.status(500).json({ error: 'Booking failed' })
  }
})

// List all bookings for the logged-in student
router.get('/', authMiddleware, async (req, res) => {
  try {
    const student_id = req.student_id
    const result = await pool.query(
      `SELECT b.id, b.booking_date, t.name AS tutor_name, t.bio
       FROM bookings b
       JOIN tutors t ON b.tutor_id = t.id
       WHERE b.student_id = $1
       ORDER BY b.booking_date ASC`,
      [student_id]
    )
    res.json({ bookings: result.rows })
  } catch (err) {
    console.error('List bookings error:', err.message)
    res.status(500).json({ error: 'Failed to fetch bookings' })
  }
})

export default router
