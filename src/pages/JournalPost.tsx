import { Link, useParams } from 'react-router-dom'
import { L, useI18n } from '../i18n'
import { JOURNAL } from '../data/site'
import { Arrow, Reveal, Section } from '../components/ui'
import NotFound from './NotFound'

export default function JournalPost() {
  const { slug = '' } = useParams()
  const { L: tr, t, fmtDate } = useI18n()
  const post = JOURNAL.find((p) => p.slug === slug)
  if (!post) return <NotFound />
  const others = JOURNAL.filter((p) => p.slug !== slug).slice(0, 2)

  return (
    <>
      <header className="hero" style={{ minHeight: 'min(72svh, 620px)' }}>
        <div className="hero-media"><img src={post.image} alt="" fetchPriority="high" /></div>
        <div className="hero-inner">
          <div className="container stack gap-16">
            <span className="eyebrow anim">{tr(post.category)} · {fmtDate(post.date)}</span>
            <h1 className="display-2 anim" style={{ ['--d' as any]: '0.14s', maxWidth: '20ch' }}>{tr(post.title)}</h1>
          </div>
        </div>
      </header>
      <Section>
        <div className="container-narrow stack gap-24">
          <p className="lede">{tr(post.excerpt)}</p>
          <hr className="rule" />
          <div className="prose" style={{ fontSize: '1.04rem' }}>
            {post.body.map((p, i) => <p key={i}>{tr(p)}</p>)}
          </div>
          <div className="row gap-16" style={{ marginBlockStart: 12 }}>
            <Link to="/journal" className="link-arrow">{t('nav.journal')} <Arrow /></Link>
            <Link to="/booking" className="link-arrow">{t('cta.book')} <Arrow /></Link>
          </div>
        </div>
      </Section>
      <Section tight>
        <div className="container-narrow stack gap-24">
          <span className="eyebrow">{tr(L('Keep reading', 'اقرأ أيضًا'))}</span>
          <div className="grid g2">
            {others.map((o, i) => (
              <Reveal key={o.slug} delay={i * 60}>
                <Link to={`/journal/${o.slug}`} className="card">
                  <div className="card-media"><img src={o.image} alt={tr(o.title)} loading="lazy" /></div>
                  <div className="card-body">
                    <span className="eyebrow">{tr(o.category)}</span>
                    <h3 className="h3">{tr(o.title)}</h3>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>
    </>
  )
}
