import { ZodError } from 'zod'
import { isProd } from '../config/env.js'

export const notFound = (_req, res) => res.status(404).json({ message: 'Not found' })

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, _req, res, _next) {
  if (err instanceof ZodError) {
    return res.status(400).json({ message: 'Invalid input', errors: err.flatten().fieldErrors })
  }
  if (err.name === 'ValidationError') {
    return res.status(400).json({ message: Object.values(err.errors).map((e) => e.message).join(', ') })
  }
  if (err.name === 'CastError') return res.status(400).json({ message: 'Invalid id' })
  if (err.code === 11000) return res.status(409).json({ message: 'Duplicate value' })
  if (err.name === 'MulterError') return res.status(400).json({ message: err.message })
  if (err.status) return res.status(err.status).json({ message: err.message })
  console.error(err)
  res.status(500).json({ message: 'Server error', ...(isProd ? {} : { detail: err.message }) })
}
