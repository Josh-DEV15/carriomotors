import { Routes, Route } from 'react-router-dom'
import PillNav from './components/Navbar/PillNav.jsx'
import Ticker from './components/Ticker/Ticker.jsx'
import Footer from './components/Footer/Footer.jsx'
import useLenis from './hooks/useLenis.js'
import Home from './pages/Home.jsx'
import {
  BrandsPage, VehiclesPage, FinancePage, WarrantyPage,
  ServicesPage, GalleryPage, AboutPage, ContactPage, SitemapPage,
} from './pages/OtherPages.jsx'

export default function App() {
  useLenis()

  return (
    <>
      <PillNav />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/brands" element={<BrandsPage />} />
          <Route path="/vehicles" element={<VehiclesPage />} />
          <Route path="/finance" element={<FinancePage />} />
          <Route path="/warranty" element={<WarrantyPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/sitemap" element={<SitemapPage />} />
        </Routes>
      </main>
      <Footer />
      <Ticker />
    </>
  )
}
