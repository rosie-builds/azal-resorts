import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useI18n } from '../i18n'
import type { Property, Room } from '../data/properties'
import { roomsByProperty } from '../data/properties'
import type { Offer, JournalPost, Experience } from '../data/site'

export function Reveal({ children, className = '', delay = 0, as = 'div' }: { children: ReactNode; className?: string; delay?: number; as?: 'div' | 'section' | 'li' | 'article' | 'figure' }) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') { setSeen(true); return }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const Tag = as as any
  return (
    <Tag ref={ref} className={`reveal ${seen ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  )
}

export function Section({ children, id, className = '', tight = false }: { children: ReactNode; id?: string; className?: string; tight?: boolean }) {
  return (
    <section id={id} className={`${tight ? 'section-tight' : 'section'} ${className}`}>
      <div className="container">{children}</div>
    </section>
  )
}

export function SectionHead({
  eyebrow, title, lead, action, center = false, className = '',
}: { eyebrow?: string; title: string; lead?: string; action?: ReactNode; center?: boolean; className?: string }) {
  return (
    <Reveal className={className}>
      <div className={`stack gap-16 ${center ? 'center' : ''}`} style={{ alignItems: center ? 'center' : undefined }}>
        <div className="between" style={{ alignItems: 'flex-end' }}>
          <div className="stack gap-12">
            {eyebrow && <span className="eyebrow">{eyebrow}</span>}
            <h2 className="h2 measure">{title}</h2>
          </div>
          {action && <div className="row" style={{ paddingBottom: 4 }}>{action}</div>}
        </div>
        {lead && <p className={`lede measure ${center ? 'center' : ''}`}>{lead}</p>}
      </div>
    </Reveal>
  )
}

export function Arrow({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" style={{ transform: 'var(--arrow-flip, none)' }}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  )
}

export function PropertyCard({ p, delay = 0 }: { p: Property; delay?: number }) {
  const { t, L, fmtMoney } = useI18n()
  const rooms = roomsByProperty(p.slug)
  const from = Math.min(...rooms.map((r) => r.rate))
  return (
    <Reveal delay={delay} as="article">
      <Link to={`/houses/${p.slug}`} className="card" aria-label={L(p.name)}>
        <div className="card-media">
          <span className="badge">{L(p.kicker)}</span>
          <img src={p.card} alt={L(p.name)} loading="lazy" />
        </div>
        <div className="card-body">
          <span className="eyebrow">{L(p.region)}</span>
          <h3 className="h3">{L(p.name)}</h3>
          <p className="small muted">{L(p.tagline)}</p>
          <div className="card-foot">
            <span className="price">{fmtMoney(from)} <small>{t('label.night')}</small></span>
            <span className="link-arrow">{t('cta.seeHouse')} <Arrow /></span>
          </div>
        </div>
      </Link>
    </Reveal>
  )
}

export function RoomCard({ room, delay = 0, showHouse = false }: { room: Room; delay?: number; showHouse?: boolean }) {
  const { t, L, fmtMoney } = useI18n()
  const p = { slug: room.property }
  return (
    <Reveal delay={delay} as="article">
      <div className="card">
        <Link to={`/booking?room=${room.id}`} className="card-media" tabIndex={-1} aria-hidden="true">
          <img src={room.image} alt={L(room.name)} loading="lazy" />
        </Link>
        <div className="card-body">
          <div className="between">
            <h3 className="h3">{L(room.name)}</h3>
            <span className="price">{fmtMoney(room.rate)}</span>
          </div>
          <div className="card-meta">
            <span>{room.size} m²</span>
            <span>{L(room.beds)}</span>
            <span>{room.guests} {room.guests > 1 ? t('label.guests') : t('label.guest')}</span>
          </div>
          <p className="small muted">{L(room.desc)}</p>
          <div className="room-amen">
            {room.amenities.slice(0, 3).map((a, i) => <span key={i} className="chip">{L(a)}</span>)}
          </div>
          <div className="card-foot">
            <span className="tiny muted">{L(room.view)}</span>
            <Link className="link-arrow" to={`/booking?room=${room.id}`}>{t('cta.book')} <Arrow /></Link>
          </div>
        </div>
      </div>
    </Reveal>
  )
}

export function OfferCard({ offer, delay = 0 }: { offer: Offer; delay?: number }) {
  const { t, L, fmtMoney } = useI18n()
  return (
    <Reveal delay={delay} as="article">
      <div className="card">
        <div className="card-media">
          <span className="badge solid">{L(offer.kicker)}</span>
          <img src={offer.image} alt={L(offer.title)} loading="lazy" />
        </div>
        <div className="card-body">
          <h3 className="h3">{L(offer.title)}</h3>
          <p className="small muted">{L(offer.desc)}</p>
          <ul className="stack gap-8" style={{ marginBlock: 6 }}>
            {offer.includes.map((inc, i) => (
              <li key={i} className="row small" style={{ gap: 8 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
                <span>{L(inc)}</span>
              </li>
            ))}
          </ul>
          <div className="card-foot">
            <span className="tiny muted">{L(offer.until)}</span>
            <Link className="link-arrow" to={`/booking?house=${offer.houses[0]}`}>{t('cta.book')} <Arrow /></Link>
          </div>
        </div>
      </div>
    </Reveal>
  )
}

export function JournalCard({ post, delay = 0 }: { post: JournalPost; delay?: number }) {
  const { t, L, fmtDate } = useI18n()
  return (
    <Reveal delay={delay} as="article">
      <Link to={`/journal/${post.slug}`} className="card">
        <div className="card-media">
          <span className="badge">{L(post.category)}</span>
          <img src={post.image} alt={L(post.title)} loading="lazy" />
        </div>
        <div className="card-body">
          <span className="eyebrow">{fmtDate(post.date, { month: 'long', year: 'numeric' })}</span>
          <h3 className="h3">{L(post.title)}</h3>
          <p className="small muted">{L(post.excerpt)}</p>
          <div className="card-foot">
            <span className="link-arrow">{t('cta.readMore')} <Arrow /></span>
          </div>
        </div>
      </Link>
    </Reveal>
  )
}

export function ExperienceCard({ x, delay = 0 }: { x: Experience; delay?: number }) {
  const { t, L, fmtMoney } = useI18n()
  return (
    <Reveal delay={delay} as="article">
      <div className="card">
        <div className="card-media tall">
          <img src={x.image} alt={L(x.title)} loading="lazy" />
          {x.price === null && <span className="badge">{t('label.included')}</span>}
        </div>
        <div className="card-body">
          <h3 className="h3">{L(x.title)}</h3>
          <span className="card-meta"><span>{L(x.time)}</span></span>
          <p className="small muted">{L(x.desc)}</p>
          <div className="card-foot">
            <span className="price">{x.price === null ? t('label.included') : fmtMoney(x.price)}</span>
            <Link className="link-arrow" to={`/booking?house=${x.property}`}>{t('cta.book')} <Arrow /></Link>
          </div>
        </div>
      </div>
    </Reveal>
  )
}

export function PageHero({ image, eyebrow, title, lead, children, tall = false }: { image: string; eyebrow: string; title: string; lead?: string; children?: ReactNode; tall?: boolean }) {
  return (
    <header className="hero page-hero" style={{ minHeight: tall ? 'min(86svh, 760px)' : 'min(66svh, 560px)' }}>
      <div className="hero-media"><img src={image} alt="" /></div>
      <div className="hero-inner">
        <div className="container stack gap-16">
          <span className="eyebrow anim" style={{ ['--d' as any]: '0.05s' }}>{eyebrow}</span>
          <h1 className="display-2 anim" style={{ ['--d' as any]: '0.15s' }}>{title}</h1>
          {lead && <p className="hero-sub anim" style={{ ['--d' as any]: '0.28s' }}>{lead}</p>}
          {children && <div className="row anim" style={{ ['--d' as any]: '0.4s', marginBlockStart: 8 }}>{children}</div>}
        </div>
      </div>
    </header>
  )
}

export function Toast({ message, onDone }: { message: string; onDone: () => void }) {
  useEffect(() => {
    const id = setTimeout(onDone, 3800)
    return () => clearTimeout(id)
  }, [message, onDone])
  return <div className="toast" role="status">{message}</div>
}
