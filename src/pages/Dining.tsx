import { Link } from 'react-router-dom'
import { L, useI18n } from '../i18n'
import { DINING } from '../data/site'
import { propertyBySlug } from '../data/properties'
import { Arrow, PageHero, Reveal, Section, SectionHead } from '../components/ui'

export default function Dining() {
  const { t, L: tr } = useI18n()
  return (
    <>
      <PageHero
        image="/img/hero-dining.webp"
        eyebrow={tr(L('Dining', 'المطاعم'))}
        title={tr(L('Four kitchens, no buffets', 'أربعة مطابخ، بلا بوفيهات'))}
        lead={tr(L('Fire, charcoal, a farm garden and a rooftop. Menus are short on purpose and change with what arrives that morning.', 'نار وفحم وحديقة مزرعة وسطح. القوائم قصيرة بقصد وتتغير بحسب ما يصل في الصباح.'))}
      />
      <Section>
        <div className="stack gap-48">
          {DINING.map((d, i) => {
            const p = propertyBySlug(d.property)
            return (
              <Reveal key={d.id} delay={i * 50}>
                <div className={`split ${i % 2 === 1 ? 'media-first' : ''}`}>
                  <div className="split-media wide">
                    <img src={d.image} alt={tr(d.name)} loading="lazy" />
                  </div>
                  <div className="stack gap-16">
                    <span className="eyebrow">{p ? `AZAL ${tr(p.name)} · ${tr(p.region)}` : ''}</span>
                    <h2 className="h2">{tr(d.name)}</h2>
                    <p className="small muted">{tr(d.cuisine)}</p>
                    <p className="lede measure">{tr(d.desc)}</p>
                    <div className="row gap-24 small muted">
                      <span>{tr(d.hours)}</span>
                      <span>{tr(d.dress)}</span>
                    </div>
                    <ul className="stack gap-8">
                      {d.signature.map((s, k) => <li key={k} className="small">— {tr(s)}</li>)}
                    </ul>
                    <div className="row gap-12">
                      <Link to={`/houses/${d.property}`} className="link-arrow">{t('cta.seeHouse')} <Arrow /></Link>
                      <Link to="/contact?subject=dining" className="link-arrow">{t('cta.enquire')} <Arrow /></Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </Section>
      <Section tight>
        <SectionHead
          eyebrow={tr(L('For guests', 'للضيوف'))}
          title={tr(L('Half board, or dinner every night', 'نصف إقامة، أو عشاء كل ليلة'))}
          lead={tr(L('Add half board to any stay for $85 per night: dinner at the house restaurant, three courses, wine extra.', 'أضف نصف إقامة لأي إقامة بـ85 دولارًا في الليلة: عشاء في مطعم البيت، ثلاث أطباق، والنبيذ منفصل.'))}
          action={<Link to="/booking" className="btn btn-ghost">{t('cta.book')}</Link>}
        />
      </Section>
    </>
  )
}
