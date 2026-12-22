import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useI18n } from '../i18n'
import { PROPERTIES } from '../data/properties'
import { Toast } from './ui'

const NAV = [
  { to: '/houses', key: 'nav.houses' },
  { to: '/stays', key: 'nav.stays' },
  { to: '/experiences', key: 'nav.experiences' },
  { to: '/dining', key: 'nav.dining' },
  { to: '/wellness', key: 'nav.wellness' },
  { to: '/weddings', key: 'nav.weddings' },
  { to: '/offers', key: 'nav.offers' },
  { to: '/journal', key: 'nav.journal' },
]

function SunIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2v2.4M12 19.6V22M2 12h2.4M19.6 12H22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M19.1 4.9l-1.7 1.7M6.6 17.4l-1.7 1.7" />
    </svg>
  )
}
function MoonIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M20.5 14.2A8.6 8.6 0 0 1 9.8 3.5 8.7 8.7 0 1 0 20.5 14.2Z" />
    </svg>
  )
}

export function Header() {
  const { t, lang, toggleLang, theme, toggleTheme } = useI18n()
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const loc = useLocation()

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [loc.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <header className={`site-header ${solid || open ? 'is-solid' : 'on-hero'} ${open ? 'is-open' : ''}`}>
        <div className="container nav">
          <Link to="/" className="brand" aria-label="AZAL">
            <span className="brand-mark">A</span>
            <span>AZAL</span>
          </Link>
          <nav className="nav-links" aria-label="Main">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} className={({ isActive }) => (isActive ? 'active' : '')}>{t(n.key)}</NavLink>
            ))}
          </nav>
          <div className="nav-actions">
            <button className="icon-btn lang-btn" onClick={toggleLang} aria-label={t('lang.other')}>{lang === 'en' ? 'العربية' : 'EN'}</button>
            <button className="icon-btn" onClick={toggleTheme} aria-label={theme === 'light' ? t('theme.dark') : t('theme.light')}>
              {theme === 'light' ? <MoonIcon /> : <SunIcon />}
            </button>
            <Link to="/booking" className="btn btn-primary btn-sm" style={{ display: 'inline-flex' }}>{t('nav.book')}</Link>
            <button className="icon-btn menu-btn" onClick={() => setOpen(true)} aria-label={t('nav.menu')} aria-expanded={open}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M3 7h18M3 12h18M3 17h18" /></svg>
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="drawer" role="dialog" aria-modal="true" aria-label={t('nav.menu')}>
          <div className="container">
            <div className="drawer-head">
              <Link to="/" className="brand"><span className="brand-mark">A</span><span>AZAL</span></Link>
              <button className="icon-btn" onClick={() => setOpen(false)} aria-label={t('nav.close')}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
              </button>
            </div>
            <nav aria-label="Mobile">
              {NAV.concat([{ to: '/gallery', key: 'nav.gallery' }, { to: '/contact', key: 'nav.contact' }, { to: '/bookings', key: 'booking.myBookings' }]).map((n) => (
                <Link key={n.to} to={n.to} onClick={() => setOpen(false)}>
                  {t(n.key)}<span>→</span>
                </Link>
              ))}
            </nav>
            <div className="drawer-foot stack gap-16">
              <Link to="/booking" className="btn btn-primary btn-block">{t('nav.book')}</Link>
              <div className="row">
                <button className="icon-btn lang-btn" onClick={toggleLang}>{lang === 'en' ? 'العربية' : 'English'}</button>
                <button className="icon-btn" onClick={toggleTheme} aria-label="theme">{theme === 'light' ? <MoonIcon /> : <SunIcon />}</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export function Footer() {
  const { t, L } = useI18n()
  const [toast, setToast] = useState('')
  const [email, setEmail] = useState('')

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="stack gap-16">
            <Link to="/" className="brand"><span className="brand-mark">A</span><span>AZAL</span></Link>
            <p className="fiction-note">{t('footer.fiction')}</p>
            <div>
              <span className="eyebrow">{t('form.newsletter')}</span>
              <form
                className="newsletter"
                onSubmit={(e) => {
                  e.preventDefault()
                  if (!email.includes('@')) return
                  setToast(t('form.subscribed'))
                  setEmail('')
                }}
              >
                <input className="input" type="email" required placeholder="you@example.com" aria-label={t('form.email')} value={email} onChange={(e) => setEmail(e.target.value)} />
                <button className="btn btn-primary btn-sm" type="submit">{t('cta.subscribe')}</button>
              </form>
            </div>
          </div>

          <div>
            <h4>{t('footer.houses')}</h4>
            {PROPERTIES.map((p) => (
              <Link key={p.slug} to={`/houses/${p.slug}`}>{L(p.name)} — {L(p.region)}</Link>
            ))}
          </div>

          <div>
            <h4>{t('footer.explore')}</h4>
            <Link to="/stays">{t('nav.stays')}</Link>
            <Link to="/experiences">{t('nav.experiences')}</Link>
            <Link to="/dining">{t('nav.dining')}</Link>
            <Link to="/wellness">{t('nav.wellness')}</Link>
            <Link to="/weddings">{t('nav.weddings')}</Link>
            <Link to="/offers">{t('nav.offers')}</Link>
            <Link to="/gallery">{t('nav.gallery')}</Link>
            <Link to="/journal">{t('nav.journal')}</Link>
          </div>

          <div>
            <h4>{t('footer.group')}</h4>
            <Link to="/contact">{t('nav.contact')}</Link>
            <Link to="/bookings">{t('booking.myBookings')}</Link>
            <Link to="/booking">{t('nav.book')}</Link>
            <span className="tiny muted" style={{ display: 'block', marginBlockStart: 14 }}>{t('footer.concierge')}</span>
            <span className="tiny muted">concierge@azal.example</span>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{t('footer.rights')}</span>
          <span className="tiny">{t('booking.checkInTime')} · {t('booking.checkOutTime')}</span>
        </div>
      </div>
      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </footer>
  )
}
