import mongoose from 'mongoose'
const schema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    role: { type: String, default: '' },
    company: { type: String, default: '' },
    text: { type: String, required: true },
    rating: { type: Number, min: 1, max: 5, default: 5 },
    source: { type: String, enum: ['fiverr', 'upwork', 'linkedin', 'direct'], default: 'direct' },
    sourceUrl: { type: String, default: '' },
    avatar: { type: String, default: '' },
    visible: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
)
export default mongoose.model('Review', schema)
