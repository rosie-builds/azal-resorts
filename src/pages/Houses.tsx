import { L, useI18n } from '../i18n'
import { PROPERTIES } from '../data/properties'
import { PageHero, PropertyCard, Section } from '../components/ui'
import { Link } from 'react-router-dom'

export default function Houses() {
  const { L: tr, t } = useI18n()
  return (
    <>
      <PageHero
        image="/img/hero-ward.webp"
        eyebrow={tr(L('The collection', 'المجموعة'))}
        title={tr(L('Four houses, four landscapes', 'أربعة بيوت، أربعة مشاهد'))}
        lead={tr(L('A dune valley, an island reef, a highland farm and a palace in an old quarter. Choose by landscape, not by city.', 'وادٍ بين الكثبان، وشعاب جزيرة، ومزرعة في المرتفعات، وقصر في حي قديم. اختر بالمشهد لا بالمدينة.'))}
      />
      <Section>
        <div className="grid g2">
          {PROPERTIES.map((p, i) => <PropertyCard key={p.slug} p={p} delay={i * 60} />)}
        </div>
      </Section>
      <Section tight>
        <div className="panel stack gap-16">
          <span className="eyebrow">{tr(L('Between the houses', 'بين البيوت'))}</span>
          <h2 className="h2 measure">{tr(L('Stay at two houses in one trip', 'أقم في بيتين في رحلة واحدة'))}</h2>
          <p className="lede measure">{tr(L('The houses are three to five hours apart by road or boat. The concierge will arrange a car, a boat and a packed lunch, and hold your bags between check-outs.', 'تفصل بين البيوت ثلاث إلى خمس ساعات بالسيارة أو القارب. يرتب الكونسيرج السيارة والقارب وغداءً مغلفًا، ويحفظ أمتعتك بين المغادرتين.'))}</p>
          <div className="row"><Link className="btn btn-ghost" to="/contact">{t('cta.enquire')}</Link></div>
        </div>
      </Section>
    </>
  )
}
