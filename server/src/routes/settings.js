import { Router } from 'express'
import Settings from '../models/Settings.js'
import { requireAdmin } from '../middleware/auth.js'

const r = Router()

r.get('/', async (_req, res, next) => {
  try {
    const doc = (await Settings.findOne().lean()) || new Settings().toObject()
    res.json(doc)
  } catch (e) {
    next(e)
  }
})

r.put('/', requireAdmin, async (req, res, next) => {
  try {
    const doc = (await Settings.findOne()) || new Settings()
    doc.set(req.body)
    await doc.save()
    res.json(doc)
  } catch (e) {
    next(e)
  }
})

export default r
