import { motion } from 'framer-motion'
import { FaArrowRight } from 'react-icons/fa6'
import heroImg from '../../assets/hero.png'
import './hero.css'

const stats = [
  { value: '7', label: 'Global Brands' },
  { value: '450+', label: 'Vehicles Delivered' },
  { value: '12', label: 'Years of Trust' },
  { value: '24/7', label: 'Client Support' },
]

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg" style={{ backgroundImage: `url(${heroImg})` }} aria-hidden="true" />
      <div className="hero-overlay" aria-hidden="true" />

      <div className="hero-content">
        <motion.p
          className="section-label"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Ibeju-Lekki, Lagos — Nigeria's Premier Dealership
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          Engineered for<br /><span className="gold-text">Extraordinary</span> Journeys
        </motion.h1>

        <motion.p
          className="hero-sub"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Carrio Motors curates the finest selection of BMW, Audi, Hyundai, Kia, Jeep, Suzuki
          and MG vehicles — backed by premium warranty, flexible finance and white-glove service.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
        >
          <a href="/vehicles" className="btn-gold">Explore Vehicles <FaArrowRight /></a>
          <a href="/contact" className="btn-outline">Book Test Drive</a>
        </motion.div>
      </div>

      <div className="hero-stats glass-panel">
        {stats.map((s) => (
          <div key={s.label} className="hero-stat">
            <h3>{s.value}</h3>
            <p>{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
