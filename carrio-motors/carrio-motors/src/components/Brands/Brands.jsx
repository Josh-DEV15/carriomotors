import { motion } from 'framer-motion'
import brands from '../../data/brands.json'
import './brands.css'

export default function Brands() {
  return (
    <section className="section" id="brands">
      <p className="section-label">Authorized Dealer</p>
      <h2 className="section-title">Brands We Carry</h2>
      <p className="section-sub">
        Seven world-class manufacturers, one uncompromising standard of service.
      </p>

      <div className="brand-grid">
        {brands.map((b, i) => (
          <motion.div
            key={b.id}
            className="brand-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: i * 0.06 }}
          >
            <h3>{b.name}</h3>
            <p className="brand-tagline">{b.tagline}</p>
            <p className="brand-desc">{b.description}</p>
            <div className="brand-models">
              {b.featuredModels.map((m) => <span key={m}>{m}</span>)}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
