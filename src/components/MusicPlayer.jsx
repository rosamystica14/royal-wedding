import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react'
export default function MusicPlayer({ playing, muted, onToggle, onMute }) {
  return (<div className="music"><button onClick={onToggle} aria-label={playing ? 'Pause music' : 'Play music'}>{playing ? <Pause size={16} /> : <Play size={16} />}</button>
    <div className={'wave' + (playing && !muted ? ' on' : '')} aria-hidden="true">{[0, 1, 2, 3].map((i) => <i key={i} style={{ animationDelay: i * 0.15 + 's' }} />)}</div>
    <Music size={14} className="mi" /><button onClick={onMute} aria-label={muted ? 'Unmute' : 'Mute'}>{muted ? <VolumeX size={16} /> : <Volume2 size={16} />}</button></div>)
}
