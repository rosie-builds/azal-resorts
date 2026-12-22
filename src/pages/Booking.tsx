import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { L, useI18n } from '../i18n'
import { PROPERTIES, ROOMS, propertyBySlug, roomById } from '../data/properties'
import {
  EXTRAS, addBooking, buildIcs, downloadIcs, makeReference, nightsBetween, quote, todayISO, type Guest,
} from '../lib/booking'
import { Arrow, PageHero, Reveal, Section } from '../components/ui'

const STEPS = ['booking.step1', 'booking.step2', 'booking.step3', 'booking.step4', 'booking.step5']

export default function Booking() {
  const { t, L: tr, fmtMoney, fmtDate } = useI18n()
  const [params] = useSearchParams()

  const initialHouse = params.get('house') && propertyBySlug(params.get('house')!) ? params.get('house')! : 'qamar'
  const initialRoom = params.get('room') && roomById(params.get('room')!) ? params.get('room')! : ''

  const [step, setStep] = useState(1)
  const [house, setHouse] = useState(initialHouse)
  const [roomId, setRoomId] = useState(initialRoom)
  const [checkIn, setCheckIn] = useState(todayISO(14))
  const [checkOut, setCheckOut] = useState(todayISO(17))
  const [adults, setAdults] = useState(2)
  const [children, setChildren] = useState(0)
  const [extras, setExtras] = useState<string[]>([])
  const [guest, setGuest] = useState<Guest>({ firstName: '', lastName: '', email: '', phone: '', country: '', arrival: '', requests: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [confirmed, setConfirmed] = useState<{ ref: string; total: number } | null>(null)

  const nights = nightsBetween(checkIn, checkOut)
  const room = roomById(roomId)
  const property = propertyBySlug(house)
  const houseRooms = ROOMS.filter((r) => r.property === house)
  const q = quote(room?.rate ?? 0, nights, extras)
  const guests = adults + children

  const canStep1 = Boolean(checkIn && checkOut && nights > 0 && checkIn >= todayISO())

  const stepLabels = STEPS.map((k) => t(k))

  function toggleExtra(id: string) {
    setExtras((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  function next() {
    const e: Record<string, string> = {}
    if (step === 1) {
      if (!canStep1) e.dates = t('booking.invalidDates')
    }
    if (step === 2) {
      if (!room) e.room = t('booking.noRoom')
    }
    if (step === 4) {
      if (!guest.firstName.trim()) e.firstName = t('booking.required')
      if (!guest.lastName.trim()) e.lastName = t('booking.required')
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guest.email)) e.email = t('booking.invalidEmail')
      if (!guest.country.trim()) e.country = t('booking.required')
    }
    setErrors(e)
    if (Object.keys(e).length === 0) setStep((s) => Math.min(5, s + 1))
  }

  function confirm() {
    if (!room || !property) return
    const ref = makeReference()
    addBooking({
      ref, createdAt: new Date().toISOString(), propertySlug: property.slug, roomId: room.id,
      checkIn, checkOut, adults, children, extras, guest, total: q.total, status: 'confirmed',
    })
    setConfirmed({ ref, total: q.total })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const ics = useMemo(() => {
    if (!confirmed || !room || !property) return ''
    return buildIcs(
      {
        ref: confirmed.ref, createdAt: new Date().toISOString(), propertySlug: property.slug, roomId: room.id,
        checkIn, checkOut, adults, children, extras, guest, total: confirmed.total, status: 'confirmed',
      },
      tr(property.name), tr(room.name), `${tr(property.name)} — ${tr(property.region)}`
    )
  }, [confirmed, room, property, checkIn, checkOut, adults, children, extras, guest, tr])

  if (confirmed && room && property) {
    return (
      <>
        <PageHero
          image={property.hero}
          eyebrow={tr(L('Reservation saved', 'تم حفظ الحجز'))}
          title={tr(L('Your stay is reserved', 'تم حفظ إقامتك'))}
          lead={tr(L('A confirmation is on its way. Keep this reference — the concierge will ask for it.', 'التأكيد في طريقه إليك. احتفظ بهذا الرقم — سيطلبه الكونسيرج.'))}
        />
        <Section>
          <div className="booking-layout">
            <Reveal className="stack gap-24">
              <div className="panel stack gap-16">
                <span className="eyebrow">{t('booking.ref')}</span>
                <div className="confirm-ref">{confirmed.ref}</div>
                <div className="summary-row"><span className="k">{t('booking.house')}</span><span>AZAL {tr(property.name)}</span></div>
                <div className="summary-row"><span className="k">{t('label.stay')}</span><span>{tr(room.name)}</span></div>
                <div className="summary-row"><span className="k">{t('booking.checkIn')}</span><span>{fmtDate(checkIn)} · {t('booking.checkInTime')}</span></div>
                <div className="summary-row"><span className="k">{t('booking.checkOut')}</span><span>{fmtDate(checkOut)} · {t('booking.checkOutTime')}</span></div>
                <div className="summary-row"><span className="k">{t('label.guests')}</span><span>{adults} {t('booking.adults')}{children ? `, ${children} ${t('booking.children')}` : ''}</span></div>
                <div className="summary-total"><span className="eyebrow">{t('label.total')}</span><span className="price">{fmtMoney(confirmed.total)}</span></div>
              </div>
              <div className="row gap-12">
                <button className="btn btn-primary" onClick={() => downloadIcs(`azal-${confirmed.ref}.ics`, ics)}>{t('cta.downloadIcs')}</button>
                <Link to="/bookings" className="btn btn-ghost">{t('booking.myBookings')}</Link>
                <button className="btn btn-ghost" onClick={() => { setConfirmed(null); setStep(1); setRoomId(''); setExtras([]) }}>{t('cta.bookAnother')}</button>
              </div>
            </Reveal>
            <Reveal delay={100} className="sticky-side">
              <div className="panel stack gap-12">
                <span className="eyebrow">{t('booking.confirmNote')}</span>
                <p className="small muted">{t('booking.policy')}</p>
                <hr className="rule" />
                <span className="tiny muted">{t('footer.fiction')}</span>
              </div>
            </Reveal>
          </div>
        </Section>
      </>
    )
  }

  return (
    <>
      <PageHero
        image="/img/hero-home.webp"
        eyebrow={tr(L('Reservations', 'الحجوزات'))}
        title={t('booking.title')}
        lead={t('booking.lead')}
      />
      <Section>
        <div className="booking-layout">
          <div className="stack gap-24">
            <div className="steps" role="list" aria-label={t('booking.title')}>
              {stepLabels.map((label, i) => {
                const n = i + 1
                const state = n === step ? 'active' : n < step ? 'done' : ''
                return (
                  <button key={label} role="listitem" className={`step ${state}`} onClick={() => n < step && setStep(n)} type="button" disabled={n > step}>
                    <i>{n < step ? '✓' : n}</i><span>{label}</span>
                  </button>
                )
              })}
            </div>

            {step === 1 && (
              <Reveal className="panel stack gap-24">
                <h2 className="h3">{t('booking.chooseHouse')}</h2>
                <div className="grid g2">
                  {PROPERTIES.map((p) => (
                    <button
                      key={p.slug}
                      type="button"
                      className={`option-card ${house === p.slug ? 'selected' : ''}`}
                      onClick={() => { setHouse(p.slug); setRoomId('') }}
                      aria-pressed={house === p.slug}
                    >
                      <img src={p.card} alt="" loading="lazy" />
                      <span className="stack gap-8">
                        <strong>{tr(p.name)}</strong>
                        <span className="tiny muted">{tr(p.region)}</span>
                        <span className="tiny muted">{tr(p.kicker)}</span>
                      </span>
                      <span className="option-check">{house === p.slug ? '✓' : ''}</span>
                    </button>
                  ))}
                </div>
                <hr className="rule" />
                <div className="form-grid">
                  <div className="field">
                    <label className="label" htmlFor="checkin">{t('booking.checkIn')}</label>
                    <input id="checkin" className="input" type="date" value={checkIn} min={todayISO()} onChange={(e) => setCheckIn(e.target.value)} />
                  </div>
                  <div className="field">
                    <label className="label" htmlFor="checkout">{t('booking.checkOut')}</label>
                    <input id="checkout" className="input" type="date" value={checkOut} min={checkIn} onChange={(e) => setCheckOut(e.target.value)} />
                  </div>
                  <div className="field">
                    <span className="label">{t('booking.adults')}</span>
                    <div className="stepper">
                      <button type="button" onClick={() => setAdults((v) => Math.max(1, v - 1))} aria-label="minus">−</button>
                      <span aria-live="polite">{adults}</span>
                      <button type="button" onClick={() => setAdults((v) => Math.min(6, v + 1))} aria-label="plus">+</button>
                    </div>
                  </div>
                  <div className="field">
                    <span className="label">{t('booking.children')}</span>
                    <div className="stepper">
                      <button type="button" onClick={() => setChildren((v) => Math.max(0, v - 1))} aria-label="minus">−</button>
                      <span aria-live="polite">{children}</span>
                      <button type="button" onClick={() => setChildren((v) => Math.min(4, v + 1))} aria-label="plus">+</button>
                    </div>
                  </div>
                </div>
                {errors.dates && <p className="err">{errors.dates}</p>}
                {nights > 0 && <p className="hint">{nights} {nights > 1 ? t('label.nights') : t('label.nightOne')}</p>}
              </Reveal>
            )}

            {step === 2 && (
              <Reveal className="panel stack gap-16">
                <div className="between">
                  <h2 className="h3">{t('booking.chooseRoom')}</h2>
                  <span className="hint">{nights} {nights > 1 ? t('label.nights') : t('label.nightOne')}</span>
                </div>
                {houseRooms.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    className={`option-card ${roomId === r.id ? 'selected' : ''}`}
                    onClick={() => setRoomId(r.id)}
                    aria-pressed={roomId === r.id}
                  >
                    <img src={r.image} alt="" loading="lazy" />
                    <span className="stack gap-8" style={{ flex: 1 }}>
                      <strong>{tr(r.name)}</strong>
                      <span className="card-meta">
                        <span>{r.size} m²</span><span>{tr(r.beds)}</span><span>{t('label.upTo')} {r.guests}</span>
                      </span>
                      <span className="tiny muted">{tr(r.desc)}</span>
                      <span className="small"><strong>{fmtMoney(r.rate)}</strong> {t('label.night')} · {fmtMoney(r.rate * nights)} {t('label.total')}</span>
                    </span>
                    <span className="option-check">{roomId === r.id ? '✓' : ''}</span>
                  </button>
                ))}
                {room && guests > room.guests && (
                  <p className="err">{tr(L(`This room sleeps ${room.guests}. Choose a larger room or reduce guests.`, `هذه الغرفة تتسع لـ${room.guests}. اختر غرفة أكبر أو قلّل الضيوف.`))}</p>
                )}
                {errors.room && <p className="err">{errors.room}</p>}
              </Reveal>
            )}

            {step === 3 && (
              <Reveal className="panel stack gap-16">
                <h2 className="h3">{t('booking.chooseExtras')}</h2>
                <p className="hint">{t('booking.extrasHint')}</p>
                {EXTRAS.map((x) => {
                  const on = extras.includes(x.id)
                  return (
                    <button key={x.id} type="button" className={`option-card ${on ? 'selected' : ''}`} onClick={() => toggleExtra(x.id)} aria-pressed={on}>
                      <span className="stack gap-8" style={{ flex: 1 }}>
                        <strong>{tr(x.name)}</strong>
                        <span className="tiny muted">{tr(x.desc)}</span>
                      </span>
                      <span className="stack gap-8" style={{ alignItems: 'flex-end' }}>
                        <span className="small"><strong>{fmtMoney(x.price)}</strong></span>
                        <span className="tiny muted">{x.unit === 'night' ? t('label.perNight') : t('label.perStay')}</span>
                      </span>
                      <span className="option-check">{on ? '✓' : ''}</span>
                    </button>
                  )
                })}
              </Reveal>
            )}

            {step === 4 && (
              <Reveal className="panel stack gap-16">
                <h2 className="h3">{t('booking.details')}</h2>
                <div className="form-grid">
                  <div className="field">
                    <label className="label" htmlFor="fn">{t('booking.firstName')}</label>
                    <input id="fn" className={`input ${errors.firstName ? 'error' : ''}`} value={guest.firstName} onChange={(e) => setGuest({ ...guest, firstName: e.target.value })} autoComplete="given-name" />
                    {errors.firstName && <span className="err">{errors.firstName}</span>}
                  </div>
                  <div className="field">
                    <label className="label" htmlFor="ln">{t('booking.lastName')}</label>
                    <input id="ln" className={`input ${errors.lastName ? 'error' : ''}`} value={guest.lastName} onChange={(e) => setGuest({ ...guest, lastName: e.target.value })} autoComplete="family-name" />
                    {errors.lastName && <span className="err">{errors.lastName}</span>}
                  </div>
                  <div className="field">
                    <label className="label" htmlFor="em">{t('booking.email')}</label>
                    <input id="em" className={`input ${errors.email ? 'error' : ''}`} type="email" value={guest.email} onChange={(e) => setGuest({ ...guest, email: e.target.value })} autoComplete="email" />
                    {errors.email && <span className="err">{errors.email}</span>}
                  </div>
                  <div className="field">
                    <label className="label" htmlFor="ph">{t('booking.phone')}</label>
                    <input id="ph" className="input" type="tel" value={guest.phone} onChange={(e) => setGuest({ ...guest, phone: e.target.value })} autoComplete="tel" />
                  </div>
                  <div className="field">
                    <label className="label" htmlFor="co">{t('booking.country')}</label>
                    <input id="co" className={`input ${errors.country ? 'error' : ''}`} value={guest.country} onChange={(e) => setGuest({ ...guest, country: e.target.value })} autoComplete="country-name" />
                    {errors.country && <span className="err">{errors.country}</span>}
                  </div>
                  <div className="field">
                    <label className="label" htmlFor="ar">{t('booking.arrivalTime')}</label>
                    <select id="ar" className="input" value={guest.arrival} onChange={(e) => setGuest({ ...guest, arrival: e.target.value })}>
                      <option value="">—</option>
                      <option value="before-15">Before 3:00 PM</option>
                      <option value="15-18">3:00 – 6:00 PM</option>
                      <option value="18-21">6:00 – 9:00 PM</option>
                      <option value="late">After 9:00 PM</option>
                    </select>
                  </div>
                  <div className="field full">
                    <label className="label" htmlFor="rq">{t('booking.requests')}</label>
                    <textarea id="rq" className="input" value={guest.requests} onChange={(e) => setGuest({ ...guest, requests: e.target.value })} placeholder={t('booking.requestsHint')} />
                  </div>
                </div>
              </Reveal>
            )}

            {step === 5 && room && property && (
              <Reveal className="panel stack gap-16">
                <h2 className="h3">{t('booking.summary')}</h2>
                <div className="summary-row"><span className="k">{t('booking.house')}</span><span>AZAL {tr(property.name)} — {tr(property.region)}</span></div>
                <div className="summary-row"><span className="k">{t('label.stay')}</span><span>{tr(room.name)} · {room.size} m² · {tr(room.beds)}</span></div>
                <div className="summary-row"><span className="k">{t('booking.checkIn')}</span><span>{fmtDate(checkIn)} · {t('booking.checkInTime')}</span></div>
                <div className="summary-row"><span className="k">{t('booking.checkOut')}</span><span>{fmtDate(checkOut)} · {t('booking.checkOutTime')}</span></div>
                <div className="summary-row"><span className="k">{t('label.guests')}</span><span>{adults} {t('booking.adults')}{children ? `, ${children} ${t('booking.children')}` : ''}</span></div>
                <div className="summary-row"><span className="k">{t('label.extras')}</span><span>{extras.length ? extras.map((id) => tr(EXTRAS.find((x) => x.id === id)!.name)).join(' · ') : t('common.none')}</span></div>
                <div className="summary-row"><span className="k">{t('form.name')}</span><span>{guest.firstName} {guest.lastName} · {guest.email}</span></div>
                {guest.requests && <div className="summary-row"><span className="k">{t('booking.requests')}</span><span className="small">{guest.requests}</span></div>}
                <div className="summary-row"><span className="k">{t('booking.roomRate')}</span><span>{fmtMoney(room.rate)} × {nights}</span></div>
                <div className="summary-row"><span className="k">{t('label.taxes')}</span><span>{fmtMoney(q.taxes)}</span></div>
                <div className="summary-total"><span className="eyebrow">{t('label.total')}</span><span className="price">{fmtMoney(q.total)}</span></div>
                <p className="tiny muted">{t('booking.confirmNote')}</p>
              </Reveal>
            )}

            <div className="row gap-12" style={{ justifyContent: 'space-between' }}>
              <button className="btn btn-ghost" type="button" onClick={() => setStep((s) => Math.max(1, s - 1))} disabled={step === 1}>{t('cta.back')}</button>
              {step < 5
                ? <button className="btn btn-primary" type="button" onClick={next} disabled={step === 1 && !canStep1}>{t('cta.continue')} <Arrow /></button>
                : <button className="btn btn-primary" type="button" onClick={confirm} disabled={!room}>{t('cta.confirm')} <Arrow /></button>}
            </div>
          </div>

          <aside className="sticky-side stack gap-16">
            <div className="panel stack gap-8">
              <span className="eyebrow">{t('booking.summary')}</span>
              {property && <div className="summary-row"><span className="k">{t('booking.house')}</span><span>AZAL {tr(property.name)}</span></div>}
              <div className="summary-row"><span className="k">{t('label.dates')}</span><span>{fmtDate(checkIn, { day: 'numeric', month: 'short' })} → {fmtDate(checkOut, { day: 'numeric', month: 'short' })}</span></div>
              <div className="summary-row"><span className="k">{t('booking.stayLength')}</span><span>{nights} {nights === 1 ? t('label.nightOne') : t('label.nights')}</span></div>
              <div className="summary-row"><span className="k">{t('label.guests')}</span><span>{guests}</span></div>
              {room && <div className="summary-row"><span className="k">{t('label.stay')}</span><span>{tr(room.name)}</span></div>}
              {room && <div className="summary-row"><span className="k">{t('booking.roomRate')}</span><span>{fmtMoney(room.rate * nights)}</span></div>}
              {q.extrasTotal > 0 && <div className="summary-row"><span className="k">{t('label.extras')}</span><span>{fmtMoney(q.extrasTotal)}</span></div>}
              {room && <div className="summary-row"><span className="k">{t('label.taxes')}</span><span>{fmtMoney(q.taxes)}</span></div>}
              <div className="summary-total"><span className="eyebrow">{t('label.total')}</span><span className="price">{room ? fmtMoney(q.total) : '—'}</span></div>
              <p className="tiny muted" style={{ marginBlockStart: 8 }}>{t('booking.policy')}</p>
            </div>
          </aside>
        </div>
      </Section>
    </>
  )
}
