import { useState } from 'react'
import { Menu, X } from 'lucide-react'

function Logo() {
  return (
    <a className="brand" href="#home" aria-label="ViziSwap home">
      <img className="brand-logo" src="/images/viziswap-logo.png" alt="" />
      <span>ViziSwap</span>
    </a>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Logo />
        <button
          className="nav-toggle"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          <a href="#home" onClick={() => setOpen(false)}>Home</a>
          <a href="#features" onClick={() => setOpen(false)}>Features</a>
          <a href="#how-it-works" onClick={() => setOpen(false)}>How It Works</a>
          <a href="#about" onClick={() => setOpen(false)}>About</a>
          <a className="nav-download" href="#download" onClick={() => setOpen(false)}>Get the app</a>
        </nav>
      </div>
    </header>
  )
}
