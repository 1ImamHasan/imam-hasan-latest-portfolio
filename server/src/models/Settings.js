import mongoose from 'mongoose'
const schema = new mongoose.Schema(
  {
    name: { type: String, default: 'Imam Hasan' },
    tagline: { type: String, default: 'I build fast, good-looking websites and make sure people find them.' },
    bio: { type: String, default: '' },
    photo: { type: String, default: '' },
    email: { type: String, default: '' },
    whatsapp: { type: String, default: '' },
    calendlyUrl: { type: String, default: '' },
    cvUrl: { type: String, default: '' },
    skills: { type: [String], default: [] },
    social: {
      linkedin: { type: String, default: '' },
      github: { type: String, default: '' },
      fiverr: { type: String, default: '' },
      upwork: { type: String, default: '' },
    },
  },
  { timestamps: true }
)
export default mongoose.model('Settings', schema)
