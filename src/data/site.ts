import { L, type Loc } from '../i18n'

export type Dining = {
  id: string
  property: string
  name: Loc
  cuisine: Loc
  hours: Loc
  dress: Loc
  image: string
  desc: Loc
  signature: Loc[]
}

export const DINING: Dining[] = [
  {
    id: 'ember',
    property: 'qamar',
    name: L('Ember', 'إمبر'),
    cuisine: L('Open-fire desert kitchen', 'مطبخ صحراوي على النار'),
    hours: L('Dinner 7:00 – 10:30 PM', 'العشاء 7:00 – 10:30 مساءً'),
    dress: L('Barefoot is fine', 'حافي القدمين مقبول'),
    image: '/img/dining-qamar.webp',
    desc: L(
      'One long table under canvas, one fire, one menu. Ember cooks over acacia coals and serves whatever the oasis and the market sent that morning: flatbread from the ashes, lamb on a hook, vegetables buried until they soften.',
      'طاولة طويلة تحت القماش، ونار واحدة، وقائمة واحدة. يطهو «إمبر» على جمر السنط ويقدّم ما أرسلته الواحة والسوق في الصباح: خبز من الرماد، ولحم على خطاف، وخضار مدفونة حتى تلين.'
    ),
    signature: [L('Lamb on the hook, cumin salt', 'لحم على الخطاف بملح الكمون'), L('Bread from the ashes, olive oil', 'خبز من الرماد بزيت الزيتون'), L('Buried aubergine, tahini, pomegranate', 'باذنجان مدفون بالطحينة والرمان')],
  },
  {
    id: 'salt',
    property: 'bahriya',
    name: L('Salt', 'سولت'),
    cuisine: L('Seafood, charcoal, no walls', 'مأكولات بحرية على الفحم، بلا جدران'),
    hours: L('Lunch 12:30 – 3:00 PM · Dinner 7:00 – 10:00 PM', 'الغداء 12:30 – 3:00 · العشاء 7:00 – 10:00'),
    dress: L('Resort, and a hat', 'ملابس منتجع وقبعة'),
    image: '/img/dining-bahriya.webp',
    desc: L(
      'A grill on the sand under a slatted roof. The catch is on ice at noon; you choose, and it comes back whole with lemon, burnt bread and a bowl of salt from the north of the island.',
      'شواية على الرمل تحت سقف من الشرائح. الصيد على الثلج ظهرًا؛ تختار، ويعود كاملًا مع الليمون والخبز المحروق ووعاء ملح من شمال الجزيرة.'
    ),
    signature: [L('Whole grouper, charcoal', 'هامور كامل على الفحم'), L('Squid, lemon, chilli', 'حبار بالليمون والفلفل'), L('Island salt, three ages', 'ملح الجزيرة، ثلاث أعمار')],
  },
  {
    id: 'orchard',
    property: 'ward',
    name: L('Orchard', 'الأوركارد'),
    cuisine: L('Farm table, written each morning', 'طاولة مزرعة تُكتب كل صباح'),
    hours: L('Lunch 1:00 PM · Dinner 7:30 PM', 'الغداء 1:00 ظهرًا · العشاء 7:30 مساءً'),
    dress: L('Whatever is warm', 'ما يكفي للدفء'),
    image: '/img/dining-ward.webp',
    desc: L(
      'The old farm kitchen with a longer table. Two hundred metres of beds, a fig wall and a herb terrace decide the menu; the bread is baked twice a day and the olive oil is from the slope below the house.',
      'مطبخ المزرعة القديم مع طاولة أطول. مئتا متر من الأحواض وجدار تين ومصطبة أعشاب تحدد القائمة؛ ويُخبز الخبز مرتين يوميًا، والزيت من المنحدر تحت البيت.'
    ),
    signature: [L('Tomatoes, six kinds, cold', 'طماطم، ستة أصناف، باردة'), L('Lamb from the valley, slow', 'لحم من الوادي، على مهل'), L('Figs, honey, sheep’s yoghurt', 'تين وعسل ولبن غنم')],
  },
  {
    id: 'lantern',
    property: 'layl',
    name: L('Lantern', 'لانترن'),
    cuisine: L('Small plates of the old Levant', 'أطباق صغيرة من المشرق القديم'),
    hours: L('Dinner 7:00 PM – midnight', 'العشاء 7:00 مساءً – منتصف الليل'),
    dress: L('Smart, not formal', 'أنيق بلا رسمية'),
    image: '/img/dining-layl.webp',
    desc: L(
      'The roof of the palace, set with small tables, string lights and a view of the minaret on one side and the sea on the other. Twelve small plates, changed weekly, and a list of arak and old wine.',
      'سطح القصر، بطاولات صغيرة وأضواء معلقة وإطلالة على المئذنة من جهة والبحر من جهة. اثنا عشر طبقًا صغيرًا تتغير أسبوعيًا، وقائمة عرق ونبيذ قديم.'
    ),
    signature: [L('Hummus with lamb and pine', 'حمّص باللحم والصنوبر'), L('Sea bass, tahini, sumac', 'قاروص بالطحينة والسماق'), L('Pistachio, rose, ice', 'فستق وورد ومثلجات')],
  },
]

