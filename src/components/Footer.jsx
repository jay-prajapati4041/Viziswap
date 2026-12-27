import { Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <a className="brand footer-brand" href="#home">
            <img className="brand-logo" src="/images/viziswap-logo.png" alt="" />
            <span>ViziSwap</span>
          </a>
          <p>Smart digital identities for meaningful connections.</p>
        </div>
        <div className="footer-links">
          <strong>Explore</strong>
          <a href="#about">About</a>
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
        </div>
        <div className="footer-links">
          <strong>Legal</strong>
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms & Conditions</a>
        </div>
        <div className="footer-links">
          <strong>Support</strong>
          <a href="mailto:support@viziswap.app"><Mail /> support@viziswap.app</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} ViziSwap. All rights reserved.</span>
        <span>Designed for smarter connections.</span>
      </div>
    </footer>
  )
}
