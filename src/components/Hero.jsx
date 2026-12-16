import { motion } from 'framer-motion'
import { img } from '../data'
import FlowerPetals from './FlowerPetals'
const up = (d) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 1.1, delay: d, ease: [0.2, 0.7, 0.2, 1] } })
export default function Hero({ onOpen }) {
  return (<header id="home" className="hero">
    <motion.img className="hero-bg" src={img('hero')} alt="Aarav and Meera together before a glowing palace" initial={{ opacity: 0, scale: 1.12 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 3 }} />
    <div className="hero-shade" /><FlowerPetals count={14} />
    <motion.div className="hero-frame" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 1.5 }} aria-hidden="true"><span /><span /><span /><span /></motion.div>
    <div className="hero-copy">
      <motion.p className="label" {...up(1.6)}>Together with their families</motion.p>
      <motion.h2 className="tagline" {...up(2)}>Two Hearts, One Beautiful Journey</motion.h2>
      <h1 className="names" aria-label="Aarav and Meera">{['Aarav', '&', 'Meera'].map((w, i) => <motion.span key={w} className={w === '&' ? 'amp' : ''} {...up(2.5 + i * 0.35)}>{w}</motion.span>)}</h1>
      <motion.p className="date" {...up(3.6)}>15 February 2027</motion.p>
      <motion.p className="sub" {...up(3.8)}>Join us as we begin our forever.</motion.p>
      <motion.button className="btn glow" onClick={onOpen} {...up(4.1)}>Explore our wedding</motion.button>
    </div>
    <motion.div className="scroll-cue" {...up(4.6)}>Scroll to discover our story<i /></motion.div>
  </header>)
}
