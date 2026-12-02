import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import { Section } from '../components/ui'

export default function NotFound() {
  return (
    <Section>
      <Seo title="Page not found" noindex />
      <h1 className="text-5xl font-bold">404</h1>
      <p className="mt-3 text-mute">This page does not exist or was moved.</p>
      <Link to="/" className="btn mt-6">Back to home</Link>
    </Section>
  )
}
