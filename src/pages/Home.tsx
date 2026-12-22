import { Link } from 'react-router-dom'
import { L, useI18n } from '../i18n'
import { PROPERTIES, ROOMS } from '../data/properties'
import { EXPERIENCES, JOURNAL, OFFERS, GROUP_STATS } from '../data/site'
import { ExperienceCard, JournalCard, OfferCard, PropertyCard, Reveal, RoomCard, Section, SectionHead, Arrow } from '../components/ui'

const HERO = {
  kicker: L('Four houses · one horizon', 'أربعة بيوت · أفق واحد'),
  title: L('Quiet luxury, written in light', 'ترفٌ هادئ، مكتوب بالضوء'),
  sub: L(
    'A desert camp, an island, a highland farm and an old-town palace. Small houses, built slowly, run by people who live there.',
    'مخيم صحراوي، وجزيرة، ومزرعة في المرتفعات، وقصر في المدينة القديمة. بيوت صغيرة بُنيت على مهل، يديرها من يعيشون فيها.'
  ),
}

const STORY = {
  eyebrow: L('The group', 'المجموعة'),
  title: L('Four houses, and no two alike', 'أربعة بيوت، ولا اثنان متشابهان'),
  body: [
    L(
      'AZAL began with a single tent in a valley that had nothing but sand and silence. Twenty years later there are four houses, each in a landscape that asked for a different kind of building.',
      'بدأت أزل بخيمة واحدة في وادٍ لا شيء فيه سوى الرمل والسكون. بعد عشرين عامًا هناك أربعة بيوت، كل واحد في مشهد طلب نوعًا مختلفًا من البناء.'
    ),
    L(
      'We keep them small on purpose. No lobby music, no buffets, no conference rooms. A fire, a garden, a reef, a courtyard — and enough people to look after you without standing over you.',
      'نُبقيها صغيرة بقصد. لا موسيقى في البهو، ولا بوفيهات، ولا قاعات مؤتمرات. نار وحديقة وشعاب وفناء — ومن يكفي للعناية بك دون أن يقف فوق رأسك.'
    ),
  ],
}