export const SPA_TREATMENTS: { name: Loc; time: number; price: number; desc: Loc }[] = [
  { name: L('Hammam ritual', 'طقس الحمّام'), time: 90, price: 180, desc: L('Black soap, steam, a kessa glove and a long rinse, finished with mint tea.', 'صابون أسود وبخار وقفاز كيسّا وشطف طويل، ويُختم بشاي النعناع.') },
  { name: L('Desert stone massage', 'مساج حجارة الصحراء'), time: 75, price: 210, desc: L('Warm stones and slow pressure with a juniper oil, for legs that have walked in sand.', 'حجارة دافئة وضغط بطيء بزيت العرعر، لسيقان مشت في الرمل.') },
  { name: L('Salt and reef body polish', 'تقشير الملح والشعاب'), time: 60, price: 160, desc: L('Island salt, coconut oil, and a cool shower under the louvres.', 'ملح الجزيرة وزيت جوز الهند ودش بارد تحت المصاريع.') },
  { name: L('Olive and honey facial', 'علاج الوجه بالزيتون والعسل'), time: 60, price: 150, desc: L('Oil from the terraces, honey from the hives below the farm, and nothing else.', 'زيت من المصاطب وعسل من خلايا تحت المزرعة، ولا شيء آخر.') },
  { name: L('Sunset ritual for two', 'طقس الغروب لشخصين'), time: 120, price: 420, desc: L('Two therapists, one open terrace, and the light going down over the water or the dunes.', 'معالجان، وشرفة مفتوحة، والضوء ينزل على الماء أو الكثبان.') },
  { name: L('Sound bath at dusk', 'حمّام صوتي عند الغسق'), time: 45, price: 90, desc: L('Bowls and a low drum in the vaulted room, with blankets and no talking.', 'أوعية وطبل منخفض في الغرفة المقببة، مع أغطية وبلا كلام.') },
]

export const SPA_FACILITIES: Loc[] = [
  L('Thermal pool and cold plunge', 'مسبح حراري وغطسة باردة'),
  L('Hammam of local marble', 'حمّام من رخام محلي'),
  L('Two treatment rooms, one for couples', 'غرفتا علاج، إحداهما لشخصين'),
  L('Steam, sauna and a quiet room', 'بخار وساونا وغرفة سكون'),
  L('Morning yoga on the terrace', 'يوغا صباحية على الشرفة'),
  L('Herbal tea bar, open all day', 'بار شاي أعشاب مفتوح طوال اليوم'),
]

export type Experience = {
  id: string
  title: Loc
  property: string
  time: Loc
  price: number | null
  image: string
  desc: Loc
}

