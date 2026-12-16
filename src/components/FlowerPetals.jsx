import { useMemo } from 'react'
export default function FlowerPetals({ count = 16 }) {
  const petals = useMemo(() => Array.from({ length: count }, (_, i) => ({ id: i, left: Math.random() * 100, size: 9 + Math.random() * 14,
    dur: 14 + Math.random() * 14, delay: -Math.random() * 26, drift: (Math.random() - 0.5) * 220, jasmine: i % 3 === 0, spin: 180 + Math.random() * 540 })), [count])
  return (<div className="petals" aria-hidden="true">{petals.map((p) => (
    <span key={p.id} className={'petal' + (p.jasmine ? ' jasmine' : '')}
      style={{ left: p.left + '%', width: p.size, height: p.size * (p.jasmine ? 1.5 : 1.25), animationDuration: p.dur + 's', animationDelay: p.delay + 's', '--drift': p.drift + 'px', '--spin': p.spin + 'deg' }} />))}</div>)
}
