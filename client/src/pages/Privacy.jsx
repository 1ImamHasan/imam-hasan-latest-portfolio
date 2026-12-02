import Seo from '../components/Seo'
import { Section } from '../components/ui'

// TEMPLATE: review and adapt before launch (and especially when analytics is added).
export default function Privacy() {
  return (
    <Section title="Privacy">
      <Seo title="Privacy" description="How this site handles contact form messages and privacy." />
      <div className="max-w-2xl space-y-4 leading-relaxed">
        <p>This site collects only what you send through the contact form: your name, email address and message. I use it to reply to you and do not sell or share it.</p>
        <p>Messages are stored in a database and deleted when no longer needed. To ask for your message to be deleted, contact me through the form.</p>
        <p>This site does not currently use analytics or advertising cookies. If that changes, this page will be updated and consent will be requested first.</p>
      </div>
    </Section>
  )
}
