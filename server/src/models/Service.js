import mongoose from 'mongoose'
const plan = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, default: 0 },
    deliveryDays: { type: Number, default: 7 },
    revisions: { type: Number, default: 1 },
    features: { type: [String], default: [] },
  },
  { _id: false }
)
const schema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    kind: { type: String, enum: ['main', 'addon'], default: 'main' },
    plans: { type: [plan], default: [] },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
)
export default mongoose.model('Service', schema)
