import { Router } from 'express'
import mongoose from 'mongoose'
import { optionalAuth, requireAdmin } from '../middleware/auth.js'

// Generic CRUD router.
// - Public GET returns only documents matching `publicFilter`.
// - Admin (valid cookie) can pass ?all=1 to see everything.
// - Writes (POST/PUT/DELETE) are admin only. Unknown fields are dropped by the mongoose schema.
export function crud(Model, { publicFilter = {}, sort = { order: 1, createdAt: -1 }, filters = [] } = {}) {
  const r = Router()

  r.get('/', optionalAuth, async (req, res, next) => {
    try {
      const q = {}
      for (const f of filters) {
        if (typeof req.query[f] === 'string') q[f] = f === 'featured' ? req.query[f] === 'true' : req.query[f]
      }
      const admin = req.admin && req.query.all === '1'
      res.json(await Model.find(admin ? q : { ...q, ...publicFilter }).sort(sort).lean())
    } catch (e) {
      next(e)
    }
  })

  r.get('/:idOrSlug', optionalAuth, async (req, res, next) => {
    try {
      const { idOrSlug } = req.params
      const key = mongoose.isValidObjectId(idOrSlug) ? { _id: idOrSlug } : { slug: idOrSlug }
      const admin = req.admin && req.query.all === '1'
      const doc = await Model.findOne(admin ? key : { ...key, ...publicFilter }).lean()
      if (!doc) return res.status(404).json({ message: 'Not found' })
      res.json(doc)
    } catch (e) {
      next(e)
    }
  })

  r.post('/', requireAdmin, async (req, res, next) => {
    try {
      res.status(201).json(await Model.create(req.body))
    } catch (e) {
      next(e)
    }
  })

  r.put('/:id', requireAdmin, async (req, res, next) => {
    try {
      const doc = await Model.findById(req.params.id)
      if (!doc) return res.status(404).json({ message: 'Not found' })
      doc.set(req.body)
      await doc.save()
      res.json(doc)
    } catch (e) {
      next(e)
    }
  })

  r.delete('/:id', requireAdmin, async (req, res, next) => {
    try {
      const doc = await Model.findByIdAndDelete(req.params.id)
      if (!doc) return res.status(404).json({ message: 'Not found' })
      res.json({ ok: true })
    } catch (e) {
      next(e)
    }
  })

  return r
}
