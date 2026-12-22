import { Link } from 'react-router-dom'
import { L, useI18n } from '../i18n'
import { SPA_FACILITIES, SPA_TREATMENTS } from '../data/site'
import { Arrow, PageHero, Reveal, Section, SectionHead } from '../components/ui'

export default function Wellness() {
  const { t, L: tr, fmtMoney } = useI18n()
  return (
    <>
      <PageHero
        image="/img/hero-wellness.webp"
        eyebrow={tr(L('Spa & wellness', 'السبا والعافية'))}
        title={tr(L('Water, steam and an hour with nothing to do', 'ماء وبخار وساعة بلا شيء تفعله'))}
        lead={tr(L('Four spas, one philosophy: heat, cold, silence, and hands that know what they are doing.', 'أربعة سبا وفلسفة واحدة: حرارة وبرودة وسكون وأيدٍ تعرف ما تفعل.'))}
      />
      <Section>
        <div className="split">
          <Reveal className="stack gap-20">
            <span className="eyebrow">{tr(L('The idea', 'الفكرة'))}</span>
            <h2 className="display-2 measure-sm">{tr(L('We built the spa first, then the rooms', 'بنينا السبا أولًا، ثم الغرف'))}</h2>
            <div className="prose measure">
              <p>{tr(L('At Ward the spa is the old stable, at Layl it is an eighteenth-century hammam, at Qamar it is a walled garden with a plunge pool, and at Bahriya it is a timber deck over the reef. None of them has piped music.', 'في ورد السبا هو الإسطبل القديم، وفي ليل حمّام من القرن الثامن عشر، وفي قمر حديقة مسوّرة بمسبح غطس، وفي بحرية سطح خشبي فوق الشعاب. ولا واحد منها فيه موسيقى مسجلة.'))}</p>
              <p>{tr(L('Treatments run from forty-five minutes to two hours. We ask you to arrive twenty minutes early and to leave your phone in the changing room; that is the whole rule.', 'تمتد العلاجات من خمس وأربعين دقيقة إلى ساعتين. نطلب أن تصل قبلها بعشرين دقيقة وأن تترك هاتفك في غرفة التغيير؛ هذه هي القاعدة كلها.'))}</p>
            </div>
            <div className="row"><Link to="/booking" className="btn btn-primary">{t('cta.book')} <Arrow /></Link></div>
          </Reveal>
          <Reveal delay={120} className="split-media">
            <img src="/img/spa-pool.webp" alt={tr(L('Thermal pool in a vaulted chamber', 'مسبح حراري في قاعة مقببة'))} loading="lazy" />
          </Reveal>
        </div>
      </Section>

      <Section className="section-tight">
        <SectionHead eyebrow={tr(L('Treatments', 'العلاجات'))} title={tr(L('The menu', 'القائمة'))} lead={tr(L('Prices are in US dollars and include the treatment room, tea and twenty minutes of quiet afterwards.', 'الأسعار بالدولار الأمريكي وتشمل غرفة العلاج والشاي وعشرين دقيقة من السكون بعدها.'))} />
        <div className="grid g2" style={{ marginBlockStart: 36 }}>
          {SPA_TREATMENTS.map((x, i) => (
            <Reveal key={i} delay={i * 50}>
              <div className="panel stack gap-8" style={{ height: '100%' }}>
                <div className="between">
                  <h3 className="h3">{tr(x.name)}</h3>
                  <span className="price">{fmtMoney(x.price)}</span>
                </div>
                <span className="card-meta"><span>{x.time} {t('label.min')}</span></span>
                <p className="small muted">{tr(x.desc)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="section-tight">
        <div className="split media-first">
          <Reveal className="split-media wide">
            <img src="/img/spa-hammam.webp" alt={tr(L('Hammam with star skylights', 'حمّام بنوافذ نجمية'))} loading="lazy" />
          </Reveal>
          <Reveal delay={100} className="stack gap-16">
            <span className="eyebrow">{tr(L('The hammam', 'الحمّام'))}</span>
            <h2 className="h2">{tr(L('Ninety minutes, and you will sleep well', 'تسعون دقيقة، وستنام جيدًا'))}</h2>
            <p className="lede measure">{tr(L('Black soap, steam, a kessa glove and a long rinse. The hammam at Layl is the original one, restored with the same marble; the one at Ward is newer and hotter.', 'صابون أسود وبخار وقفاز كيسّا وشطف طويل. حمّام ليل هو الأصلي، رُمّم بالرخام نفسه؛ وحمّام ورد أحدث وأكثر حرارة.'))}</p>
            <ul className="stack gap-8">
              {SPA_FACILITIES.map((f, i) => (
                <li key={i} className="row small" style={{ gap: 10 }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
                  {tr(f)}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      <Section className="section-tight">
        <div className="grid g3">
          {['/img/spa-treatment.webp', '/img/exp-reef.webp', '/img/gal-pool-night.webp'].map((src, i) => (
            <Reveal key={src} delay={i * 60}>
              <figure style={{ margin: 0, borderRadius: 'var(--r-md)', overflow: 'hidden', aspectRatio: '4/5' }}>
                <img src={src} alt="" loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </figure>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  )
}
