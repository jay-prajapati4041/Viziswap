import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ContactRound, Plus, QrCode, Settings, ScanLine } from 'lucide-react'

const screenshots = [
  { src: '/images/viziswap-home.jpeg', label: 'Home dashboard' },
  { src: '/images/viziswap-my-card.jpeg', label: 'My Card' },
  { src: '/images/viziswap-send-card.jpeg', label: 'QR sharing' },
  { src: '/images/viziswap-share-options.jpeg', label: 'Share options' },
  { src: '/images/viziswap-contacts.jpeg', label: 'Contacts' },
  { src: '/images/viziswap-settings.jpeg', label: 'Settings' },
  { src: '/images/viziswap-settings-detail.jpeg', label: 'Privacy and support' },
  { src: '/images/viziswap-card-preview.jpeg', label: 'Card preview' },
]

const slideTransition = { duration: 0.45, ease: [0.22, 1, 0.36, 1] }

export default function Showcase() {
  const [active, setActive] = useState(0)
  const reduceMotion = useReducedMotion()
  const current = screenshots[active]

  return (
    <section className="section showcase-section">
      <div className="container">
        <div className="section-heading centered">
          <span className="section-kicker">Inside ViziSwap</span>
          <h2>A beautifully simple experience from every angle</h2>
          <p>Everything you need to create, share, and manage your professional identity.</p>
        </div>
        <div className="showcase-explorer">
          <div className="showcase-pills" role="tablist" aria-label="App screens">
            {screenshots.map((screenshot, index) => {
              const isActive = index === active
              return (
                <button
                  key={screenshot.src}
                  className={`showcase-pill${isActive ? ' active' : ''}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    if (index !== active) setActive(index)
                  }}
                >
                  <span className="pill-mark" aria-hidden="true">
                    {isActive ? <span className="pill-dot" /> : <Plus />}
                  </span>
                  {screenshot.label}
                </button>
              )
            })}
          </div>
          <div className="showcase-stage">
            <div className="showcase-frame" aria-live="polite">
              <AnimatePresence initial={false}>
                <motion.img
                  key={current.src}
                  className="showcase-slide"
                  src={current.src}
                  alt={`ViziSwap ${current.label} screenshot`}
                  initial={{ x: '100%' }}
                  animate={{ x: '0%' }}
                  exit={{ x: '-100%' }}
                  transition={reduceMotion ? { duration: 0 } : slideTransition}
                />
              </AnimatePresence>
            </div>
          </div>
        </div>
        <div className="showcase-tags">
          <span><ContactRound /> Easy contact management</span>
          <span><QrCode /> One-tap sharing</span>
          <span><ScanLine /> Camera & gallery scan</span>
          <span><Settings /> Personalize everything</span>
        </div>
      </div>
    </section>
  )
}
