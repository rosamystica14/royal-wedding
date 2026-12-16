import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react'
import { GALLERY } from '../data'
import GalleryLightbox from './GalleryLightbox'

const PAD = 18 // frame padding + border around each photo

export default function Gallery() {
  const items = GALLERY
  const n = items.length
  const [i, setI] = useState(0)
  const [lb, setLb] = useState(null)
  const [W, setW] = useState(1000)
  const [ratios, setRatios] = useState({}) // real width/height of every photo, read automatically
  const box = useRef(null)

  useEffect(() => {
    items.forEach((it) => {
      const im = new Image()
      im.onload = () => setRatios((r) => ({ ...r, [it.file]: im.naturalWidth / im.naturalHeight }))
      im.src = it.src
    })
  }, [])

  useEffect(() => {
    const f = () => setW(box.current?.clientWidth || window.innerWidth)
    f()
    window.addEventListener('resize', f)
    return () => window.removeEventListener('resize', f)
  }, [])

  const mobile = W < 640
  const H = Math.round(Math.min(560, Math.max(300, W * (mobile ? 0.95 : 0.48))))
  const wrap = (k) => ((k % n) + n) % n
  const ratioOf = (it) => ratios[it.file] || 0.75

  // frame keeps the photo's own shape, so nothing is ever cropped
  const size = (it) => {
    const r = ratioOf(it)
    let w = H * r, h = H
    const maxW = W * (mobile ? 0.7 : 0.46)
    if (w > maxW) { w = maxW; h = w / r }
    return { w, h }
  }
  const scaleOf = (o) => 1 - Math.min(Math.abs(o), 3) * 0.17
  const sz = (o) => size(items[wrap(i + o)])

  const centre = sz(0)
  const w1 = sz(1).w * scaleOf(1), w1l = sz(-1).w * scaleOf(-1)
  const w2 = sz(2).w * scaleOf(2), w2l = sz(-2).w * scaleOf(-2)
  const x1r = centre.w / 2 + w1 * 0.2, x1l = centre.w / 2 + w1l * 0.2
  const X = { 0: 0, 1: x1r, '-1': -x1l, 2: x1r + 0.31 * (w1 + w2), '-2': -(x1l + 0.31 * (w1l + w2l)) }
  const offsetOf = (k) => { let o = (((k - i) % n) + n) % n; if (o > n / 2) o -= n; return o }

  return (
    <section id="gallery" className="section gallery">
      <p className="label center">The gallery</p>
      <h2 className="h2 center">Frames of Forever</h2>
      <p className="lead center">A collection of moments, emotions and memories that we will cherish forever.</p>

      <div className="carousel" ref={box}>
        <motion.div
          className="cstage"
          style={{ height: H + 70 }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.25}
          onDragEnd={(_, d) => { if (d.offset.x < -50) setI(wrap(i + 1)); else if (d.offset.x > 50) setI(wrap(i - 1)) }}
        >
          {items.map((it, k) => {
            const o = offsetOf(k)
            const a = Math.abs(o)
            const far = a > 2
            const { w, h } = size(it)
            const sign = o < 0 ? -1 : 1
            const x = far ? sign * (Math.abs(X[2 * sign]) + 120) : X[o]
            return (
              <motion.div
                key={it.file}
                className="cslide"
                style={{ width: w, height: h, pointerEvents: far ? 'none' : 'auto' }}
                initial={false}
                animate={{
                  x: x - (w + PAD) / 2,
                  y: -(h + PAD) / 2,
                  rotateY: far ? sign * -70 : -o * 38,
                  z: far ? -400 : -a * 140,
                  scale: far ? 0.5 : scaleOf(o),
                  opacity: far ? 0 : a === 2 ? 0.45 : 1,
                  zIndex: 20 - a * 3,
                }}
                transition={{ type: 'spring', stiffness: 70, damping: 18, mass: 1 }}
                onClick={() => (o === 0 ? setLb(k) : setI(k))}
              >
                <img src={it.src} alt={it.title} draggable="false" />
              </motion.div>
            )
          })}
        </motion.div>

        <div className="c-ctrl">
          <button onClick={() => setI(wrap(i - 1))} aria-label="Previous photo"><ChevronLeft /></button>
          <div className="dots">
            {items.map((it, k) => (
              <button key={it.file} className={k === i ? 'on' : ''} onClick={() => setI(k)} aria-label={'Photo ' + (k + 1)} />
            ))}
          </div>
          <button onClick={() => setI(wrap(i + 1))} aria-label="Next photo"><ChevronRight /></button>
          <button onClick={() => setLb(i)} aria-label="View full screen" className="fs"><Maximize2 size={18} /></button>
        </div>
      </div>

      <GalleryLightbox items={items} index={lb} onChange={setLb} onClose={() => setLb(null)} />
    </section>
  )
}