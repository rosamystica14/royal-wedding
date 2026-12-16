import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { useRef } from 'react'
import { img } from '../data'
import { Ornament } from './Ornament'

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 1, delay, ease: [0.2, 0.7, 0.2, 1] },
})

export default function CoupleIntroduction() {
  const ref = useRef(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const lift = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [50, -50])

  return (
    <section id="story" className="section cp" ref={ref}>
      <div className="cp-grid">
        {/* LEFT: photographs */}
        <div className="cp-photos">
          <motion.div
            className="cp-arch"
            initial={{ clipPath: 'inset(100% 0 0 0)' }}
            whileInView={{ clipPath: 'inset(0% 0 0 0)' }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1.7, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <img src={img('01_burgundy')} alt="Aarav and Meera in embrace" loading="lazy" />
          </motion.div>

          <motion.div className="cp-small" style={{ y: lift }}>
            <motion.img
              src={img('11_ivory')}
              alt="Aarav and Meera in ivory and gold"
              loading="lazy"
              initial={{ opacity: 0, scale: 1.15 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, delay: 0.5 }}
            />
          </motion.div>
          <span className="cp-ring" aria-hidden="true" />
        </div>

        {/* RIGHT: words */}
        <div className="cp-text">
          <motion.p className="label" {...fade()}>Our love story</motion.p>
          <motion.h2 className="cp-h2" {...fade(0.1)}>The Beginning<br />of Forever</motion.h2>
          <motion.p className="cp-lead" {...fade(0.2)}>
            Some journeys are written in the stars. Ours began with a beautiful moment, grew through
            countless memories, and now leads us to forever.
          </motion.p>

          <motion.div className="cp-names" {...fade(0.3)}>
            <div className="cp-person">
              <h3>Meera</h3>
              <span>The Bride</span>
              <p>Daughter of<br />Mr. &amp; Mrs. Krishnan</p>
            </div>
            <div className="cp-amp" aria-hidden="true"><i /><b>&amp;</b><i /></div>
            <div className="cp-person">
              <h3>Aarav</h3>
              <span>The Groom</span>
              <p>Son of<br />Mr. &amp; Mrs. Sharma</p>
            </div>
          </motion.div>
        </div>
      </div>
      <Ornament className="center" />
    </section>
  )
}