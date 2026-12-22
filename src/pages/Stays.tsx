import { useState } from 'react'
import { L, useI18n } from '../i18n'
import { PROPERTIES, ROOMS } from '../data/properties'
import { PageHero, RoomCard, Section } from '../components/ui'

export default function Stays() {
  const { L: tr, t } = useI18n()
  const [filter, setFilter] = useState<string>('all')
  const [sort, setSort] = useState<'low' | 'high'>('low')

  const rooms = ROOMS
    .filter((r) => filter === 'all' || r.property === filter)
    .slice()
    .sort((a, b) => (sort === 'low' ? a.rate - b.rate : b.rate - a.rate))

  return (
    <>
      <PageHero
        image="/img/room-bahriya-residence.webp"
        eyebrow={tr(L('Rooms & suites', 'الغرف والأجنحة'))}
        title={tr(L('Twelve stays, from $390', 'اثنتا عشرة إقامة، من 390 دولارًا'))}
        lead={tr(L('Every room is different and every rate includes breakfast, taxes and service. Filter by house, or sort by price.', 'كل غرفة مختلفة، وكل سعر يشمل الفطور والضرائب والخدمة. صفِّ حسب البيت أو رتّب حسب السعر.'))}
      />
      <Section>
        <div className="between" style={{ marginBlockEnd: 28 }}>
          <div className="pill-row">
            <button className={`chip ${filter === 'all' ? 'on' : ''}`} onClick={() => setFilter('all')}>{t('label.allHouses')}</button>
            {PROPERTIES.map((p) => (
              <button key={p.slug} className={`chip ${filter === p.slug ? 'on' : ''}`} onClick={() => setFilter(p.slug)}>{tr(p.name)}</button>
            ))}
          </div>
          <div className="row gap-8">
            <span className="tiny muted">{t('label.filters')}</span>
            <select className="input" style={{ width: 'auto', paddingBlock: 9 }} value={sort} onChange={(e) => setSort(e.target.value as 'low' | 'high')} aria-label={t('label.nightly')}>
              <option value="low">{tr(L('Price: low to high', 'السعر: من الأقل'))}</option>
              <option value="high">{tr(L('Price: high to low', 'السعر: من الأعلى'))}</option>
            </select>
          </div>
        </div>
        <div className="grid g3">
          {rooms.map((r, i) => <RoomCard key={r.id} room={r} delay={i * 40} />)}
        </div>
        <p className="hint" style={{ marginBlockStart: 28 }}>
          {tr(L('Rates are per night for two guests unless the room sleeps more. Children under six stay free in a parent’s room.', 'الأسعار لليلة لضيفين إلا إذا كانت الغرفة تتسع لأكثر. الأطفال تحت السادسة مجانًا في غرفة الوالدين.'))}
        </p>
      </Section>
    </>
  )
}
