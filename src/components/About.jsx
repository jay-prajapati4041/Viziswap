import { ContactRound, Leaf, Zap } from 'lucide-react'

export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container">
        <div className="section-heading centered">
          <span className="section-kicker">About ViziSwap</span>
          <h2>Networking that moves at the speed of you</h2>
          <p>
            ViziSwap turns your professional identity into a smart, shareable digital
            card—making every introduction effortless.
          </p>
        </div>
        <div className="about-grid">
          <article className="about-card">
            <span className="icon-box"><Zap /></span>
            <h3>Share in a second</h3>
            <p>Send your complete professional profile with one quick QR scan.</p>
          </article>
          <article className="about-card featured">
            <span className="icon-box"><ContactRound /></span>
            <h3>Never lose a connection</h3>
            <p>Save, organize, and search every card you receive from one place.</p>
          </article>
          <article className="about-card">
            <span className="icon-box"><Leaf /></span>
            <h3>Leave paper behind</h3>
            <p>Replace stacks of visiting cards with one polished, reusable identity.</p>
          </article>
        </div>
      </div>
    </section>
  )
}