export default function Home() {
  const { t, L: tr, fmtMoney, fmtNum } = useI18n()
  const featuredRooms = [ROOMS[0], ROOMS[4], ROOMS[7]]

  return (
    <>
      <header className="hero">
        <div className="hero-media"><img src="/img/hero-home.webp" alt="" fetchPriority="high" /></div>
        <div className="hero-inner">
          <div className="container stack gap-24">
            <span className="eyebrow anim" style={{ ['--d' as any]: '0.05s' }}>{tr(HERO.kicker)}</span>
            <h1 className="display-1 anim" style={{ ['--d' as any]: '0.16s', maxWidth: '16ch' }}>{tr(HERO.title)}</h1>
            <p className="hero-sub anim" style={{ ['--d' as any]: '0.3s' }}>{tr(HERO.sub)}</p>
            <div className="row gap-12 anim" style={{ ['--d' as any]: '0.42s' }}>
              <Link to="/houses" className="btn btn-light">{t('cta.explore')} <Arrow /></Link>
              <Link to="/booking" className="btn btn-glass">{t('cta.availability')}</Link>
            </div>
            <div className="hero-quick anim" style={{ ['--d' as any]: '0.56s', marginBlockStart: 10 }}>
              {PROPERTIES.map((p) => (
                <Link key={p.slug} to={`/houses/${p.slug}`} className="hero-chip">
                  {tr(p.name)}<i />{tr(p.region)}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <span className="scroll-cue">Scroll</span>
      </header>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k} style={{ display: 'flex', gap: 36 }}>
              {['AZAL', 'QAMAR', 'BAHRIA', 'WARD', 'LAYL', 'AZAL', 'QAMAR', 'BAHRIA', 'WARD', 'LAYL'].map((w, i) => (
                <span key={`${k}-${i}`}>{w} <em>·</em></span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <Section>
        <div className="split">
          <Reveal className="split-media">
            <img src="/img/story-portrait.webp" alt={tr(L('A potter shaping clay in a sunlit workshop', 'خزّاف يشكّل الطين في ورشة مشمسة'))} loading="lazy" />
          </Reveal>
          <Reveal delay={120} className="stack gap-24">
            <span className="eyebrow">{tr(STORY.eyebrow)}</span>
            <h2 className="display-2 measure-sm">{tr(STORY.title)}</h2>
            <div className="prose measure">
              {STORY.body.map((p, i) => <p key={i}>{tr(p)}</p>)}
            </div>
            <div className="stat-row">
              {GROUP_STATS.map((s, i) => (
                <div key={i}>
                  <div className="stat-num">{s.n}</div>
                  <div className="stat-label">{tr(s.label)}</div>
                </div>
              ))}
            </div>
            <div className="row">
              <Link to="/houses" className="link-arrow">{t('cta.explore')} <Arrow /></Link>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section id="houses" className="section-tight">
        <SectionHead
          eyebrow={tr(L('Where you will stay', 'أين ستقيم'))}
          title={tr(L('The four houses', 'البيوت الأربعة'))}
          lead={tr(L('Each one is a different landscape, a different kitchen, and a different reason to travel.', 'كل بيت مشهد مختلف، ومطبخ مختلف، وسبب مختلف للسفر.'))}
          action={<Link to="/houses" className="link-arrow">{t('cta.viewAll')} <Arrow /></Link>}
        />
        <div className="stack gap-32" style={{ marginBlockStart: 40 }}>
          {PROPERTIES.map((p, i) => (
            <Reveal key={p.slug} delay={i * 60}>
              <Link to={`/houses/${p.slug}`} className={`house-card ${i % 2 === 1 ? 'rev' : ''}`}>
                <div className="house-media">
                  <img src={p.card} alt={tr(p.name)} loading="lazy" />
                </div>
                <div className="house-body">
                  <span className="eyebrow">{tr(p.kicker)}</span>
                  <h3 className="display-2" style={{ fontSize: 'clamp(2rem,3.4vw,3rem)' }}>{tr(p.name)}</h3>
                  <p className="small muted">{tr(p.region)}</p>
                  <p className="lede measure-sm">{tr(p.intro)}</p>
                  <div className="row gap-16" style={{ marginBlockStart: 8 }}>
                    <span className="price">{fmtMoney(Math.min(...ROOMS.filter((r) => r.property === p.slug).map((r) => r.rate)))} <small>{t('label.night')}</small></span>
                    <span className="link-arrow">{t('cta.seeHouse')} <Arrow /></span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="section-tight">
        <SectionHead
          eyebrow={tr(L('Rooms & suites', 'الغرف والأجنحة'))}
          title={tr(L('Twelve ways to sleep', 'اثنتا عشرة طريقة للنوم'))}
          lead={tr(L('Rates include breakfast. Every room is different; none of them has a television.', 'الأسعار تشمل الفطور. كل غرفة مختلفة؛ ولا واحدة فيها تلفزيون.'))}
          action={<Link to="/stays" className="link-arrow">{t('cta.viewAll')} <Arrow /></Link>}
        />
        <div className="grid g3" style={{ marginBlockStart: 40 }}>
          {featuredRooms.map((r, i) => <RoomCard key={r.id} room={r} delay={i * 70} />)}
        </div>
      </Section>

      <Section className="section-tight">
        <SectionHead
          eyebrow={tr(L('Things to do', 'أشياء تفعلها'))}
          title={tr(L('Days that fill themselves', 'أيام تمتلئ من تلقاء نفسها'))}
          action={<Link to="/experiences" className="link-arrow">{t('cta.viewAll')} <Arrow /></Link>}
        />
        <div className="grid g4" style={{ marginBlockStart: 40 }}>
          {EXPERIENCES.slice(0, 4).map((x, i) => <ExperienceCard key={x.id} x={x} delay={i * 60} />)}
        </div>
      </Section>

      <Section className="section-tight">
        <div className="grid g2">
          <Reveal>
            <Link to="/wellness" className="card" style={{ position: 'relative' }}>
              <div className="card-media" style={{ aspectRatio: '4 / 3' }}>
                <img src="/img/hero-wellness.webp" alt={tr(L('Spa courtyard', 'فناء السبا'))} loading="lazy" />
              </div>
              <div className="card-body">
                <span className="eyebrow">{tr(L('Spa & wellness', 'السبا والعافية'))}</span>
                <h3 className="h2">{tr(L('Water, steam and an hour with nothing to do', 'ماء وبخار وساعة بلا شيء تفعله'))}</h3>
                <p className="small muted">{tr(L('Six treatments, four hammams, and a cold plunge that people talk about at dinner.', 'ست علاجات، وأربعة حمّامات، وغطسة باردة يتحدث عنها الناس على العشاء.'))}</p>
                <div className="card-foot"><span className="link-arrow">{t('cta.discover')} <Arrow /></span></div>
              </div>
            </Link>
          </Reveal>
          <Reveal delay={100}>
            <Link to="/dining" className="card">
              <div className="card-media" style={{ aspectRatio: '4 / 3' }}>
                <img src="/img/hero-dining.webp" alt={tr(L('Restaurant terrace at sunset', 'شرفة المطعم عند الغروب'))} loading="lazy" />
              </div>
              <div className="card-body">
                <span className="eyebrow">{tr(L('Dining', 'المطاعم'))}</span>
                <h3 className="h2">{tr(L('Four kitchens, no buffets', 'أربعة مطابخ، بلا بوفيهات'))}</h3>
                <p className="small muted">{tr(L('Fire in the desert, charcoal on the sand, a farm table and a roof above the old town.', 'نار في الصحراء، وفحم على الرمل، وطاولة مزرعة، وسطح فوق المدينة القديمة.'))}</p>
                <div className="card-foot"><span className="link-arrow">{t('cta.discover')} <Arrow /></span></div>
              </div>
            </Link>
          </Reveal>
        </div>
      </Section>

      <Section className="section-tight">
        <SectionHead
          eyebrow={tr(L('Offers', 'العروض'))}
          title={tr(L('Reasons to stay a little longer', 'أسباب للبقاء قليلًا أطول'))}
          action={<Link to="/offers" className="link-arrow">{t('cta.viewAll')} <Arrow /></Link>}
        />
        <div className="grid g3" style={{ marginBlockStart: 40 }}>
          {OFFERS.slice(0, 3).map((o, i) => <OfferCard key={o.id} offer={o} delay={i * 70} />)}
        </div>
      </Section>

      <Section className="section-tight">
        <Reveal>
          <div className="hero" style={{ minHeight: 460, borderRadius: 'var(--r-xl)' }}>
            <div className="hero-media"><img src="/img/hero-weddings.webp" alt="" loading="lazy" /></div>
            <div className="hero-inner">
              <div className="container stack gap-16">
                <span className="eyebrow" style={{ color: 'rgba(255,255,255,.75)' }}>{tr(L('Weddings & events', 'الأعراس والمناسبات'))}</span>
                <h2 className="display-2" style={{ color: '#fff', maxWidth: '18ch' }}>{tr(L('Bring the people you love to a place that holds them', 'اجمع من تحب في مكان يسعهم'))}</h2>
                <div className="row gap-12">
                  <Link to="/weddings" className="btn btn-light">{t('cta.enquire')} <Arrow /></Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      <Section className="section-tight">
        <SectionHead
          eyebrow={tr(L('Journal', 'المجلة'))}
          title={tr(L('Notes from the houses', 'ملاحظات من البيوت'))}
          action={<Link to="/journal" className="link-arrow">{t('cta.viewAll')} <Arrow /></Link>}
        />
        <div className="grid g3" style={{ marginBlockStart: 40 }}>
          {JOURNAL.slice(0, 3).map((p, i) => <JournalCard key={p.slug} post={p} delay={i * 70} />)}
        </div>
      </Section>
    </>
  )
}
