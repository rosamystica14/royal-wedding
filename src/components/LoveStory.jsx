import { motion } from 'framer-motion'
import { img } from '../data'
const EVENTS = [['The First Meeting', 'March 2019', 'A crowded room, a shared smile, and the quiet feeling that something had begun.', '07_burgundy'],
  ['The First Conversation', 'April 2019', 'One cup of chai turned into hours, and hours into a lifetime of things to say.', '03_burgundy'],
  ['The Beginning of Forever', 'August 2020', 'We stopped counting days and started counting on each other.', '12_ivory'],
  ['The Proposal', 'December 2025', 'Under a sky of lanterns, one question and the easiest yes.', '07_burgundy'],
  ['The Wedding Celebration', '15 February 2027', 'Surrounded by family, we begin the rest of our story.', '17_ivory']]
export default function LoveStory() {
  console.log('Our Story image:', img('07_burgundy'));
  return (<section className="section story"><h2 className="h2 center">Our Journey</h2>
    <ol className="timeline">{EVENTS.map(([t, d, p, f], i) => (
      <motion.li key={t} className={i % 2 ? 'r' : 'l'} initial={false} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.9 }}>
        <span className="dot" />
        <div className="tl-card"><img
  src={img(f)}
  alt={t}
  loading="eager"
  decoding="async"
  style={{
    display: 'block',
    width: '100%',
    height: '140px',
    objectFit: 'cover',
    objectPosition: '50% 25%'
  }}
/><div><small>{d}</small><h3>{t}</h3><p>{p}</p></div></div>
      </motion.li>))}</ol></section>)
}
