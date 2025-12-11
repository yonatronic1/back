import { Router } from 'express'
import { pool } from '../models/db.js'
import jwt from 'jsonwebtoken'

const router = Router()

router.post('/', async (req, res) => {
  try {
    const authHeader = req.headers.authorization
    if (!authHeader) return res.status(401).json({ error: 'No token' })

    const token = authHeader.split(' ')[1]
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    const { tutor_id, date } = req.body
    const student_id = decoded.id   // ✅ from token

    const result = await pool.query(
      'INSERT INTO bookings (student_id, tutor_id, date) VALUES ($1, $2, $3) RETURNING *',
      [student_id, tutor_id, date]
    )

    res.json({ booking: result.rows[0] })
  } catch (err) {
    console.error('Booking error:', err.message)
    res.status(500).json({ error: 'Booking failed' })
  }
})

export default router
