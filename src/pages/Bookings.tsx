import { useState } from 'react'
import { Link } from 'react-router-dom'
import { L, useI18n } from '../i18n'
import { propertyBySlug, roomById } from '../data/properties'
import { EXTRAS, buildIcs, cancelBooking, downloadIcs, loadBookings, type Booking } from '../lib/booking'
import { Arrow, PageHero, Reveal, Section } from '../components/ui'

export default function Bookings() {
  const { t, L: tr, fmtMoney, fmtDate } = useI18n()
  const [list, setList] = useState<Booking[]>(() => loadBookings())

  function cancel(ref: string) {
    setList(cancelBooking(ref))
  }

  function addToCalendar(b: Booking) {
    const p = propertyBySlug(b.propertySlug)
    const r = roomById(b.roomId)
    if (!p || !r) return
    downloadIcs(`azal-${b.ref}.ics`, buildIcs(b, tr(p.name), tr(r.name), `${tr(p.name)} — ${tr(p.region)}`))
  }

  return (
    <>
      <PageHero
        image="/img/hero-wellness.webp"
        eyebrow={tr(L('Concierge', 'الكونسيرج'))}
        title={t('booking.myBookings')}
        lead={t('booking.myBookingsLead')}
      />
      <Section>
        {list.length === 0 ? (
          <Reveal className="empty stack gap-16">
            <h2 className="h3">{t('booking.empty')}</h2>
            <p className="muted small">{t('booking.emptyLead')}</p>
            <div className="row" style={{ justifyContent: 'center' }}>
              <Link to="/booking" className="btn btn-primary">{t('cta.book')} <Arrow /></Link>
              <Link to="/stays" className="btn btn-ghost">{t('nav.stays')}</Link>
            </div>
          </Reveal>
        ) : (
          <div className="stack gap-24">
            {list.map((b, i) => {
              const p = propertyBySlug(b.propertySlug)
              const r = roomById(b.roomId)
              if (!p || !r) return null
              const cancelled = b.status === 'cancelled'
              return (
                <Reveal key={b.ref} delay={i * 60}>
                  <div className="panel" style={{ opacity: cancelled ? 0.6 : 1 }}>
                    <div className="booking-layout" style={{ gridTemplateColumns: '1fr 260px' }}>
                      <div className="stack gap-12">
                        <div className="between">
                          <span className="eyebrow">{b.ref}</span>
                          <span className={`chip ${cancelled ? '' : 'on'}`}>{cancelled ? t('booking.cancelledStatus') : t('booking.active')}</span>
                        </div>
                        <h3 className="h2" style={{ fontSize: 'clamp(1.5rem,2.4vw,2rem)' }}>AZAL {tr(p.name)}</h3>
                        <p className="small muted">{tr(r.name)} · {fmtDate(b.checkIn)} → {fmtDate(b.checkOut)}</p>
                        <p className="small muted">{b.adults} {t('booking.adults')}{b.children ? `, ${b.children} ${t('booking.children')}` : ''} · {fmtMoney(b.total)}</p>
                        {b.extras.length > 0 && <p className="tiny muted">{b.extras.map((id) => tr(EXTRAS.find((x) => x.id === id)!.name)).join(' · ')}</p>}
                        <div className="row gap-12" style={{ marginBlockStart: 8 }}>
                          <button className="btn btn-ghost btn-sm" onClick={() => addToCalendar(b)}>{t('cta.downloadIcs')}</button>
                          {!cancelled && <button className="btn btn-ghost btn-sm" onClick={() => cancel(b.ref)}>{t('cta.cancel')}</button>}
                          <Link className="btn btn-ghost btn-sm" to={`/houses/${p.slug}`}>{t('cta.seeHouse')}</Link>
                        </div>
                      </div>
                      <div style={{ borderRadius: 'var(--r-md)', overflow: 'hidden', minHeight: 180 }}>
                        <img src={r.image} alt={tr(r.name)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />
                      </div>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        )}
      </Section>
    </>
  )
}
