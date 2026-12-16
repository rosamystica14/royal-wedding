import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
const LINKS = [['home', 'Home'], ['story', 'Our Story'], ['events', 'Events'], ['gallery', 'Gallery'], ['venue', 'Venue']]
export default function Navbar() {
  const [active, setActive] = useState('home'); const [scrolled, setScrolled] = useState(false); const [open, setOpen] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60); onScroll(); window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    LINKS.forEach(([id]) => { const el = document.getElementById(id); el && io.observe(el) })
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect() }
  }, [])
  const go = (id) => { setOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }) }
  return (<>
    <nav className={'nav' + (scrolled ? ' solid' : '')}>
      <button className="brand" onClick={() => go('home')}>A <i>&amp;</i> M</button>
      <ul className="links">{LINKS.map(([id, l]) => <li key={id}><button className={active === id ? 'on' : ''} onClick={() => go(id)}>{l}</button></li>)}</ul>
      <button className="burger" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </nav>
    <AnimatePresence>{open && <motion.div className="drawer" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
      {LINKS.map(([id, l]) => <button key={id} className={active === id ? 'on' : ''} onClick={() => go(id)}>{l}</button>)}</motion.div>}</AnimatePresence></>)
}
