import mongoose from 'mongoose'
import { slugify } from '../utils/slugify.js'

const schema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    slug: { type: String, unique: true, index: true },
    category: { type: String, enum: ['web', 'design', 'marketing'], default: 'web' },
    summary: { type: String, trim: true, maxlength: 300, default: '' },
    description: { type: String, default: '' },
    coverImage: { type: String, default: '' },
    images: { type: [String], default: [] },
    tags: { type: [String], default: [] },
    liveUrl: { type: String, default: '' },
    githubUrl: { type: String, default: '' },
    featured: { type: Boolean, default: false },
    published: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
)

// Slug is generated once from the title and kept stable afterwards (URLs don't break on rename).
schema.pre('validate', async function (next) {
  if (this.slug) return next()
  const base = slugify(this.title)
  let slug = base
  let n = 1
  while (await this.constructor.exists({ slug, _id: { $ne: this._id } })) slug = `${base}-${++n}`
  this.slug = slug
  next()
})

export default mongoose.model('Project', schema)
