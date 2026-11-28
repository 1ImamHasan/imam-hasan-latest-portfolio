import { Router } from 'express'
import { z } from 'zod'
import Message from '../models/Message.js'
import { requireAdmin } from '../middleware/auth.js'
import { messageLimiter } from '../middleware/rateLimit.js'
import { notifyNewMessage } from '../utils/sendMail.js'

const r = Router()

const schema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(200),
  subject: z.string().trim().max(150).optional().default(''),
  body: z.string().trim().min(5).max(3000),
  website: z.string().optional(), // honeypot: real users never fill this
})

r.post('/', messageLimiter, async (req, res, next) => {
  try {
    const data = schema.parse(req.body)
    if (data.website) return res.status(201).json({ ok: true }) // pretend success to bots
    const { name, email, subject, body } = data
    await Message.create({ name, email, subject, body })
    // Not awaited: the visitor gets a fast reply, and an email problem never loses the saved message.
    notifyNewMessage({ name, email, subject, body }).catch((e) => console.error('Email notification failed:', e.message))
    res.status(201).json({ ok: true })
  } catch (e) {
    next(e)
  }
})

r.get('/', requireAdmin, async (_req, res, next) => {
  try {
    res.json(await Message.find().sort({ createdAt: -1 }).lean())
  } catch (e) {
    next(e)
  }
})

r.patch('/:id/read', requireAdmin, async (req, res, next) => {
  try {
    const doc = await Message.findByIdAndUpdate(req.params.id, { read: req.body?.read !== false }, { new: true })
    if (!doc) return res.status(404).json({ message: 'Not found' })
    res.json(doc)
  } catch (e) {
    next(e)
  }
})

r.delete('/:id', requireAdmin, async (req, res, next) => {
  try {
    await Message.findByIdAndDelete(req.params.id)
    res.json({ ok: true })
  } catch (e) {
    next(e)
  }
})

export default r
