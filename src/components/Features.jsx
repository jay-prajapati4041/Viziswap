import {
  ContactRound,
  ScanLine,
  QrCode,
  WifiOff,
  Globe2,
  UserRoundPen,
} from 'lucide-react'
import CardMotion from './CardMotion'

const features = [
  { icon: UserRoundPen, title: 'Digital Business Card', text: 'Create and customize a professional profile that feels uniquely yours.', color: 'violet' },
  { icon: QrCode, title: 'Instant QR Sharing', text: 'Share your card through a clean, easy-to-scan QR code.', color: 'blue' },
  { icon: ScanLine, title: 'QR Card Scanner', text: 'Scan a card with your camera or import a QR image from your gallery.', color: 'pink' },
  { icon: ContactRound, title: 'Contact Management', text: 'Save and search received cards without digging through your inbox.', color: 'orange' },
  { icon: Globe2, title: 'Online Publishing', text: 'Publish your digital business card online and keep it accessible.', color: 'green' },
  { icon: WifiOff, title: 'Offline Access', text: 'Access your received contacts even when your internet is unavailable.', color: 'cyan' },
]

export default function Features() {
  return (
    <section className="section features-section" id="features">
      <div className="container">
        <div className="section-heading split-heading">
          <div>
            <span className="section-kicker">Key features</span>
            <h2>Everything you need to make a lasting first impression</h2>
          </div>
          <p>ViziSwap brings card creation, sharing, scanning, and contact management together in one simple app.</p>
        </div>
        <div className="feature-grid">
          {features.map(({ icon: Icon, title, text, color }, index) => (
            <article className="feature-card" key={title}>
              <CardMotion variant={index} />
              <div className={`feature-icon ${color}`}><Icon /></div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
