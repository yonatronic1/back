import { Router } from 'express'
import { pool } from '../db.js'

const router = Router()

router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM tutors')
    res.json({ tutors: result.rows })
  } catch (err) {
    console.error('Tutors route error:', err.message)
    res.status(500).json({ error: 'Failed to fetch tutors' })
  }
})

export default router
