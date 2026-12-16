import { motion } from 'framer-motion'
import { Ornament } from './Ornament'
export default function InvitationMessage() {
  return (<section className="section invite"><motion.div className="invite-card" initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 1 }}>
    <Ornament className="center" /><h2 className="h2">With the Blessings of Our Families</h2>
    <p>With immense joy and the blessings of our beloved families, we invite you to join us as we celebrate the beginning of our beautiful journey together.</p>
    <p>Your presence and blessings would make our special day even more memorable.</p><Ornament className="center" /></motion.div></section>)
}
