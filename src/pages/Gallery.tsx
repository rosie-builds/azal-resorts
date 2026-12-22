import { useEffect, useState } from 'react'
import { L, useI18n } from '../i18n'
import { GALLERY } from '../data/site'
import { PageHero, Reveal, Section } from '../components/ui'

export default function Gallery() {
  const { L: tr } = useI18n()
  const [open, setOpen] = useState<number | null>(null)

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(null)
      if (open === null) return
      if (e.key === 'ArrowRight') setOpen((i) => (i === null ? i : (i + 1) % GALLERY.length))
      if (e.key === 'ArrowLeft') setOpen((i) => (i === null ? i : (i - 1 + GALLERY.length) % GALLERY.length))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <PageHero
        image="/img/gal-arch.webp"
        eyebrow={tr(L('Gallery', 'المعرض'))}
        title={tr(L('Eighteen views', 'ثمانية عشر مشهدًا'))}
        lead={tr(L('Photographed at the four houses over one year. Click any frame to see it full size.', 'صُوّرت في البيوت الأربعة على مدى عام. اضغط أي إطار لرؤيته بالحجم الكامل.'))}
      />
      <Section>
        <div className="gallery-grid">
          {GALLERY.map((g, i) => (
            <Reveal key={i} className={g.span} delay={(i % 4) * 50}>
              <figure className={g.ratio} onClick={() => setOpen(i)} style={{ cursor: 'zoom-in' }}>
                <img src={g.src} alt={tr(g.caption)} loading="lazy" />
                <figcaption>{tr(g.caption)}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Section>

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={tr(GALLERY[open].caption)}
          onClick={() => setOpen(null)}
          style={{
            position: 'fixed', inset: 0, zIndex: 200, background: 'rgba(8,6,5,.92)',
            display: 'grid', placeItems: 'center', padding: 24, cursor: 'zoom-out',
          }}
        >
          <img src={GALLERY[open].src} alt={tr(GALLERY[open].caption)} style={{ maxHeight: '86vh', maxWidth: '94vw', objectFit: 'contain', borderRadius: 16 }} />
          <span style={{ position: 'absolute', insetBlockEnd: 26, color: '#fff', fontSize: '.85rem', letterSpacing: '.1em', textTransform: 'uppercase' }}>{tr(GALLERY[open].caption)}</span>
        </div>
      )}
    </>
  )
}