export const EXPERIENCES: Experience[] = [
  {
    id: 'dune-walk',
    title: L('Dune walk at first light', 'مشي الكثبان عند أول الضوء'),
    property: 'qamar',
    time: L('2 hours, before sunrise', 'ساعتان، قبل الشروق'),
    price: null,
    image: '/img/exp-dunes.webp',
    desc: L('A guide walks you out while the sand is still cool. No vehicle, no music, tea at the top of the third ridge.', 'مرشد يصحبك قبل أن يسخن الرمل. بلا سيارة ولا موسيقى، وشاي على قمة الحاجز الثالث.'),
  },
  {
    id: 'stars',
    title: L('Stargazing with an astronomer', 'مراقبة النجوم مع عالم فلك'),
    property: 'qamar',
    time: L('90 minutes, after dinner', '90 دقيقة، بعد العشاء'),
    price: 120,
    image: '/img/exp-stars.webp',
    desc: L('A small telescope, a red torch and a patient explanation of what you are looking at.', 'تلسكوب صغير ومصباح أحمر وشرح صبور لما تنظر إليه.'),
  },
  {
    id: 'reef',
    title: L('Reef snorkel safari', 'رحلة غطس على الشعاب'),
    property: 'bahriya',
    time: L('3 hours, morning or afternoon', '3 ساعات، صباحًا أو عصرًا'),
    price: 180,
    image: '/img/exp-reef.webp',
    desc: L('Two sites by boat with a marine guide, kit included, and a towel that is warm when you come back.', 'موقعان بالقارب مع مرشد بحري، والعدة مشمولة، ومنشفة دافئة عند العودة.'),
  },
  {
    id: 'sail',
    title: L('Sunset sail on a wooden boat', 'إبحار الغروب على قارب خشبي'),
    property: 'bahriya',
    time: L('2 hours, from 5:00 PM', 'ساعتان، من 5:00 مساءً'),
    price: 240,
    image: '/img/exp-sea.webp',
    desc: L('A traditional hull, a lateen sail, flat water and a low sun. Bring a hat and nothing else.', 'هيكل تقليدي وشراع مثلث وماء هادئ وشمس منخفضة. أحضر قبعة ولا شيء غيرها.'),
  },
  {
    id: 'olive',
    title: L('Olive harvest and the mill', 'حصاد الزيتون والمعصرة'),
    property: 'ward',
    time: L('4 hours, October to November', '4 ساعات، أكتوبر إلى نوفمبر'),
    price: 95,
    image: '/img/exp-olive.webp',
    desc: L('Pick with the team, then follow the fruit down to the valley mill and taste the oil while it is still warm.', 'اقطف مع الفريق، ثم تابع الثمر إلى معصرة الوادي وتذوّق الزيت وهو دافئ.'),
  },
  {
    id: 'souk',
    title: L('Old town walk and tasting', 'مشي في المدينة القديمة وتذوّق'),
    property: 'layl',
    time: L('3 hours, late afternoon', '3 ساعات، آخر النهار'),
    price: 110,
    image: '/img/exp-souk.webp',
    desc: L('Spice sacks, brass, and three stops to eat standing up, led by someone who grew up in the quarter.', 'أكياس التوابل والنحاس وثلاث وقفات للأكل واقفًا، مع من نشأ في الحي.'),
  },
]

export type Offer = {
  id: string
  title: Loc
  kicker: Loc
  desc: Loc
  includes: Loc[]
  until: Loc
  price?: Loc
  image: string
  houses: string[]
}

