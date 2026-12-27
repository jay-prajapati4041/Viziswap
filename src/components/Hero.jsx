import { ArrowDownToLine, Check, ScanLine } from 'lucide-react'
import { motion } from 'framer-motion'

const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.viziswap.app'

function PhoneMockup() {
  return (
    <div className="phone-shell hero-phone" aria-label="ViziSwap app preview">
      <div className="phone-speaker" />
      <div className="phone-screen">
        <img
          src="/images/viziswap-home.jpeg"
          alt="ViziSwap home dashboard showing card sharing and scanning options"
        />
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-glow glow-one" />
      <div className="hero-glow glow-two" />
      <div className="container hero-grid">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          <h1>Your Business Identity.<br /><em>One Simple Scan.</em></h1>
          <p>
            Create a polished digital business card, share it instantly with a QR code,
            and keep every new connection right at your fingertips.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href={PLAY_STORE_URL} target="_blank" rel="noreferrer">
              <ArrowDownToLine size={19} /> Download App
            </a>
            <a className="button button-ghost" href="#how-it-works">
              <ScanLine size={19} /> See how it works
            </a>
          </div>
          <div className="hero-proof">
            <span><Check size={15} /> Free to use</span>
            <span><Check size={15} /> No paper waste</span>
            <span><Check size={15} /> Offline access</span>
          </div>
        </motion.div>
        <motion.div
          className="hero-art"
          initial={{ opacity: 0, scale: 0.92, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.75, delay: 0.12 }}
        >
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <PhoneMockup />
          <div className="floating-chip chip-contact">
            <span className="chip-icon">✓</span>
            <div><strong>Contact saved</strong><small>Ready to connect</small></div>
          </div>
          <div className="floating-chip chip-scan">
            <ScanLine size={20} />
            <div><strong>Instant scan</strong><small>Share in seconds</small></div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
