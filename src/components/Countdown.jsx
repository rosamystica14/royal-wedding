import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { INVITE } from '../data'
const calc = () => { const d = Math.max(0, INVITE.date - Date.now()); return { d, Days: Math.floor(d / 864e5), Hours: Math.floor(d / 36e5) % 24, Minutes: Math.floor(d / 6e4) % 60, Seconds: Math.floor(d / 1e3) % 60 } }
export default function Countdown() {
  const [t, setT] = useState(calc)
  useEffect(() => { const id = setInterval(() => setT(calc()), 1000); return () => clearInterval(id) }, [])
  return (<section className="section countdown"><div className="count-frame">
    <p className="label">15 February 2027</p><h2 className="h2">Counting Down to Forever</h2>
    {t.d === 0 ? <p className="celebrate">Today we celebrate! Aarav &amp; Meera are married. Thank you for your blessings.</p> :
      <div className="clock">{['Days', 'Hours', 'Minutes', 'Seconds'].map((k, i) => (<div key={k} className="unit">
        {i > 0 && <span className="sep">:</span>}
        <div className="num"><AnimatePresence mode="popLayout"><motion.b key={t[k]} initial={{ y: -22, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 22, opacity: 0 }} transition={{ duration: 0.35 }}>{String(t[k]).padStart(2, '0')}</motion.b></AnimatePresence></div>
        <small>{k}</small></div>))}</div>}
  </div></section>)
}
