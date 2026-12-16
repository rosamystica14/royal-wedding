export function Ornament({ className = '' }) {
  return (<svg className={'orn ' + className} viewBox="0 0 240 24" aria-hidden="true">
    <line x1="0" y1="12" x2="96" y2="12" /><line x1="144" y1="12" x2="240" y2="12" />
    <g transform="translate(120 12)">{[0, 45, 90, 135].map((a) => <ellipse key={a} rx="3.2" ry="9" transform={`rotate(${a})`} />)}<circle r="2" className="fill" /></g>
    <path d="M100 12l-5-3v6zM140 12l5-3v6z" className="fill" /></svg>)
}
export function Reveal({ children, delay = 0 }) { return children }
