import { useState } from 'react'
import { L, useI18n } from '../i18n'
import { PROPERTIES } from '../data/properties'
import { WEDDINGS } from '../data/site'
import { Arrow, PageHero, Reveal, Section, SectionHead } from '../components/ui'

export default function Weddings() {
  const { t, L: tr, fmtMoney } = useI18n()
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', date: '', guests: '', house: 'layl', message: '' })

  return (
    <>
      <PageHero
        image="/img/hero-weddings.webp"
        eyebrow={tr(L('Weddings & events', 'الأعراس والمناسبات'))}
        title={tr(L('Bring the people you love to a place that holds them', 'اجمع من تحب في مكان يسعهم'))}
        lead={tr(L('Forty guests in a courtyard, eighty on a dune, or a whole island for three days. One planner, one document, one number.', 'أربعون ضيفًا في فناء، أو ثمانون على كثيب، أو جزيرة كاملة لثلاثة أيام. مخطّط واحد ووثيقة واحدة ورقم واحد.'))}
      />
      <Section>
        <SectionHead
          eyebrow={tr(L('Packages', 'الباقات'))}
          title={tr(L('Three ways to do it', 'ثلاث طرق للقيام بذلك'))}
          lead={tr(L('Prices are starting points for the ceremony, dinner and the rooms. Everything else is quoted as one number after the site visit.', 'الأسعار نقاط بداية للمراسم والعشاء والغرف. وكل ما عداها يُقدَّر برقم واحد بعد زيارة الموقع.'))}
        />
        <div className="grid g3" style={{ marginBlockStart: 40 }}>
          {WEDDINGS.packages.map((p, i) => (
            <Reveal key={i} delay={i * 70}>
              <div className="card" style={{ height: '100%' }}>
                <div className="card-body stack gap-12">
                  <span className="eyebrow">{tr(p.guests)}</span>
                  <h3 className="h2" style={{ fontSize: 'clamp(1.5rem,2.4vw,2rem)' }}>{tr(p.name)}</h3>
                  <p className="small muted">{tr(p.desc)}</p>
                  <ul className="stack gap-8" style={{ marginBlock: 6 }}>
                    {p.includes.map((inc, k) => (
                      <li key={k} className="row small" style={{ gap: 8 }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
                        {tr(inc)}
                      </li>
                    ))}
                  </ul>
                  <div className="card-foot">
                    <span className="price">{fmtMoney(p.from)} <small>{t('label.from')}</small></span>
                    <a className="link-arrow" href="#enquiry">{t('cta.enquire')} <Arrow /></a>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="section-tight">
        <div className="grid g2">
          <Reveal>
            <div className="split-media wide">
              <img src="/img/wedding-feast.webp" alt={tr(L('Long table under the olive trees', 'طاولة طويلة تحت أشجار الزيتون'))} loading="lazy" />
            </div>
          </Reveal>
          <Reveal delay={100} className="stack gap-16">
            <span className="eyebrow">{tr(L('How it works', 'كيف تسير الأمور'))}</span>
            <div className="stack gap-24">
              {WEDDINGS.process.map((s, i) => (
                <div key={i} className="row gap-16" style={{ alignItems: 'flex-start' }}>
                  <span className="stat-num" style={{ fontSize: '1.2rem', minWidth: 34 }}>{String(i + 1).padStart(2, '0')}</span>
                  <div className="stack gap-8">
                    <strong>{tr(s.title)}</strong>
                    <span className="small muted">{tr(s.body)}</span>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="section-tight" id="enquiry">
        <div className="booking-layout">
          <Reveal className="panel stack gap-16">
            <h2 className="h3">{t('cta.enquire')}</h2>
            {sent ? (
              <div className="stack gap-12">
                <p className="lede">{t('form.sent')}</p>
                <p className="small muted">{tr(L('The planner answers within one working day. If you are already staying with us, mention the house and your reference.', 'يجيب المخطّط خلال يوم عمل واحد. إن كنت مقيمًا معنا بالفعل فاذكر البيت ورقم حجزك.'))}</p>
                <button className="btn btn-ghost" onClick={() => setSent(false)}>{t('cta.send')}</button>
              </div>
            ) : (
              <form className="stack gap-16" onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
                <div className="form-grid">
                  <div className="field"><label className="label" htmlFor="wn">{t('form.name')}</label><input id="wn" className="input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
                  <div className="field"><label className="label" htmlFor="we">{t('form.email')}</label><input id="we" className="input" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
                  <div className="field"><label className="label" htmlFor="wp">{t('form.phone')}</label><input id="wp" className="input" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
                  <div className="field"><label className="label" htmlFor="wd">{tr(L('Preferred date', 'التاريخ المفضل'))}</label><input id="wd" className="input" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} /></div>
                  <div className="field"><label className="label" htmlFor="wg">{tr(L('Guests', 'عدد الضيوف'))}</label><input id="wg" className="input" type="number" min={10} max={150} value={form.guests} onChange={(e) => setForm({ ...form, guests: e.target.value })} /></div>
                  <div className="field">
                    <label className="label" htmlFor="wh">{tr(L('House', 'البيت'))}</label>
                    <select id="wh" className="input" value={form.house} onChange={(e) => setForm({ ...form, house: e.target.value })}>
                      {PROPERTIES.map((p) => <option key={p.slug} value={p.slug}>{tr(p.name)}</option>)}
                    </select>
                  </div>
                  <div className="field full"><label className="label" htmlFor="wm">{t('form.message')}</label><textarea id="wm" className="input" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /></div>
                </div>
                <label className="check"><input type="checkbox" required />{t('form.consent')}</label>
                <div className="row"><button className="btn btn-primary" type="submit">{t('cta.send')} <Arrow /></button></div>
              </form>
            )}
          </Reveal>
          <Reveal delay={100} className="sticky-side">
            <div className="stack gap-16">
              <div className="panel stack gap-8">
                <span className="eyebrow">{tr(L('Capacity by house', 'السعة حسب البيت'))}</span>
                <div className="summary-row"><span className="k">Layl</span><span>{tr(L('40 seated / 70 standing', '40 جلوسًا / 70 وقوفًا'))}</span></div>
                <div className="summary-row"><span className="k">Qamar</span><span>{tr(L('80 seated / 120 standing', '80 جلوسًا / 120 وقوفًا'))}</span></div>
                <div className="summary-row"><span className="k">Ward</span><span>{tr(L('60 seated, garden', '60 جلوسًا، الحديقة'))}</span></div>
                <div className="summary-row"><span className="k">Bahriya</span><span>{tr(L('120, island exclusive', '120، جزيرة حصرية'))}</span></div>
              </div>
              <div className="panel stack gap-8">
                <span className="eyebrow">{tr(L('Good to know', 'معلومات مفيدة'))}</span>
                <p className="small muted">{tr(L('No amplified music after midnight. Fireworks are not permitted at any house. Children are welcome at every ceremony.', 'لا موسيقى مضخمة بعد منتصف الليل. الألعاب النارية غير مسموحة في أي بيت. الأطفال مرحّب بهم في كل المراسم.'))}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  )
}
