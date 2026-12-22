import { L, useI18n } from '../i18n'
import { EXPERIENCES } from '../data/site'
import { ExperienceCard, PageHero, Reveal, Section, SectionHead } from '../components/ui'

export default function Experiences() {
  const { L: tr } = useI18n()
  return (
    <>
      <PageHero
        image="/img/exp-stars.webp"
        eyebrow={tr(L('Experiences', 'التجارب'))}
        title={tr(L('Days that fill themselves', 'أيام تمتلئ من تلقاء نفسها'))}
        lead={tr(L('Six things we do well, and dozens we will arrange if you ask. Nothing is compulsory, and nothing starts before you are awake.', 'ستة أشياء نجيدها، وعشرات نرتبها إن طلبت. لا شيء إلزامي، ولا شيء يبدأ قبل أن تستيقظ.'))}
      />
      <Section>
        <div className="grid g3">
          {EXPERIENCES.map((x, i) => <ExperienceCard key={x.id} x={x} delay={i * 50} />)}
        </div>
      </Section>
      <Section tight>
        <SectionHead
          eyebrow={tr(L('Also possible', 'ممكن أيضًا'))}
          title={tr(L('If you would rather do nothing', 'إن كنت تفضّل ألا تفعل شيئًا'))}
          lead={tr(L('A daybed, a book, a long lunch and someone bringing you water without being asked. That is also an experience, and it is included.', 'سرير نهاري وكتاب وغداء طويل ومن يجلب لك الماء دون أن تطلب. هذه أيضًا تجربة، وهي مشمولة.'))}
        />
      </Section>
    </>
  )
}
