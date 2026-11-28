// Creates (or updates) the single admin account from ADMIN_EMAIL / ADMIN_PASSWORD in .env
import bcrypt from 'bcryptjs'
import mongoose from 'mongoose'
import { env } from '../config/env.js'
import { connectDB } from '../config/db.js'
import Admin from '../models/Admin.js'

const { ADMIN_EMAIL: email, ADMIN_PASSWORD: password } = env
if (!email || !password || password.length < 10) {
  console.error('Set ADMIN_EMAIL and ADMIN_PASSWORD (min 10 chars) in .env first.')
  process.exit(1)
}
await connectDB()
const passwordHash = await bcrypt.hash(password, 12)
await Admin.findOneAndUpdate({ email: email.toLowerCase() }, { passwordHash }, { upsert: true })
console.log(`Admin ready: ${email}`)
await mongoose.disconnect()