export const OFFERS: Offer[] = [
  {
    id: 'fourth-night',
    title: L('The fourth night is ours', 'الليلة الرابعة علينا'),
    kicker: L('Qamar & Layl', 'قمر وليل'),
    desc: L('Book three nights at Qamar or Layl and the fourth is on the house, with breakfast and one hammam ritual included.', 'احجز ثلاث ليالٍ في قمر أو ليل والرابعة علينا، مع الفطور وطقس حمّام واحد.'),
    includes: [L('Fourth night free', 'الليلة الرابعة مجانًا'), L('Breakfast daily', 'الفطور يوميًا'), L('One hammam ritual', 'طقس حمّام واحد')],
    until: L('Stays until 31 March 2027', 'للإقامات حتى 31 مارس 2027'),
    image: '/img/hero-qamar.webp',
    houses: ['qamar', 'layl'],
  },
  {
    id: 'long-lunch',
    title: L('Long weekend, long lunch', 'نهاية أسبوع طويلة وغداء طويل'),
    kicker: L('Ward', 'ورد'),
    desc: L('Two nights at the farm with a four-hour lunch under the fig tree, wine from the valley and a walk with the gardener.', 'ليلتان في المزرعة مع غداء أربع ساعات تحت شجرة التين، ونبيذ من الوادي، وجولة مع البستاني.'),
    includes: [L('Two nights', 'ليلتان'), L('Lunch for two', 'غداء لشخصين'), L('Garden walk', 'جولة في الحديقة')],
    until: L('Stays until 30 June 2027', 'للإقامات حتى 30 يونيو 2027'),
    price: L('From $1,180 for two', 'من 1,180 دولارًا لشخصين'),
    image: '/img/dining-ward.webp',
    houses: ['ward'],
  },
  {
    id: 'winter-sun',
    title: L('Winter sun, five nights', 'شمس الشتاء، خمس ليالٍ'),
    kicker: L('Bahriya', 'بحرية'),
    desc: L('Five nights on the island with both airport transfers, a reef safari and dinner on the sand on your first evening.', 'خمس ليالٍ في الجزيرة مع النقل من المطار وإليه، ورحلة شعاب، وعشاء على الرمل في أول مساء.'),
    includes: [L('Five nights', 'خمس ليالٍ'), L('Transfers both ways', 'النقل ذهابًا وعودة'), L('Reef safari', 'رحلة شعاب')],
    until: L('Stays January to March 2027', 'للإقامات من يناير إلى مارس 2027'),
    price: L('From $2,650 for two', 'من 2,650 دولارًا لشخصين'),
    image: '/img/hero-bahriya.webp',
    houses: ['bahriya'],
  },
  {
    id: 'whole-house',
    title: L('The whole house', 'البيت كله'),
    kicker: L('Ward', 'ورد'),
    desc: L('Take the farm for a week, up to twelve guests: every room, the kitchen garden, the cook and the long table.', 'خذ المزرعة أسبوعًا، حتى اثني عشر ضيفًا: كل الغرف، وحديقة المطبخ، والطاهي، والطاولة الطويلة.'),
    includes: [L('Seven nights, exclusive', 'سبع ليالٍ حصرية'), L('All meals for twelve', 'كل الوجبات لاثني عشر'), L('Two guided walks', 'جولتان بمرشد')],
    until: L('Subject to availability', 'حسب الإتاحة'),
    price: L('From $9,400', 'من 9,400 دولارًا'),
    image: '/img/hero-ward.webp',
    houses: ['ward'],
  },
]

export type JournalPost = {
  slug: string
  title: Loc
  category: Loc
  date: string
  excerpt: Loc
  image: string
  body: Loc[]
}

