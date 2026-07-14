import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenuAlt3, HiX } from 'react-icons/hi'
import logo from '../../assets/logo.png'
import VisitorCounter from '../VisitorCounter/VisitorCounter.jsx'
import './pillnav.css'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/brands', label: 'Brands' },
  { to: '/vehicles', label: 'Vehicles' },
  { to: '/finance', label: 'Finance' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function PillNav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="pillnav-wrap">
      <nav className="pillnav glass-panel">
        <NavLink to="/" className="pillnav-brand">
          <img src={logo} alt="Carrio Motors" />
          <span>Carrio Motors</span>
        </NavLink>

        <VisitorCounter />

        <ul className="pillnav-links">
          {LINKS.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                className={({ isActive }) => 'pillnav-link' + (isActive ? ' active' : '')}
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <NavLink to="/contact" className="btn-gold pillnav-cta">Book Test Drive</NavLink>

        <button className="pillnav-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <HiX size={26} /> : <HiMenuAlt3 size={26} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="pillnav-mobile glass-panel"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            {LINKS.map((l) => (
              <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)} className="pillnav-mobile-link">
                {l.label}
              </NavLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
