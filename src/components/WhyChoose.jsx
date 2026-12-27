import { Check, Sparkles } from 'lucide-react'

const reasons = [
  'No need for physical visiting cards',
  'Simple QR-based exchange',
  'Easy contact management',
  'Offline access to received contacts',
  'A modern digital professional identity',
]

export default function WhyChoose() {
  return (
    <section className="section why-section">
      <div className="container why-grid">
        <div className="why-visual">
          <div className="visual-card main-card">
            <span className="visual-logo">V</span>
            <span className="visual-name">ViziSwap</span>
            <span className="visual-copy">Your identity, always ready.</span>
          </div>
          <div className="visual-card mini-card-one"><QrCodeIcon /></div>
          <div className="visual-card mini-card-two"><span>24</span><small>Connections</small></div>
          <div className="why-spark spark-one"><Sparkles /></div>
          <div className="why-spark spark-two"><Sparkles /></div>
        </div>
        <div className="why-copy">
          <span className="section-kicker">Why choose ViziSwap?</span>
          <h2>More than a card.<br />A better way to connect.</h2>
          <p>Make every introduction count with a professional identity that is always up to date and ready to share.</p>
          <ul>
            {reasons.map((reason) => (
              <li key={reason}><span><Check /></span>{reason}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function QrCodeIcon() {
  return (
    <div className="visual-qr">
      {Array.from({ length: 36 }, (_, i) => <i key={i} className={(i * 5 + i * i) % 6 < 2 ? 'filled' : ''} />)}
    </div>
  )
}