export const JOURNAL: JournalPost[] = [
  {
    slug: 'building-with-sand',
    title: L('On building with sand', 'عن البناء بالرمل'),
    category: L('Design', 'التصميم'),
    date: '2026-11-18',
    excerpt: L('Why our desert house has no corridor, and what a mason from the oasis taught us about walls that breathe.', 'لماذا لا يوجد ممر في بيت الصحراء، وما علّمناه بنّاء من الواحة عن الجدران التي تتنفس.'),
    image: '/img/j-arch.webp',
    body: [
      L(
        'The first plan for Qamar had a corridor. It was efficient, it was air-conditioned, and the moment we walked it on site we knew it was wrong: a corridor is a promise that the outside is a problem.',
        'كان في مخطط قمر الأول ممر. كان عمليًا ومكيّفًا، وفي اللحظة التي مشيناه في الموقع عرفنا أنه خطأ: الممر وعد بأن الخارج مشكلة.'
      ),
      L(
        'So we took it out. Each suite now opens directly onto sand, which means the wind is your corridor and the shade of the wall is your lobby. The mason from the oasis built the walls 60 centimetres thick, of local stone and lime, and they hold the cool of the night until four in the afternoon.',
        'فأزلناه. كل جناح يفتح الآن مباشرة على الرمل، أي أن الريح ممرك وظل الجدار بهوك. بنى البنّاء من الواحة الجدران بسمك 60 سنتيمترًا، من حجر محلي وجير، فتحفظ برودة الليل حتى الرابعة بعد الظهر.'
      ),
      L(
        'Lime plaster, unlike cement, lets the wall breathe. In a place where the day is 40 degrees and the night is 12, that difference is the whole building. It also means the walls change colour through the year, which we did not plan and would not give up.',
        'الجص الجيري، خلافًا للأسمنت، يدع الجدار يتنفس. في مكان يكون فيه النهار 40 درجة والليل 12، هذا الفرق هو المبنى كله. ويعني أيضًا أن الجدران تغيّر لونها عبر السنة، وهو ما لم نخططه ولن نتنازل عنه.'
      ),
      L(
        'If you come to Qamar, look at the wall by the fire at about five. It goes from sand to rose in about twenty minutes. That is the building doing its work.',
        'إن جئت إلى قمر، انظر إلى الجدار عند النار نحو الخامسة. يتحول من الرملي إلى الوردي في نحو عشرين دقيقة. هذا هو المبنى وهو يعمل.'
      ),
    ],
  },
  {
    slug: 'fire-salt-patience',
    title: L('Fire, salt, patience: the kitchen at Ember', 'نار وملح وصبر: مطبخ إمبر'),
    category: L('Food', 'الطعام'),
    date: '2026-10-30',
    excerpt: L('Three ingredients, one fire, and a cook who refuses to hurry lamb.', 'ثلاثة مكونات ونار واحدة وطاهٍ يرفض أن يستعجل اللحم.'),
    image: '/img/j-cuisine.webp',
    body: [
      L(
        'The kitchen at Ember is a fire pit, a stone bench and a shelf. There is no oven, no induction hob and no microwave. Everything that leaves the pass has been near the coals.',
        'مطبخ إمبر حفرة نار ومقعد حجري ورف. لا فرن ولا موقد كهربائي ولا ميكروويف. كل ما يخرج من المطبخ مرّ قريبًا من الجمر.'
      ),
      L(
        'Acacia burns hot and long. We light it at four, cook flatbread in the ashes at seven, and hang the lamb at seven-thirty. It comes down at nine. If you are hungry at eight, you eat bread and aubergine and you wait.',
        'السنط يحترق حارًا وطويلًا. نشعله في الرابعة، ونخبز الخبز في الرماد في السابعة، ونعلّق اللحم في السابعة والنصف. ينزل في التاسعة. إن كنت جائعًا في الثامنة تأكل خبزًا وباذنجانًا وتنتظر.'
      ),
      L(
        'People ask for the recipe. There isn\'t one that survives the trip home: the salt comes from the north of the island, the cumin is ground that morning, and the fire is never the same twice.',
        'يسأل الناس عن الوصفة. لا توجد وصفة تنجو من الرحلة إلى البيت: الملح من شمال الجزيرة، والكمون يُطحن في الصباح، والنار لا تتكرر مرتين.'
      ),
    ],
  },
  {
    slug: 'what-the-weavers-taught-us',
    title: L('What the weavers taught us', 'ما علّمنا النسّاجون'),
    category: L('Craft', 'الحِرفة'),
    date: '2026-09-12',
    excerpt: L('Fourteen blankets, six months, and a decision not to buy anything we could have made.', 'أربعة عشر غطاءً وستة أشهر وقرار ألا نشتري ما كان يمكننا صناعته.'),
    image: '/img/j-craft.webp',
    body: [
      L(
        'Every bed at Ward has a wool blanket woven within forty kilometres of the farm. This sounds like a marketing line; it began as a practical problem, because the rooms are heated by stoves and the nights are cold.',
        'كل سرير في ورد عليه غطاء صوف نُسج على بعد أربعين كيلومترًا من المزرعة. يبدو هذا كلامًا تسويقيًا؛ لكنه بدأ كمشكلة عملية، لأن الغرف تُدفأ بالمواقد والليالي باردة.'
      ),
      L(
        'We found a workshop with four looms and two remaining weavers, and asked for fourteen blankets in undyed and madder tones. It took six months. The first three had to be redone because we had asked for a weight that was too light to be warm.',
        'وجدنا ورشة فيها أربعة أنوال ونسّاجان باقيان، وطلبنا أربعة عشر غطاءً بألوان غير مصبوغة ودرجات الفوة. استغرق ستة أشهر. أُعيد عمل الثلاثة الأولى لأننا طلبنا وزنًا أخف من أن يدفئ.'
      ),
      L(
        'Now guests ask where the blankets come from, and we tell them, and some of them walk down to the workshop. That is the whole point of building slowly: the building keeps making introductions.',
        'الآن يسأل الضيوف من أين الأغطية، فنخبرهم، وبعضهم يمشي إلى الورشة. هذا هو معنى البناء على مهل: المبنى نفسه يقدّم التعارف.'
      ),
    ],
  },
  {
    slug: 'a-season-of-flamingos',
    title: L('A season of flamingos', 'موسم الفلامنغو'),
    category: L('Nature', 'الطبيعة'),
    date: '2026-08-04',
    excerpt: L('The salt lake two hours from Layl turns pink for six weeks a year. We take one boat, and no more.', 'بحيرة الملح على بعد ساعتين من ليل تتحول إلى الوردي ستة أسابيع في السنة. نأخذ قاربًا واحدًا، ولا أكثر.'),
    image: '/img/j-wildlife.webp',
    body: [
      L(
        'Two hours inland from the old quarter there is a salt lake that, for about six weeks in late summer, holds several thousand flamingos. The water is shallow, the light is low, and the whole thing looks invented.',
        'على بعد ساعتين في الداخل من الحي القديم بحيرة ملح تضم، نحو ستة أسابيع في آخر الصيف، عدة آلاف من طيور الفلامنغو. الماء ضحل والضوء منخفض والمنظر كله يبدو مختلقًا.'
      ),
      L(
        'We run one boat, once a day, with a guide who has counted birds there for eleven years. No drones, no engines near the flock, no landing on the nesting bank. If the count is low, we do not go.',
        'نشغّل قاربًا واحدًا، مرة في اليوم، مع مرشد يعدّ الطيور هناك منذ أحد عشر عامًا. لا طائرات مسيّرة ولا محركات قرب السرب ولا نزول على بنك التعشيش. إن كان العدد قليلًا لا نذهب.'
      ),
      L(
        'The reason to write about it is not the birds. It is that a place can be extraordinary and still need to be left mostly alone, and that a hotel can decide to send one boat instead of six.',
        'السبب في الكتابة ليس الطيور. بل أن المكان يمكن أن يكون استثنائيًا ويظل بحاجة إلى أن يُترك وشأنه غالبًا، وأن فندقًا يمكن أن يقرر إرسال قارب واحد بدل ستة.'
      ),
    ],
  },
]

