import jwt from 'jsonwebtoken'
import { env } from '../config/env.js'

function readToken(req) {
  const token = req.cookies?.token
  if (!token) return null
  try {
    return jwt.verify(token, env.JWT_SECRET)
  } catch {
    return null
  }
}

// Sets req.admin when a valid cookie exists, never blocks.
export function optionalAuth(req, _res, next) {
  const payload = readToken(req)
  if (payload) req.admin = { id: payload.id, email: payload.email }
  next()
}

export function requireAdmin(req, res, next) {
  const payload = readToken(req)
  if (!payload) return res.status(401).json({ message: 'Not authenticated' })
  req.admin = { id: payload.id, email: payload.email }
  next()
}
