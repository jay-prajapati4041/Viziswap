import { ArrowDownToLine, Sparkles } from 'lucide-react'

const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.viziswap.app'

export default function FinalCTA() {
  return (
    <section className="cta-section" id="download">
      <div className="cta-orb cta-orb-one" />
      <div className="cta-orb cta-orb-two" />
      <div className="container cta-inner">
        <div className="cta-icon"><Sparkles /></div>
        <span className="section-kicker light">Your next connection starts here</span>
        <h2>Make Every Connection Count.</h2>
        <p>Download ViziSwap and carry your professional identity wherever you go.</p>
        <a className="button button-light" href={PLAY_STORE_URL} target="_blank" rel="noreferrer">
          <ArrowDownToLine /> Download ViziSwap
        </a>
        <small>Available on Google Play</small>
      </div>
    </section>
  )
}