export const WEDDINGS = {
  packages: [
    {
      name: L('The Courtyard', 'الفناء'),
      guests: L('Up to 40 guests', 'حتى 40 ضيفًا'),
      from: 18000,
      desc: L('Layl, in the orange courtyard and the roof: ceremony at dusk, dinner under the arches, dancing until one.', 'ليل، في فناء البرتقال والسطح: مراسم عند الغسق، وعشاء تحت الأقواس، ورقص حتى الواحدة.'),
      includes: [L('Ceremony and dinner', 'المراسم والعشاء'), L('Sixteen rooms for two nights', 'ست عشرة غرفة لليلتين'), L('Florals and candles', 'زهور وشموع'), L('Dedicated planner', 'مخطّط مخصص')],
    },
    {
      name: L('The Dune', 'الكثيب'),
      guests: L('Up to 80 guests', 'حتى 80 ضيفًا'),
      from: 32000,
      desc: L('Qamar, in the valley: ceremony on the sand at blue hour, dinner at one long table, and the fire kept going until the last guest.', 'قمر، في الوادي: مراسم على الرمل في الساعة الزرقاء، وعشاء على طاولة واحدة طويلة، والنار تبقى حتى آخر ضيف.'),
      includes: [L('Exclusive use of the camp', 'استخدام حصري للمخيم'), L('Twenty suites for three nights', 'عشرون جناحًا لثلاث ليالٍ'), L('Full board for all guests', 'إقامة كاملة لكل الضيوف'), L('Music and lighting', 'موسيقى وإضاءة')],
    },
    {
      name: L('The Island', 'الجزيرة'),
      guests: L('Up to 120 guests', 'حتى 120 ضيفًا'),
      from: 58000,
      desc: L('Bahriya, for three days: welcome dinner on the sand, ceremony at the water, and the whole island to yourselves.', 'بحرية، لثلاثة أيام: عشاء ترحيبي على الرمل، ومراسم عند الماء، والجزيرة كلها لكم.'),
      includes: [L('Exclusive island use', 'استخدام حصري للجزيرة'), L('All eighteen keys for three nights', 'كل المفاتيح الثمانية عشر لثلاث ليالٍ'), L('Boats and transfers', 'قوارب ونقل'), L('Full planning team', 'فريق تخطيط كامل')],
    },
  ],
  process: [
    { title: L('A conversation', 'حديث'), body: L('Tell us the date, the number of guests and the feeling you want. We answer within one working day.', 'أخبرنا بالتاريخ وعدد الضيوف والإحساس الذي تريده. نجيب خلال يوم عمل واحد.') },
    { title: L('A site visit', 'زيارة الموقع'), body: L('Come and walk the house with the planner. Lunch is on us, and the light at six is the reason to come at six.', 'تعال وتجول في البيت مع المخطّط. الغداء علينا، والضوء في السادسة هو سبب المجيء في السادسة.') },
    { title: L('The plan', 'الخطة'), body: L('One document: rooms, menu, music, timings, and a single number. No surprises after that.', 'وثيقة واحدة: الغرف والقائمة والموسيقى والمواعيد ورقم واحد. لا مفاجآت بعد ذلك.') },
    { title: L('The day', 'اليوم'), body: L('A team of twelve, a planner with a radio, and nothing for you to hold except a glass.', 'فريق من اثني عشر، ومخطّط بجهاز لاسلكي، ولا شيء تحمله سوى كأس.') },
  ],
}

