import { L, useI18n } from '../i18n'
import { OFFERS } from '../data/site'
import { OfferCard, PageHero, Reveal, Section } from '../components/ui'

export default function Offers() {
  const { L: tr } = useI18n()
  return (
    <>
      <PageHero
        image="/img/hero-qamar.webp"
        eyebrow={tr(L('Offers', 'العروض'))}
        title={tr(L('Reasons to stay a little longer', 'أسباب للبقاء قليلًا أطول'))}
        lead={tr(L('Four offers, no countdown clocks. Each one is applied at the time of booking and can be combined with a house of your choice where it says so.', 'أربعة عروض، بلا ساعات عدّ تنازلي. يُطبّق كل عرض عند الحجز ويمكن جمعه مع البيت الذي تختاره حيث يُذكر ذلك.'))}
      />
      <Section>
        <div className="grid g2">
          {OFFERS.map((o, i) => <OfferCard key={o.id} offer={o} delay={i * 60} />)}
        </div>
        <Reveal>
          <p className="hint" style={{ marginBlockStart: 32 }}>
            {tr(L('Offers cannot be combined with each other, are subject to availability, and do not apply to the weeks of 24 December and 31 December.', 'لا يمكن جمع العروض مع بعضها، وهي حسب الإتاحة، ولا تُطبّق على أسبوعي 24 ديسمبر و31 ديسمبر.'))}
          </p>
        </Reveal>
      </Section>
    </>
  )
}
