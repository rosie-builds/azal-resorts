import { Link, useParams } from 'react-router-dom'
import { L, useI18n } from '../i18n'
import { propertyBySlug, roomsByProperty } from '../data/properties'
import { DINING, EXPERIENCES } from '../data/site'
import { Arrow, ExperienceCard, Reveal, RoomCard, Section, SectionHead } from '../components/ui'
import NotFound from './NotFound'

export default function House() {
  const { slug = '' } = useParams()
  const { L: tr, t, fmtMoney } = useI18n()
  const p = propertyBySlug(slug)
  if (!p) return <NotFound />
  const rooms = roomsByProperty(p.slug)
  const dining = DINING.find((d) => d.id === p.diningId)!
  const xs = EXPERIENCES.filter((x) => p.experiences.includes(x.id))
  const from = Math.min(...rooms.map((r) => r.rate))

  return (
    <>
      <header className="hero">
        <div className="hero-media"><img src={p.hero} alt="" fetchPriority="high" /></div>
        <div className="hero-inner">
          <div className="container stack gap-16">
            <span className="eyebrow anim" style={{ ['--d' as any]: '0.05s' }}>{tr(p.kicker)} · {tr(p.region)}</span>
            <h1 className="display-1 anim" style={{ ['--d' as any]: '0.16s' }}>AZAL {tr(p.name)}</h1>
            <p className="hero-sub anim" style={{ ['--d' as any]: '0.3s' }}>{tr(p.tagline)}</p>
            <div className="row gap-12 anim" style={{ ['--d' as any]: '0.42s' }}>
              <Link to={`/booking?house=${p.slug}`} className="btn btn-light">{t('cta.book')} <Arrow /></Link>
              <Link to={`/houses/${p.slug}#rooms`} className="btn btn-glass">{t('cta.viewRooms')}</Link>
            </div>
          </div>
        </div>
      </header>

      <div className="subnav">
        <div className="container subnav-inner">
          <a href="#overview">{tr(L('Overview', 'نظرة'))}</a>
          <a href="#rooms">{tr(L('Rooms & rates', 'الغرف والأسعار'))}</a>
          <a href="#dining">{tr(L('Dining', 'المطعم'))}</a>
          <a href="#wellness">{tr(L('Spa', 'السبا'))}</a>
          <a href="#experiences">{tr(L('Experiences', 'التجارب'))}</a>
          <a href="#gallery">{tr(L('Gallery', 'المعرض'))}</a>
        </div>
      </div>

      <Section id="overview">
        <div className="split">
          <Reveal className="stack gap-24">
            <span className="eyebrow">{tr(L('The house', 'البيت'))}</span>
            <h2 className="display-2 measure-sm">{tr(p.tagline)}</h2>
            <div className="prose measure">{p.story.map((s, i) => <p key={i}>{tr(s)}</p>)}</div>
            <dl className="kv">
              {p.facts.map((f, i) => (
                <div key={i} style={{ display: 'contents' }}>
                  <dt>{tr(f.k)}</dt>
                  <dd>{tr(f.v)}</dd>
                </div>
              ))}
            </dl>
            <div className="row"><span className="price">{fmtMoney(from)} <small>{t('label.night')}</small></span></div>
          </Reveal>
          <Reveal delay={120} className="split-media">
            <img src={p.card} alt={tr(p.name)} loading="lazy" />
          </Reveal>
        </div>
      </Section>

      <Section id="rooms" className="section-tight">
        <SectionHead
          eyebrow={tr(L('Rooms & rates', 'الغرف والأسعار'))}
          title={tr(L(`Stay at ${tr(p.name)}`, `الإقامة في ${tr(p.name)}`))}
          lead={tr(L('Rates are per night, in US dollars, and include breakfast, taxes and service.', 'الأسعار لليلة بالدولار الأمريكي، وتشمل الفطور والضرائب والخدمة.'))}
        />
        <div className="grid g3" style={{ marginBlockStart: 36 }}>
          {rooms.map((r, i) => <RoomCard key={r.id} room={r} delay={i * 60} />)}
        </div>
      </Section>

      <Section id="dining" className="section-tight">
        <div className="split media-first">
          <Reveal className="split-media wide">
            <img src={dining.image} alt={tr(dining.name)} loading="lazy" />
          </Reveal>
          <Reveal delay={100} className="stack gap-16">
            <span className="eyebrow">{tr(L('Dining', 'المطعم'))}</span>
            <h2 className="h2">{tr(dining.name)}</h2>
            <p className="small muted">{tr(dining.cuisine)} · {tr(dining.hours)}</p>
            <p className="lede measure">{tr(dining.desc)}</p>
            <ul className="stack gap-8">
              {dining.signature.map((s, i) => <li key={i} className="small">— {tr(s)}</li>)}
            </ul>
            <div className="row"><Link to="/dining" className="link-arrow">{t('nav.dining')} <Arrow /></Link></div>
          </Reveal>
        </div>
      </Section>

      <Section id="wellness" className="section-tight">
        <div className="split">
          <Reveal className="stack gap-16">
            <span className="eyebrow">{tr(L('Spa & wellness', 'السبا والعافية'))}</span>
            <h2 className="h2">{tr(L('The spa at this house', 'السبا في هذا البيت'))}</h2>
            <p className="lede measure">{tr(L('Treatments are booked at the desk or through the concierge. Guests of the house may use the pools and steam rooms from seven in the morning.', 'تُحجز العلاجات في المكتب أو عبر الكونسيرج. يمكن لضيوف البيت استخدام المسابح وغرف البخار من السابعة صباحًا.'))}</p>
            <div className="row"><Link to="/wellness" className="link-arrow">{t('nav.wellness')} <Arrow /></Link></div>
          </Reveal>
          <Reveal delay={100} className="split-media wide">
            <img src="/img/spa-treatment.webp" alt={tr(L('Treatment room', 'غرفة علاج'))} loading="lazy" />
          </Reveal>
        </div>
      </Section>

      <Section id="experiences" className="section-tight">
        <SectionHead eyebrow={tr(L('Experiences', 'التجارب'))} title={tr(L('What we will take you to', 'إلى أين سنأخذك'))} />
        <div className="grid g2" style={{ marginBlockStart: 36 }}>
          {xs.map((x, i) => <ExperienceCard key={x.id} x={x} delay={i * 60} />)}
        </div>
      </Section>

      <Section id="gallery" className="section-tight">
        <SectionHead eyebrow={tr(L('Gallery', 'المعرض'))} title={tr(L('A look around', 'جولة بالصور'))} action={<Link to="/gallery" className="link-arrow">{t('cta.viewAll')} <Arrow /></Link>} />
        <div className="gallery-grid" style={{ marginBlockStart: 36 }}>
          {p.highlights.map((h, i) => (
            <Reveal key={i} className="span-6" delay={i * 60}>
              <figure style={{ margin: 0, position: 'relative', borderRadius: 'var(--r-md)', overflow: 'hidden' }}>
                <img src={h.image} alt={tr(h.title)} loading="lazy" style={{ width: '100%', height: 320, objectFit: 'cover' }} />
                <figcaption style={{ position: 'absolute', insetBlockEnd: 0, insetInline: 0, padding: 18, color: '#fff', background: 'linear-gradient(to top, rgba(10,8,6,.8), transparent)', fontSize: '0.9rem' }}>{tr(h.title)}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tight>
        <div className="panel between" style={{ gap: 24 }}>
          <div className="stack gap-12">
            <h2 className="h2">{tr(L('Ready for the sand, the water or the stone?', 'جاهز للرمل أو الماء أو الحجر؟'))}</h2>
            <p className="small muted">{tr(L('Choose your dates and we will hold a room at this house.', 'اختر تواريخك وسنحفظ لك غرفة في هذا البيت.'))}</p>
          </div>
          <Link to={`/booking?house=${p.slug}`} className="btn btn-primary">{t('cta.book')} <Arrow /></Link>
        </div>
      </Section>
    </>
  )
}
