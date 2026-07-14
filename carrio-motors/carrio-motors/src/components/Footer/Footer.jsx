import { FaPhone, FaLocationDot, FaClock, FaFacebookF, FaInstagram, FaXTwitter, FaLinkedinIn } from 'react-icons/fa6'
import { MdEmail } from 'react-icons/md'
import logo from '../../assets/logo.png'
import './footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <div className="footer-brand">
            <img src={logo} alt="Carrio Motors" />
            <span>Carrio Motors</span>
          </div>
          <p className="footer-about">
            Nigeria's premier luxury automobile dealership, curating BMW, Audi, Hyundai, Kia,
            Jeep, Suzuki and MG for discerning clients across Lagos and beyond.
          </p>
          <div className="footer-social">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaXTwitter /></a>
            <a href="#"><FaLinkedinIn /></a>
          </div>
        </div>

        <div>
          <h4>Explore</h4>
          <ul>
            <li><a href="/brands">Brands</a></li>
            <li><a href="/vehicles">Vehicles</a></li>
            <li><a href="/finance">Finance</a></li>
            <li><a href="/warranty">Warranty</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/gallery">Gallery</a></li>
            <li><a href="/sitemap">Site Map</a></li>
          </ul>
        </div>

        <div>
          <h4>Contact</h4>
          <ul className="footer-contact">
            <li><FaPhone /> +234 913 763 2195</li>
            <li><MdEmail /> chiltech2k26@gmail.com</li>
            <li><FaLocationDot /> 31 Grace Court, Chois Oasis, Abijo GRA, Ibeju-Lekki, Lagos, Nigeria</li>
            <li><FaClock /> Mon – Sat: 8:00 AM – 8:00 PM · Sun: Closed</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Carrio Motors. All rights reserved.</p>
        <p>Built by CHILL TECH</p>
      </div>
    </footer>
  )
}
