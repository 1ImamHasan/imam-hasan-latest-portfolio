// Adds clearly-marked SAMPLE content so you can preview the layout locally.
//   npm run seed:sample            -> add samples
//   npm run seed:sample -- --remove -> delete every sample ([DEMO]) item
// Everything starts with "[DEMO]" so it can never be mistaken for real content.
// DO NOT launch with these. They are not real clients, reviews or projects.
import mongoose from 'mongoose'
import { connectDB } from '../config/db.js'
import Project from '../models/Project.js'
import Review from '../models/Review.js'

const TAG = '[DEMO]'
await connectDB()

if (process.argv.includes('--remove')) {
  const p = await Project.deleteMany({ title: new RegExp(`^\\${TAG}`) })
  const r = await Review.deleteMany({ name: new RegExp(`^\\${TAG}`) })
  console.log(`Removed ${p.deletedCount} sample projects and ${r.deletedCount} sample reviews.`)
} else {
  const projects = [
    { title: `${TAG} Sample Web App`, category: 'web', featured: true, published: true, order: 90,
      summary: 'Placeholder project used to preview the layout. Replace with a real project.',
      description: 'Overview\nThis is sample text.\n\nThe problem\nDescribe the client problem here.\n\nWhat I built\nList the key features here.\n\nResult\nAdd a real, measurable result here.',
      tags: ['React', 'Node.js', 'MongoDB'] },
    { title: `${TAG} Sample Landing Page`, category: 'web', featured: true, published: true, order: 91,
      summary: 'A second placeholder to check the grid and filters.',
      description: 'Sample description for layout testing only.', tags: ['Tailwind CSS'] },
    { title: `${TAG} Sample Brand Kit`, category: 'design', featured: false, published: true, order: 92,
      summary: 'Placeholder design project to test the Design filter.',
      description: 'Sample description for layout testing only.', tags: ['Branding'] },
  ]
  const reviews = [
    { name: `${TAG} Sample Client`, role: 'Founder', company: 'Example Co.', rating: 5, source: 'direct', visible: true, order: 90,
      text: 'This is a SAMPLE review to preview the layout. It is not from a real client.' },
    { name: `${TAG} Another Client`, role: 'Manager', rating: 4, source: 'direct', visible: true, order: 91,
      text: 'Second SAMPLE review to check the two-column layout. Not a real review.' },
  ]
  for (const p of projects) if (!(await Project.exists({ title: p.title }))) await Project.create(p)
  for (const r of reviews) if (!(await Review.exists({ name: r.name }))) await Review.create(r)
  console.log('Sample content added. Remove it before launch: npm run seed:sample -- --remove')
}
await mongoose.disconnect()
