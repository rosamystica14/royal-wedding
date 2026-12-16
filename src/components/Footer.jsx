import { motion } from 'framer-motion'
import { Phone, Mail, MessageCircle, Globe, Instagram, MapPin } from 'lucide-react'
import { img } from '../data'
import FlowerPetals from './FlowerPetals'
import { Ornament } from './Ornament'

// ✏️ EDIT YOUR BRAND DETAILS HERE (these are sample details)
const BRAND = {
  name: 'Your Brand Name',
  tagline: 'Digital wedding invitations, crafted with love',
  phone: '+91 98765 43210',
  whatsapp: '919876543210', // country code + number, no + or spaces
  email: 'hello@yourbrand.com',
  website: 'www.yourbrand.com',
  instagram: 'yourbrand',
  address: 'Chennai, Tamil Nadu, India',
}

const rise = (d = 0) => ({
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 1.1, delay: d, ease: [0.2, 0.7, 0.2, 1] },
})

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <>
      {/* ===== Closing message ===== */}
      <section className="cl">
        <motion.img
          className="cl-bg"
          src={img('11_ivory')}
          alt=""
          loading="lazy"
          initial={{ scale: 1.15 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 3, ease: [0.2, 0.7, 0.2, 1] }}
        />
        <div className="cl-shade" />
        <FlowerPetals count={9} />
        <span className="cl-frame" aria-hidden="true" />

        <div className="cl-copy">
          <motion.p className="label" {...rise()}>See you in Chennai</motion.p>
          <motion.h2 {...rise(0.1)}>Be a part of our happiest day</motion.h2>
          <motion.p className="cl-text" {...rise(0.2)}>
            Your presence and blessings will make our celebration complete.
          </motion.p>
          <Ornament className="center" />
          <motion.p className="cl-love" {...rise(0.3)}>With love, Aarav &amp; Meera</motion.p>
          <motion.p className="cl-date" {...rise(0.4)}>15 February 2027</motion.p>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer className="ft">
        <div className="ft-grid">
          <div className="ft-brand">
            <h3>{BRAND.name}</h3>
            <p>{BRAND.tagline}</p>
            <a className="ft-ig" href={'https://instagram.com/' + BRAND.instagram} target="_blank" rel="noreferrer">
              <Instagram size={16} /> @{BRAND.instagram}
            </a>
          </div>

          <div className="ft-contact">
            <h4>Contact us</h4>
            <ul>
              <li><Phone size={15} /><a href={'tel:' + BRAND.phone.replace(/\s/g, '')}>{BRAND.phone}</a></li>
              <li><MessageCircle size={15} /><a href={'https://wa.me/' + BRAND.whatsapp} target="_blank" rel="noreferrer">WhatsApp us</a></li>
              <li><Mail size={15} /><a href={'mailto:' + BRAND.email}>{BRAND.email}</a></li>
              <li><Globe size={15} /><a href={'https://' + BRAND.website} target="_blank" rel="noreferrer">{BRAND.website}</a></li>
              <li><MapPin size={15} /><span>{BRAND.address}</span></li>
            </ul>
          </div>
        </div>

        <div className="ft-bottom">
          <p>© {year} {BRAND.name}. All rights reserved.</p>
          <p>Made with love</p>
        </div>
      </footer>
    </>
  )
}