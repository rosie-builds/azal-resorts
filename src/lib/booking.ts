export type Extra = {
  id: string
  name: { en: string; ar: string }
  desc: { en: string; ar: string }
  price: number
  unit: 'stay' | 'night'
}

export const EXTRAS: Extra[] = [
  {
    id: 'transfer',
    name: { en: 'Private airport transfer', ar: 'نقل خاص من المطار' },
    desc: { en: 'A car and driver, both ways, timed to your flight.', ar: 'سيارة وسائق، ذهابًا وعودة، بتوقيت رحلتك.' },
    price: 140,
    unit: 'stay',
  },
  {
    id: 'spa',
    name: { en: 'Spa journey for two', ar: 'رحلة سبا لشخصين' },
    desc: { en: 'Hammam, massage and a slow tea in the courtyard.', ar: 'حمّام ومساج وشاي على مهل في الفناء.' },
    price: 260,
    unit: 'stay',
  },
  {
    id: 'dinner',
    name: { en: 'Private dinner, set for you', ar: 'عشاء خاص في مكان مختار' },
    desc: { en: 'A table alone: on a dune, a jetty or a rooftop.', ar: 'طاولة لك وحدك: على كثيب أو رصيف أو سطح.' },
    price: 380,
    unit: 'stay',
  },
  {
    id: 'board',
    name: { en: 'Half board', ar: 'نصف إقامة' },
    desc: { en: 'Dinner each evening at the house restaurant.', ar: 'عشاء كل مساء في مطعم البيت.' },
    price: 85,
    unit: 'night',
  },
  {
    id: 'late',
    name: { en: 'Late check-out, 4:00 PM', ar: 'مغادرة متأخرة، 4:00 مساءً' },
    desc: { en: 'Keep the room and the pool for the afternoon.', ar: 'احتفظ بالغرفة والمسبح بعد الظهر.' },
    price: 90,
    unit: 'stay',
  },
]

export type Guest = {
  firstName: string
  lastName: string
  email: string
  phone: string
  country: string
  arrival: string
  requests: string
}

export type Booking = {
  ref: string
  createdAt: string
  propertySlug: string
  roomId: string
  checkIn: string
  checkOut: string
  adults: number
  children: number
  extras: string[]
  guest: Guest
  total: number
  status: 'confirmed' | 'cancelled'
}

const KEY = 'azal.bookings.v1'

export function loadBookings(): Booking[] {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as Booking[]) : []
  } catch {
    return []
  }
}

export function saveBookings(list: Booking[]) {
  try { localStorage.setItem(KEY, JSON.stringify(list)) } catch {}
}

export function addBooking(b: Booking) {
  const list = loadBookings()
  list.unshift(b)
  saveBookings(list)
  return list
}

export function cancelBooking(ref: string) {
  const list = loadBookings().map((b) => (b.ref === ref ? { ...b, status: 'cancelled' as const } : b))
  saveBookings(list)
  return list
}

export function nightsBetween(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0
  const a = new Date(checkIn + 'T12:00:00').getTime()
  const b = new Date(checkOut + 'T12:00:00').getTime()
  const n = Math.round((b - a) / 86400000)
  return Number.isFinite(n) ? n : 0
}

export function quote(rate: number, nights: number, extraIds: string[]) {
  const perStay = extraIds
    .map((id) => EXTRAS.find((e) => e.id === id))
    .filter((e): e is Extra => Boolean(e))
    .reduce((sum, e) => sum + (e.unit === 'stay' ? e.price : e.price * nights), 0)
  const room = rate * nights
  const subtotal = room + perStay
  const taxes = Math.round(subtotal * 0.12)
  return { room, extrasTotal: perStay, subtotal, taxes, total: subtotal + taxes }
}

export function makeReference(): string {
  const alphabet = 'ACDEFGHJKLMNPQRSTUVWXYZ23456789'
  let s = ''
  for (let i = 0; i < 6; i++) s += alphabet[Math.floor(Math.random() * alphabet.length)]
  return `AZL-${s}`
}

function icsDate(iso: string) {
  return iso.replace(/-/g, '')
}

function esc(s: string) {
  return s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n')
}

export function buildIcs(b: Booking, propertyName: string, roomName: string, location: string): string {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//AZAL Resorts//Stay//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${b.ref}@azal.example`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${icsDate(b.checkIn)}`,
    `DTEND;VALUE=DATE:${icsDate(b.checkOut)}`,
    `SUMMARY:${esc(`AZAL ${propertyName} — ${roomName}`)}`,
    `LOCATION:${esc(location)}`,
    `DESCRIPTION:${esc(
      `Reservation ${b.ref}\n${roomName}, ${propertyName}\nCheck-in from 3:00 PM, check-out by 12:00 PM\nGuests: ${b.adults} adults${b.children ? `, ${b.children} children` : ''}\nReference: ${b.ref}`
    )}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ]
  return lines.join('\r\n')
}

export function downloadIcs(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  setTimeout(() => URL.revokeObjectURL(url), 1500)
}

export function todayISO(offsetDays = 0): string {
  const d = new Date()
  d.setDate(d.getDate() + offsetDays)
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}
