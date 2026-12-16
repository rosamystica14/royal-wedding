import { useEffect, useRef, useState, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import FlowerPetals from './components/FlowerPetals'
import CoupleIntroduction from './components/CoupleIntroduction'
import LoveStory from './components/LoveStory'
import Countdown from './components/Countdown'
import InvitationMessage from './components/InvitationMessage'
import Events from './components/Events'
import Gallery from './components/Gallery'
import Venue from './components/Venue'
import Footer from './components/Footer'
import MusicPlayer from './components/MusicPlayer'
import { Ornament } from './components/Ornament'

const TRACK = import.meta.env.BASE_URL + 'music/wedding.wav' // replace this file to change the music

export default function App() {
  const audio = useRef(null), fade = useRef(null), inHero = useRef(true), opened = useRef(false)
  const [loading, setLoading] = useState(true), [playing, setPlaying] = useState(false), [muted, setMuted] = useState(false), [top, setTop] = useState(false)
  useEffect(() => { const t = setTimeout(() => setLoading(false), 1600); return () => clearTimeout(t) }, [])

  const ramp = useCallback((to, done) => {
    clearInterval(fade.current); const a = audio.current
    fade.current = setInterval(() => { const d = to - a.volume; if (Math.abs(d) < 0.03) { a.volume = to; clearInterval(fade.current); done?.() } else a.volume = Math.min(1, Math.max(0, a.volume + Math.sign(d) * 0.03)) }, 60)
  }, [])
  const start = useCallback(async () => { const a = audio.current; try { a.volume = 0; await a.play(); setPlaying(true); ramp(0.6) } catch { setPlaying(false) } }, [ramp])
  const stop = useCallback(() => ramp(0, () => { audio.current.pause(); setPlaying(false) }), [ramp])
  const toggle = () => (playing ? stop() : start())

  useEffect(() => { // fade out when returning to the hero, allow restart afterwards
    const hero = document.getElementById('home')
    const io = new IntersectionObserver(([e]) => { inHero.current = e.intersectionRatio > 0.6; if (inHero.current && opened.current && !audio.current.paused) stop() }, { threshold: [0, 0.6, 1] })
    io.observe(hero)
    const vis = () => document.hidden && !audio.current.paused && (audio.current.pause(), setPlaying(false))
    document.addEventListener('visibilitychange', vis)
    const onScroll = () => setTop(window.scrollY > 700); window.addEventListener('scroll', onScroll, { passive: true })
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', vis); window.removeEventListener('scroll', onScroll) }
  }, [stop])

  useEffect(() => { // gold sparkle trail (fine pointers only)
    if (!matchMedia('(pointer:fine)').matches || matchMedia('(prefers-reduced-motion:reduce)').matches) return
    let last = 0
    const mv = (e) => { const n = Date.now(); if (n - last < 70) return; last = n; const s = document.createElement('i'); s.className = 'spark'; s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px'; document.body.appendChild(s); setTimeout(() => s.remove(), 900) }
    window.addEventListener('mousemove', mv); return () => window.removeEventListener('mousemove', mv)
  }, [])

  const open = () => { opened.current = true; if (audio.current.paused) start(); document.getElementById('story').scrollIntoView({ behavior: 'smooth' }) }
  const mute = () => { audio.current.muted = !muted; setMuted(!muted) }

  return (<>
    <AnimatePresence>{loading && <motion.div className="loader" exit={{ opacity: 0 }} transition={{ duration: 0.9 }}><div className="loader-in"><Ornament className="center" /><p>Aarav &amp; Meera</p></div></motion.div>}</AnimatePresence>
    <audio ref={audio} src={TRACK} loop preload="none" />
    <Navbar /><Hero onOpen={open} />
    <main><FlowerPetals count={10} /><CoupleIntroduction /><LoveStory /><Countdown /><InvitationMessage /><Events /><Gallery /><Venue /></main>
    <Footer />
    <MusicPlayer playing={playing} muted={muted} onToggle={toggle} onMute={mute} />
    <AnimatePresence>{top && <motion.button className="totop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"><ArrowUp size={18} /></motion.button>}</AnimatePresence>
  </>)
}