export const GALLERY: { src: string; caption: Loc; span: string; ratio: string }[] = [
  { src: '/img/hero-home.webp', caption: L('Qamar, the pool at golden hour', 'قمر، المسبح في الساعة الذهبية'), span: 'span-8', ratio: 'ratio-169' },
  { src: '/img/room-dune-suite.webp', caption: L('Dune Suite, morning', 'جناح الكثيب، صباحًا'), span: 'span-4', ratio: 'ratio-45' },
  { src: '/img/hero-bahriya.webp', caption: L('Bahriya from the air', 'بحرية من الجو'), span: 'span-4', ratio: 'ratio-45' },
  { src: '/img/hero-layl.webp', caption: L('The palace courtyard at night', 'فناء القصر ليلًا'), span: 'span-8', ratio: 'ratio-169' },
  { src: '/img/room-lantern-suite.webp', caption: L('Lantern Suite', 'جناح الفانوس'), span: 'span-6', ratio: 'ratio-32' },
  { src: '/img/hero-ward.webp', caption: L('Ward in the mist', 'ورد في الضباب'), span: 'span-6', ratio: 'ratio-32' },
  { src: '/img/spa-hammam.webp', caption: L('The hammam, Layl', 'الحمّام، ليل'), span: 'span-4', ratio: 'ratio-45' },
  { src: '/img/dining-qamar.webp', caption: L('Ember, before service', 'إمبر، قبل الخدمة'), span: 'span-4', ratio: 'ratio-45' },
  { src: '/img/exp-reef.webp', caption: L('The house reef', 'شعاب البيت'), span: 'span-4', ratio: 'ratio-45' },
  { src: '/img/gal-arch.webp', caption: L('Arches, mid-afternoon', 'أقواس، بعد الظهر'), span: 'span-6', ratio: 'ratio-32' },
  { src: '/img/gal-pool-night.webp', caption: L('Water after dark', 'الماء بعد العتمة'), span: 'span-6', ratio: 'ratio-32' },
  { src: '/img/wedding-feast.webp', caption: L('A long table under the olives', 'طاولة طويلة تحت الزيتون'), span: 'span-4', ratio: 'ratio-45' },
  { src: '/img/exp-dunes.webp', caption: L('First light, third ridge', 'أول الضوء، الحاجز الثالث'), span: 'span-4', ratio: 'ratio-45' },
  { src: '/img/gal-beach.webp', caption: L('The quiet end of the beach', 'الطرف الهادئ من الشاطئ'), span: 'span-4', ratio: 'ratio-45' },
  { src: '/img/room-bahriya-residence.webp', caption: L('The beach residence', 'المسكن على الشاطئ'), span: 'span-8', ratio: 'ratio-169' },
  { src: '/img/gal-detail.webp', caption: L('Cups, made an hour away', 'أكواب، صُنعت على بعد ساعة'), span: 'span-4', ratio: 'ratio-45' },
  { src: '/img/room-olive-terrace.webp', caption: L('Olive Terrace Room', 'غرفة مصطبة الزيتون'), span: 'span-6', ratio: 'ratio-32' },
  { src: '/img/hero-weddings.webp', caption: L('The aisle, before guests', 'الممر، قبل الضيوف'), span: 'span-6', ratio: 'ratio-32' },
]

