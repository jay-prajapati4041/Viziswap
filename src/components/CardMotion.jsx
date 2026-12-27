import { Sparkles } from 'lucide-react'

export default function CardMotion({ variant = 0 }) {
  return (
    <div className={`card-motion motion-${variant}`} aria-hidden="true">
      <span className="card-motion-badge"><Sparkles /></span>
      <i className="confetti confetti-one" />
      <i className="confetti confetti-two" />
      <i className="confetti confetti-three" />
    </div>
  )
}
