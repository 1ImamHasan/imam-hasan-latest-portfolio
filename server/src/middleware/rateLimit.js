import rateLimit from 'express-rate-limit'

const make = (windowMs, limit, message) =>
  rateLimit({ windowMs, limit, standardHeaders: true, legacyHeaders: false, message: { message } })

export const loginLimiter = make(15 * 60 * 1000, 5, 'Too many login attempts. Try again in 15 minutes.')
export const messageLimiter = make(60 * 60 * 1000, 5, 'Too many messages. Please try again later.')
export const apiLimiter = make(60 * 1000, 120, 'Too many requests. Slow down.')