export const FAQ: { q: Loc; a: Loc }[] = [
  { q: L('Is this a real hotel group?', 'هل هذه مجموعة فنادق حقيقية؟'), a: L('No. AZAL is a fictional brand built as a design demonstration. Every house, rate and story here is invented, and no reservations are taken or charged.', 'لا. أزل علامة خيالية صُنعت كنموذج تصميم. كل بيت وسعر وحكاية هنا مختلقة، ولا تُقبل حجوزات ولا تُخصم مبالغ.') },
  { q: L('How do I hold a room?', 'كيف أحفظ غرفة؟'), a: L('Use the booking page: choose dates, house, room and extras, and you will get a reference and a calendar file. The reference is stored in this browser only.', 'استخدم صفحة الحجز: اختر التواريخ والبيت والغرفة والإضافات، وستحصل على رقم وملف تقويم. يُحفظ الرقم في هذا المتصفح فقط.') },
  { q: L('What is included in the rate?', 'ما المشمول في السعر؟'), a: L('Breakfast, taxes and service are shown separately at checkout. Transfers, spa treatments and private dinners are optional extras.', 'يظهر الفطور والضرائب والخدمة منفصلة عند المراجعة. النقل وعلاجات السبا والعشاء الخاص إضافات اختيارية.') },
  { q: L('Can I bring children?', 'هل يمكنني إحضار الأطفال؟'), a: L('Yes at Bahriya, Ward and Layl. Qamar is quiet by design and welcomes guests over twelve.', 'نعم في بحرية وورد وليل. قمر هادئ بطبيعته ويستقبل الضيوف فوق الثانية عشرة.') },
  { q: L('How do I reach each house?', 'كيف أصل إلى كل بيت؟'), a: L('Each house page lists its distance from the nearest gate, port or village. Transfers can be added to any reservation.', 'كل صفحة بيت تذكر المسافة من أقرب بوابة أو ميناء أو قرية. يمكن إضافة النقل إلى أي حجز.') },
  { q: L('What about accessibility?', 'وماذا عن إمكانية الوصول؟'), a: L('Bahriya and Layl have step-free routes to rooms, restaurants and the spa. Qamar is sand and stone, and we will say honestly if it will not suit you.', 'بحرية وليل لهما مسارات بلا درجات إلى الغرف والمطاعم والسبا. قمر رمل وحجر، وسنقول بصراحة إن لم يكن مناسبًا لك.') },
]

export const GROUP_STATS = [
  { n: '4', label: L('Houses', 'بيوت') },
  { n: '68', label: L('Keys', 'وحدة') },
  { n: '12', label: L('Room types', 'نوع غرفة') },
  { n: '4', label: L('Restaurants', 'مطاعم') },
]
