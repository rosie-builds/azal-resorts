import { Link } from 'react-router-dom'
import { L, useI18n } from '../i18n'
import { JOURNAL } from '../data/site'
import { Arrow, JournalCard, PageHero, Reveal, Section } from '../components/ui'

export default function Journal() {
  const { L: tr } = useI18n()
  const [lead, ...rest] = JOURNAL
  return (
    <>
      <PageHero
        image="/img/j-craft.webp"
        eyebrow={tr(L('Journal', 'المجلة'))}
        title={tr(L('Notes from the houses', 'ملاحظات من البيوت'))}
        lead={tr(L('Four times a year we write about building, cooking, making and the places around the houses. No news, no offers.', 'أربع مرات في السنة نكتب عن البناء والطهي والصناعة والأماكن حول البيوت. لا أخبار ولا عروض.'))}
      />
      <Section>
        <Reveal>
          <Link to={`/journal/${lead.slug}`} className="house-card">
            <div className="house-media"><img src={lead.image} alt={tr(lead.title)} loading="lazy" /></div>
            <div className="house-body">
              <span className="eyebrow">{tr(lead.category)} · {lead.date}</span>
              <h2 className="display-2" style={{ fontSize: 'clamp(1.9rem,3.2vw,2.9rem)' }}>{tr(lead.title)}</h2>
              <p className="lede measure-sm">{tr(lead.excerpt)}</p>
              <span className="link-arrow">{tr(L('Read the story', 'اقرأ الحكاية'))} <Arrow /></span>
            </div>
          </Link>
        </Reveal>
        <div className="grid g3" style={{ marginBlockStart: 32 }}>
          {rest.map((p, i) => <JournalCard key={p.slug} post={p} delay={i * 60} />)}
        </div>
      </Section>
    </>
  )
}
