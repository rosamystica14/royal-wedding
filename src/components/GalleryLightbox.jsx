import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
export default function GalleryLightbox({ items, index, onClose, onChange }) {
  const open = index !== null, n = items.length
  const step = (d) => onChange((index + d + n) % n)
  useEffect(() => {
    if (!open) return
    const k = (e) => { if (e.key === 'Escape') onClose(); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }
    window.addEventListener('keydown', k); document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = '' }
  })
  return (<AnimatePresence>{open && <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} role="dialog" aria-modal="true">
    <button className="lb-x" onClick={onClose} aria-label="Close"><X /></button>
    <button className="lb-n prev" onClick={(e) => { e.stopPropagation(); step(-1) }} aria-label="Previous"><ChevronLeft /></button>
    <motion.img key={items[index].file} src={items[index].src} alt={items[index].title} initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.92 }} transition={{ duration: 0.4 }}
      drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.4} onDragEnd={(_, i) => { if (i.offset.x < -60) step(1); else if (i.offset.x > 60) step(-1) }} onClick={(e) => e.stopPropagation()} />
    <button className="lb-n next" onClick={(e) => { e.stopPropagation(); step(1) }} aria-label="Next"><ChevronRight /></button>
    <span className="lb-c">{index + 1} / {n}</span></motion.div>}</AnimatePresence>)
}
