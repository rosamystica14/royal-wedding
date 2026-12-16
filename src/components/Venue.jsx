import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, CalendarDays, Clock, Copy, Check, Navigation } from 'lucide-react'
import { img, INVITE } from '../data'

const rise = (d = 0) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 1, delay: d, ease: [0.2, 0.7, 0.2, 1] },
})

function RoyalMap() {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M28 0H0V28" fill="none" stroke="rgba(212,175,117,.08)" strokeWidth="1" />
        </pattern>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="rgba(212,175,117,.45)" />
          <stop offset="1" stopColor="rgba(212,175,117,0)" />
        </radialGradient>
      </defs>

      <rect width="400" height="500" fill="#4d1527" />
      <rect width="400" height="500" fill="url(#grid)" />

      {/* sea */}
      <path d="M292 0C326 110 268 210 308 320S298 430 322 500H400V0Z" fill="#2c0d19" />
      <path d="M292 0C326 110 268 210 308 320S298 430 322 500" fill="none" stroke="#D4AF75" strokeOpacity=".55" strokeWidth="1.5" strokeDasharray="2 5" />
      <text x="352" y="260" fill="#D4AF75" fillOpacity=".55" fontSize="10" letterSpacing="4" fontFamily="Cinzel,serif" transform="rotate(90 352 260)" textAnchor="middle">BAY OF BENGAL</text>

      {/* city blocks */}
      {[[40,60,60,40],[120,40,50,60],[210,70,55,35],[30,170,45,55],[100,330,60,45],[40,400,70,40],[190,400,60,50],[230,330,45,40],[60,250,40,40]].map(([x,y,w,h],i)=>(
        <rect key={i} x={x} y={y} width={w} height={h} rx="3" fill="rgba(212,175,117,.09)" stroke="rgba(212,175,117,.18)" />
      ))}

      {/* roads */}
      <g fill="none" stroke="#D4AF75" strokeLinecap="round">
        <path d="M-10 130C90 150 170 100 300 170" strokeOpacity=".4" strokeWidth="2" />
        <path d="M-10 330C80 300 150 360 300 300" strokeOpacity=".4" strokeWidth="2" />
        <path d="M90 -10C70 120 130 200 110 300S150 450 130 510" strokeOpacity=".4" strokeWidth="2" />
        <path d="M-10 250C70 230 120 280 200 250S260 190 310 215" strokeOpacity=".8" strokeWidth="4" />
        <path d="M200 -10C190 80 215 160 200 250S190 420 210 510" strokeOpacity=".8" strokeWidth="4" />
      </g>

      {/* park */}
      <ellipse cx="200" cy="250" rx="62" ry="48" fill="rgba(212,175,117,.14)" stroke="rgba(212,175,117,.5)" strokeDasharray="3 4" />
      <circle cx="200" cy="250" r="95" fill="url(#glow)" />

      {/* compass */}
      <g transform="translate(60 440)" stroke="#D4AF75" fill="none" strokeWidth="1">
        <circle r="22" strokeOpacity=".7" />
        <path d="M0-30V30M-30 0H30" strokeOpacity=".5" />
        <path d="M0-20L5 0L0 20L-5 0Z" fill="#D4AF75" fillOpacity=".8" />
        <text y="-34" fill="#D4AF75" stroke="none" fontSize="11" textAnchor="middle" fontFamily="Cinzel,serif">N</text>
      </g>

      {/* city name */}
      <text x="200" y="60" textAnchor="middle" fill="#D4AF75" fillOpacity=".75" fontSize="18" letterSpacing="9" fontFamily="Cinzel,serif">CHENNAI</text>

      {/* pin */}
      <g className="pin-wrap" transform="translate(200 250)">
        <circle className="pulse p1" r="14" fill="none" stroke="#F1E8D8" strokeWidth="1.5" />
        <circle className="pulse p2" r="14" fill="none" stroke="#D4AF75" strokeWidth="1.5" />
        <g className="pin">
          <path d="M0 0C-26-30-26-62 0-62S26-30 0 0Z" transform="translate(0 -4)" fill="#D4AF75" stroke="#FAF5EA" strokeWidth="2" />
          <circle cx="0" cy="-42" r="9" fill="#641B2E" />
        </g>
      </g>
    </svg>
  )
}

export default function Venue() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(INVITE.venue + ', ' + INVITE.address)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {}
  }

  return (
    <section id="venue" className="vn">
      <div className="vn-head">
        <motion.p className="label" {...rise()}>The venue</motion.p>
        <motion.h2 {...rise(0.1)}>Where the Celebration Begins</motion.h2>
      </div>

      <div className="vn-grid">
        <motion.div className="vn-photo-wrap" {...rise(0.1)}>
          <div className="vn-photo">
            <motion.img
              src={img('06_burgundy')}
              alt="Aarav and Meera at the palace archway"
              loading="lazy"
              initial={{ scale: 1.18 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2.2, ease: [0.2, 0.7, 0.2, 1] }}
            />
          </div>
          <div className="vn-badge"><span>The Royal Palace Gardens</span></div>
        </motion.div>

        <motion.div className="vn-map-wrap" {...rise(0.25)}>
          <a className="vn-map vn-map-link" href={INVITE.maps} target="_blank" rel="noreferrer" aria-label="Open the venue location in Google Maps">
            <RoyalMap />
            <div className="vn-map-label">
              <b>{INVITE.venue}</b>
              <span>{INVITE.address}</span>
            </div>
            <span className="vn-map-tap"><Navigation size={14} /> Tap to open in Google Maps</span>
          </a>
        </motion.div>
      </div>

      <motion.div className="vn-card" {...rise(0.2)}>
        <div className="vn-place">
          <h3>{INVITE.venue}</h3>
          <p>{INVITE.address}</p>
        </div>

        <ul className="vn-facts">
          <li>
            <CalendarDays size={20} strokeWidth={1.2} />
            <div><small>Engagement</small><b>13 Feb 2027</b><span>6:00 PM</span></div>
          </li>
          <li>
            <Clock size={20} strokeWidth={1.2} />
            <div><small>Wedding Ceremony</small><b>15 Feb 2027</b><span>9:00 AM</span></div>
          </li>
          <li>
            <Clock size={20} strokeWidth={1.2} />
            <div><small>Reception</small><b>15 Feb 2027</b><span>6:30 PM</span></div>
          </li>
        </ul>

        <div className="vn-actions">
          <a className="vn-btn gold" href={INVITE.maps} target="_blank" rel="noreferrer">
            <MapPin size={16} /> Get directions
          </a>
          <button className="vn-btn" onClick={copy}>
            {copied ? <Check size={16} /> : <Copy size={16} />} {copied ? 'Address copied' : 'Copy address'}
          </button>
        </div>
      </motion.div>
    </section>
  )
}