import { motion } from 'framer-motion'
import { CalendarPlus, MapPin } from 'lucide-react'
import { img, INVITE } from '../data'

const PLACE = INVITE.venue + ', ' + INVITE.address
const cal = (title, start, end) =>
  'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' +
  encodeURIComponent(title + ' – Aarav & Meera') + '&dates=' + start + '/' + end +
  '&location=' + encodeURIComponent(PLACE) + '&details=' + encodeURIComponent('Aarav & Meera wedding celebrations')

// Times are IST (UTC+5:30) converted to UTC for the calendar link
const EVENTS = [
  { day: 'Day One', title: 'Engagement', num: '13', month: 'February 2027', weekday: 'Saturday', time: '6:00 PM',
    note: 'An intimate evening of rings, blessings and music.', photo: '13_ivory', pos: '50% 18%',
    link: cal('Engagement', '20270213T123000Z', '20270213T153000Z') },
  { day: 'Day Two', title: 'Wedding Ceremony', num: '15', month: 'February 2027', weekday: 'Monday', time: '9:00 AM',
    note: 'The sacred rituals, the seven vows, and the beginning of forever.', photo: '06_burgundy', pos: '50% 18%',
    link: cal('Wedding Ceremony', '20270215T033000Z', '20270215T073000Z') },
  { day: 'Day Two, Evening', title: 'Reception', num: '15', month: 'February 2027', weekday: 'Monday', time: '6:30 PM',
    note: 'Dinner, dance and celebration under the palace lights.', photo: '17_ivory', pos: '50% 30%',
    link: cal('Reception', '20270215T130000Z', '20270215T163000Z') },
]

function Mandala() {
  return (
    <svg className="mandala" viewBox="0 0 200 200" aria-hidden="true">
      {[92, 74, 52].map((r) => <circle key={r} cx="100" cy="100" r={r} />)}
      {Array.from({ length: 16 }, (_, i) => (
        <ellipse key={i} cx="100" cy="30" rx="6" ry="22" transform={`rotate(${i * 22.5} 100 100)`} />
      ))}
      {Array.from({ length: 8 }, (_, i) => (
        <ellipse key={'b' + i} cx="100" cy="62" rx="4" ry="14" transform={`rotate(${i * 45 + 22.5} 100 100)`} />
      ))}
    </svg>
  )
}

export default function Events() {
  return (
    <section id="events" className="programme">
      <div className="prog-head">
        <p className="label">Save the dates</p>
        <h2>The Royal Programme</h2>
        <p className="prog-sub">Three celebrations across two days, and we would be honoured to share each one with you.</p>
      </div>

      {EVENTS.map((e, i) => (
        <article key={e.title} className={'prog-item' + (i % 2 ? ' flip' : '')}>
          <div className="prog-art">
            <Mandala />
            <motion.div
              className="prog-arch"
              initial={{ clipPath: 'inset(100% 0 0 0)' }}
              whileInView={{ clipPath: 'inset(0% 0 0 0)' }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1.6, ease: [0.2, 0.7, 0.2, 1] }}
            >
              <img
  src={img(e.photo)}
  alt={e.title + ' moment of Aarav and Meera'}
  loading="eager"
  decoding="async"
  style={{ objectPosition: e.pos }}
/>
            </motion.div>
          </div>

          <motion.div
            className="prog-info"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <span className="prog-day">{e.day}</span>
            <div className="prog-date">
              <b>{e.num}</b>
              <span>{e.month}<br />{e.weekday}</span>
            </div>
            <h3>{e.title}</h3>
            <p className="prog-time">{e.time}</p>
            <p className="prog-note">{e.note}</p>
            <p className="prog-venue"><MapPin size={15} /> {INVITE.venue}, Chennai</p>
            <div className="prog-actions">
              <a href={e.link} target="_blank" rel="noreferrer"><CalendarPlus size={16} /> Add to calendar</a>
              <a href={INVITE.maps} target="_blank" rel="noreferrer"><MapPin size={16} /> Directions</a>
            </div>
          </motion.div>
        </article>
      ))}
    </section>
  )
}