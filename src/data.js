// Every photo is found by its number prefix (e.g. '01_burgundy'), so file names after the prefix can change freely.
const m = import.meta.glob('./assets/images/wedding/*.{jpg,png}', { eager: true, import: 'default' })
export const img = (n) => {
  const hit = Object.entries(m).find(([k]) => k.includes(n))
  if (!hit) throw new Error('Photo not found: ' + n)
  return hit[1]
}

export const INVITE = {
  bride: 'Meera',
  groom: 'Aarav',
  date: new Date('2027-02-15T09:00:00+05:30'),
  venue: 'The Royal Palace Gardens',
  address: 'Chennai, Tamil Nadu, India',
  maps: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('The Royal Palace Gardens, Chennai, Tamil Nadu, India'),
}

const g = (file) => ({ file, src: img(file), title: file.slice(3).replace(/_/g, ' ') })

// Gallery order = carousel order. All 14 repaired photographs.
export const GALLERY = [
  '01_burgundy', '11_ivory', '06_burgundy', '02_burgundy', '12_ivory',
  '03_burgundy', '13_ivory', '07_burgundy', '14_ivory', '04_burgundy',
  '15_ivory', '05_burgundy', '16_ivory', '17_ivory',
].map(g)