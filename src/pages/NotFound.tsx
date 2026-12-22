import { Link } from 'react-router-dom'
import { L, useI18n } from '../i18n'

export default function NotFound() {
  const { L: tr, t } = useI18n()
  return (
    <section className="section" style={{ paddingBlockStart: 'calc(var(--header-h) + 90px)' }}>
      <div className="container stack gap-24 center" style={{ alignItems: 'center' }}>
        <span className="eyebrow">404</span>
        <h1 className="display-2">{tr(L('This page has gone to another house', 'هذه الصفحة انتقلت إلى بيت آخر'))}</h1>
        <p className="lede measure">{tr(L('The link you followed does not exist. Try the four houses, or start a reservation.', 'الرابط الذي تبعته غير موجود. جرّب البيوت الأربعة أو ابدأ حجزًا.'))}</p>
        <div className="row" style={{ justifyContent: 'center' }}>
          <Link to="/" className="btn btn-primary">{t('nav.home')}</Link>
          <Link to="/houses" className="btn btn-ghost">{t('nav.houses')}</Link>
        </div>
      </div>
    </section>
  )
}
