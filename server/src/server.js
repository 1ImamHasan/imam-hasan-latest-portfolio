import app from './app.js'
import { env } from './config/env.js'
import { connectDB } from './config/db.js'

try {
  await connectDB()
  app.listen(env.PORT, () => console.log(`API running on http://localhost:${env.PORT}`))
} catch (err) {
  console.error('Failed to start:', err.message)
  process.exit(1)
}
