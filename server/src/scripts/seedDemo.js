// Inserts PLACEHOLDER services and settings so the site is not empty.
// Prices and texts are examples. Edit them in /admin before launch. No fake projects or reviews are created.
import mongoose from 'mongoose'
import { connectDB } from '../config/db.js'
import Service from '../models/Service.js'
import Settings from '../models/Settings.js'

await connectDB()
if (!(await Service.countDocuments())) {
  await Service.insertMany([
    {
      title: 'Web Development', kind: 'main', order: 1,
      description: 'Fast, responsive websites and web apps built with React and Node.js.',
      plans: [
        { name: 'Basic', price: 0, deliveryDays: 5, revisions: 1, features: ['1 page', 'Responsive layout', 'Contact form'] },
        { name: 'Standard', price: 0, deliveryDays: 10, revisions: 2, features: ['Up to 5 pages', 'Basic SEO', 'Contact form'] },
        { name: 'Premium', price: 0, deliveryDays: 21, revisions: 3, features: ['Custom web app', 'Admin panel', 'Database'] },
      ],
    },
    { title: 'Graphic Design', kind: 'addon', order: 2, description: 'Logos, social media graphics and brand basics to match your site.', plans: [] },
    { title: 'Digital Marketing', kind: 'addon', order: 3, description: 'SEO basics and ad setup to help people find your site.', plans: [] },
  ])
  console.log('Placeholder services added (prices are 0, edit them in /admin).')
}
if (!(await Settings.countDocuments())) {
  await Settings.create({ name: 'Imam Hasan', skills: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS'] })
  console.log('Default settings added.')
}
await mongoose.disconnect()
