import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { L, useI18n } from '../i18n'
import { FAQ } from '../data/site'
import { PROPERTIES as HOUSES } from '../data/properties'
import { Arrow, PageHero, Reveal, Section, SectionHead } from '../components/ui'

export default function Contact() {
  const { t, L: tr } = useI18n()
  const [params] = useSearchParams()
  const [sent, setSent] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [form, setForm] = useState({
    name: '', email: '', phone: '',
    subject: params.get('subject') ?? 'reservations',
    message: '',
  })

  return (
    <>
      <PageHero
        image="/img/hero-layl.webp"
        eyebrow={tr(L('Contact', 'اتصل بنا'))}
        title={tr(L('The concierge, day and night', 'الكونسيرج، ليلًا ونهارًا'))}
        lead={tr(L('One desk answers for all four houses. Write in English or Arabic; someone will reply within a working day.', 'مكتب واحد يجيب عن البيوت الأربعة. اكتب بالإنجليزية أو العربية؛ سيجيب أحدهم خلال يوم عمل.'))}
      />
      <Section>
        <div className="booking-layout">
          <Reveal className="panel stack gap-16">
            {sent ? (
              <div className="stack gap-16">
                <h2 className="h2">{t('form.sent')}</h2>
                <p className="small muted">{tr(L('We have your note. If it is urgent, call the desk — the number is on the right.', 'وصلتنا ملاحظتك. إن كان الأمر عاجلًا فاتصل بالمكتب — الرقم على اليمين.'))}</p>
                <button className="btn btn-ghost" onClick={() => setSent(false)}>{t('cta.send')}</button>
              </div>
            ) : (
              <form className="stack gap-16" onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
                <h2 className="h3">{t('cta.send')}</h2>
                <div className="form-grid">
                  <div className="field"><label className="label" htmlFor="cn">{t('form.name')}</label><input id="cn" className="input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
                  <div className="field"><label className="label" htmlFor="ce">{t('form.email')}</label><input id="ce" className="input" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
                  <div className="field"><label className="label" htmlFor="cp">{t('form.phone')}</label><input id="cp" className="input" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
                  <div className="field">
                    <label className="label" htmlFor="cs">{t('form.subject')}</label>
                    <select id="cs" className="input" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}>
                      <option value="reservations">{tr(L('A reservation', 'حجز'))}</option>
                      <option value="dining">{tr(L('Dining', 'المطاعم'))}</option>
                      <option value="spa">{tr(L('Spa & wellness', 'السبا والعافية'))}</option>
                      <option value="weddings">{tr(L('Weddings & events', 'الأعراس والمناسبات'))}</option>
                      <option value="press">{tr(L('Press', 'الصحافة'))}</option>
                      <option value="other">{tr(L('Something else', 'شيء آخر'))}</option>
                    </select>
                  </div>
                  <div className="field full"><label className="label" htmlFor="cm">{t('form.message')}</label><textarea id="cm" className="input" required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /></div>
                </div>
                <label className="check"><input type="checkbox" required />{t('form.consent')}</label>
                <div className="row"><button className="btn btn-primary" type="submit">{t('cta.send')} <Arrow /></button></div>
              </form>
            )}
          </Reveal>

          <Reveal delay={100} className="sticky-side stack gap-16">
            <div className="panel stack gap-8">
              <span className="eyebrow">{t('footer.concierge')}</span>
              <a href="mailto:concierge@azal.example" className="h3">concierge@azal.example</a>
              <span className="small muted">+00 000 000 0000</span>
              <hr className="rule" />
              <span className="tiny muted">{tr(L('The desk answers from 07:00 to 23:00, and there is a night manager at every house.', 'يجيب المكتب من 07:00 إلى 23:00، وهناك مدير ليلي في كل بيت.'))}</span>
            </div>
            <div className="panel stack gap-8">
              <span className="eyebrow">{tr(L('The houses', 'البيوت'))}</span>
              {HOUSES.map((h) => (
                <Link key={h.slug} to={`/houses/${h.slug}`} className="summary-row" style={{ textDecoration: 'none' }}>
                  <span className="k">{tr(h.name)}</span><span className="small">{tr(h.region)}</span>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="section-tight">
        <SectionHead eyebrow={tr(L('Questions', 'أسئلة'))} title={tr(L('Before you write', 'قبل أن تكتب'))} />
        <div className="stack gap-12" style={{ marginBlockStart: 32, maxWidth: 900 }}>
          {FAQ.map((f, i) => (
            <Reveal key={i} delay={i * 40}>
              <div className="panel" style={{ padding: 0, overflow: 'hidden' }}>
                <button
                  className="between"
                  style={{ width: '100%', padding: '18px 22px', background: 'transparent', border: 0, color: 'inherit', cursor: 'pointer', textAlign: 'start' }}
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  aria-expanded={openFaq === i}
                >
                  <span style={{ fontWeight: 500 }}>{tr(f.q)}</span>
                  <span style={{ transform: openFaq === i ? 'rotate(45deg)' : 'none', transition: 'transform .3s' }}>+</span>
                </button>
                {openFaq === i && <p className="small muted" style={{ padding: '0 22px 20px' }}>{tr(f.a)}</p>}
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  )
}
