import { CreditCard, ScanLine, UserRoundCheck } from 'lucide-react'

const steps = [
  { icon: CreditCard, number: '01', title: 'Create your card', text: 'Add your name, role, contact details, and social profiles.' },
  { icon: ScanLine, number: '02', title: 'Share your QR', text: 'Open your card and let someone scan your unique QR code.' },
  { icon: UserRoundCheck, number: '03', title: 'Save the connection', text: 'Their details are stored securely and ready whenever you need them.' },
]

export default function HowItWorks() {
  return (
    <section className="section how-section" id="how-it-works">
      <div className="container">
        <div className="section-heading centered">
          <span className="section-kicker">How it works</span>
          <h2>From hello to saved in three simple steps</h2>
          <p>No complicated setup. No paper. Just a smarter way to connect.</p>
        </div>
        <div className="steps-grid">
          <svg className="steps-bridge" viewBox="0 0 1000 280" aria-hidden="true">
            <path d="M 166 140 C 300 65, 380 65, 500 140 C 620 215, 700 215, 834 140" />
            <circle cx="166" cy="140" r="7" />
            <circle cx="500" cy="140" r="7" />
            <circle cx="834" cy="140" r="7" />
          </svg>
          {steps.map(({ icon: Icon, number, title, text }) => (
            <article className="step-card" key={title}>
              <span className="step-number">{number}</span>
              <div className="step-icon"><Icon /></div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
