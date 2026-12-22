import { L, type Loc } from '../i18n'

export type Room = {
  id: string
  property: string
  name: Loc
  size: number
  guests: number
  beds: Loc
  view: Loc
  rate: number
  image: string
  desc: Loc
  amenities: Loc[]
}

export type Property = {
  slug: string
  name: Loc
  kicker: Loc
  tagline: Loc
  region: Loc
  hero: string
  card: string
  accent: string
  intro: Loc
  story: Loc[]
  facts: { k: Loc; v: Loc }[]
  highlights: { title: Loc; body: Loc; image: string }[]
  diningId: string
  experiences: string[]
}

export const PROPERTIES: Property[] = [
  {
    slug: 'qamar',
    name: L('Qamar', 'قمر'),
    kicker: L('The desert house', 'بيت الصحراء'),
    tagline: L('Twenty tented suites on the floor of a dune valley', 'عشرون جناحًا من القماش في قلب وادٍ بين الكثبان'),
    region: L('Wadi Qamar, Western Desert', 'وادي قمر، الصحراء الغربية'),
    hero: '/img/hero-qamar.webp',
    card: '/img/hero-qamar.webp',
    accent: '#A6603C',
    intro: L(
      'A camp of canvas and stone at the bottom of a valley, arranged around a fire that is lit at dusk and kept going until the last guest leaves it. There is no lobby, no corridor, no lift: you walk from your tent to dinner across sand.',
      'مخيم من القماش والحجر في قاع وادٍ، يلتف حول نار تُشعل عند الغروب وتبقى حتى يتركها آخر ضيف. لا بهو ولا ممرات ولا مصاعد: تمشي من خيمتك إلى العشاء على الرمل.'
    ),
    story: [
      L(
        'We built Qamar slowly, over four winters, with a mason from the oasis and a tentmaker who has made canvas for three generations of the same family. Nothing was brought in that could be made within a day of the site.',
        'بنينا قمر على مهل، على مدى أربعة شتاءات، مع بنّاء من الواحة وصانع خيام يصنع القماش للجيل الثالث من العائلة نفسها. لم ندخل شيئًا كان يمكن صناعته على بُعد يوم من الموقع.'
      ),
      L(
        'Each of the twenty suites opens on one direction and closes on the others, so that you see dune and sky and nothing of your neighbour. The walls are lime plaster over stone; the ceilings are canvas; the floors are flatweave and cool tile.',
        'كل جناح من العشرين يفتح على جهة واحدة وينغلق على غيرها، فترى الكثيب والسماء ولا ترى جارك. الجدران جصّ جيري على حجر، والأسقف قماش، والأرضيات سجاد مسطح وبلاط بارد.'
      ),
      L(
        'Days are for walking, reading, and the long lunch. Evenings belong to the fire and to Ember, our open-fire kitchen, where dinner is cooked in front of you and served under the stars.',
        'النهارات للمشي والقراءة والغداء الطويل. الأمسيات للنار ولمطعم «إمبر» حيث يُطهى العشاء أمامك ويُقدَّم تحت النجوم.'
      ),
    ],
    facts: [
      { k: L('Setting', 'الموقع'), v: L('Floor of a dune valley', 'قاع وادٍ بين الكثبان') },
      { k: L('Keys', 'عدد الوحدات'), v: L('20 tented suites', '20 جناحًا من القماش') },
      { k: L('From the gate', 'من البوابة'), v: L('45 minutes by road', '45 دقيقة بالسيارة') },
      { k: L('Season', 'الموسم'), v: L('October to April', 'أكتوبر إلى أبريل') },
    ],
    highlights: [
      {
        title: L('No walls between you and the sky', 'لا جدران بينك وبين السماء'),
        body: L('Every suite has a private terrace with a daybed, a fire bowl and a horizon. At night the camp dims to lantern light so the stars do the rest.', 'كل جناح له شرفة خاصة بسرير نهاري ووعاء نار وأفق. في الليل يخفت المخيم إلى ضوء الفوانيس لتتولى النجوم الباقي.'),
        image: '/img/gal-pool-night.webp',
      },
      {
        title: L('A kitchen built on fire', 'مطبخ قائم على النار'),
        body: L('Ember cooks over acacia coals: flatbread in the ashes, lamb on a hook, vegetables buried until they soften. The menu changes with what the oasis sends that morning.', 'يطهو «إمبر» على جمر السنط: خبز في الرماد، لحم على خطاف، خضار مدفونة حتى تلين. تتغير القائمة بحسب ما ترسله الواحة في الصباح.'),
        image: '/img/dining-qamar.webp',
      },
      {
        title: L('Silence, measured in dunes', 'سكون يُقاس بالكثبان'),
        body: L('Our guides walk you out before sunrise, when the sand is still cool and the only sound is your own step. Two hours, no vehicle, no music.', 'يصطحبك مرشدونا قبل الشروق حين يكون الرمل باردًا والصوت الوحيد هو خطوك. ساعتان، بلا سيارة ولا موسيقى.'),
        image: '/img/exp-dunes.webp',
      },
    ],
    diningId: 'ember',
    experiences: ['dune-walk', 'stars'],
  },
  {
    slug: 'bahriya',
    name: L('Bahriya', 'بحرية'),
    kicker: L('The island house', 'بيت الجزيرة'),
    tagline: L('Six overwater villas above a reef, on a private island', 'ست فيلات فوق الماء على شعاب مرجانية، في جزيرة خاصة'),
    region: L('Ras Samra, Red Sea', 'رأس سمرة، البحر الأحمر'),
    hero: '/img/hero-bahriya.webp',
    card: '/img/hero-bahriya.webp',
    accent: '#1D4B45',
    intro: L(
      'A crescent of white sand with eighteen keys, six of them standing in the water on slim timber walkways. The reef begins at the end of the jetty: you can be swimming over coral four minutes after leaving your room.',
      'هلال من الرمل الأبيض فيه ثمانية عشر مفتاحًا، ستة منها قائمة في الماء على ممرات خشبية رقيقة. تبدأ الشعاب عند نهاية الرصيف: يمكنك السباحة فوق المرجان بعد أربع دقائق من مغادرة غرفتك.'
    ),
    story: [
      L(
        'The island had a fishing camp on it when we found it. We kept the jetty, rebuilt the two stone houses with the same coral-block walls, and added the villas on screw piles so that nothing touches the reef.',
        'كان في الجزيرة مخيم صيادين حين وجدناها. أبقينا الرصيف، وأعدنا بناء البيتين الحجريين بالجدران نفسها من كتل المرجان، وأضفنا الفيلات على ركائز لولبية حتى لا يلمس شيء الشعاب.'
      ),
      L(
        'Water is the whole architecture here: every room faces west, and the shutters are louvred so the sea comes in as light rather than as glare. The pool is fresh water, small and cold, for the middle of the day.',
        'الماء هو العمارة كلها هنا: كل غرفة تواجه الغرب، والمصاريع مكسوة بألواح خشبية ليدخل البحر ضوءًا لا وهجًا. المسبح ماء عذب، صغير وبارد، لوسط النهار.'
      ),
      L(
        'Dinner is whatever the boats bring in: grouper, squid, sometimes a single great tuna that feeds the island for two nights. Salt, our grill on the sand, cooks it whole over charcoal.',
        'العشاء هو ما تجلبه القوارب: هامور، حبار، وأحيانًا تونة كبيرة واحدة تكفي الجزيرة لليلتين. «سولت»، مشوانا على الرمل، يطهوها كاملة على الفحم.'
      ),
    ],
    facts: [
      { k: L('Setting', 'الموقع'), v: L('Private island, reef at the jetty', 'جزيرة خاصة، الشعاب عند الرصيف') },
      { k: L('Keys', 'عدد الوحدات'), v: L('18 rooms and villas', '18 غرفة وفيلا') },
      { k: L('From the shore', 'من الساحل'), v: L('25 minutes by boat', '25 دقيقة بالقارب') },
      { k: L('Season', 'الموسم'), v: L('All year', 'طوال العام') },
    ],
    highlights: [
      {
        title: L('The reef at your door', 'الشعاب عند بابك'),
        body: L('Masks, fins and a guide are at the jetty from seven in the morning. The house reef is shallow, calm and easy, and we keep a boat for the outer walls.', 'الأقنعة والزعانف والمرشد عند الرصيف من السابعة صباحًا. شعاب البيت ضحلة وهادئة وسهلة، ولدينا قارب للجدران الخارجية.'),
        image: '/img/exp-reef.webp',
      },
      {
        title: L('A grill on the sand', 'شواية على الرمل'),
        body: L('Salt has no walls, only a slatted roof and a charcoal bed. You choose your fish from the ice at noon and it arrives at your table whole, with lemon and burnt bread.', '«سولت» بلا جدران، فقط سقف من الشرائح وفراش من الفحم. تختار سمكتك من الثلج ظهرًا وتصل إلى طاولتك كاملة مع الليمون والخبز المحروق.'),
        image: '/img/dining-bahriya.webp',
      },
      {
        title: L('Sails at six', 'أشرعة السادسة'),
        body: L('A traditional wooden boat leaves the jetty every evening for two hours of flat water and a low sun. Bring nothing but a hat.', 'قارب خشبي تقليدي يغادر الرصيف كل مساء لساعتين من الماء الهادئ والشمس المنخفضة. لا تحمل سوى قبعة.'),
        image: '/img/exp-sea.webp',
      },
    ],
    diningId: 'salt',
    experiences: ['reef', 'sail'],
  },
  {
    slug: 'ward',
    name: L('Ward', 'ورد'),
    kicker: L('The highland house', 'بيت المرتفعات'),
    tagline: L('A farmhouse above olive terraces, in the cool hills', 'بيت مزرعة فوق مصاطب الزيتون، في تلال باردة'),
    region: L('Kfardoun highlands', 'مرتفعات كفرعون'),
    hero: '/img/hero-ward.webp',
    card: '/img/hero-ward.webp',
    accent: '#5C6B4A',
    intro: L(
      'Fourteen rooms in a rebuilt stone farm, with a kitchen garden, a spring and eleven hundred olive trees. Mornings are misty, afternoons are warm, and dinner is whatever the garden gives that day.',
      'أربع عشرة غرفة في مزرعة حجرية أُعيد بناؤها، مع حديقة مطبخ ونبع وألف ومئة شجرة زيتون. الصباحات ضبابية، والأماسي دافئة، والعشاء هو ما تعطيه الحديقة في ذلك اليوم.'
    ),
    story: [
      L(
        'The farm was abandoned for thirty years before we began. We kept the outer walls, the vaulted stable and the threshing floor, and built the rooms into the slope so that no window looks into another.',
        'كانت المزرعة مهجورة ثلاثين عامًا قبل أن نبدأ. أبقينا الجدران الخارجية والإسطبل المقبب وبيدر الدرس، وبنينا الغرف في المنحدر بحيث لا تطل نافذة على أخرى.'
      ),
      L(
        'Water comes from the spring above the house, by gravity. Heat comes from two wood stoves and a great deal of wool. In summer the terraces are dry and the evenings are long; in autumn the harvest fills the courtyard with baskets.',
        'الماء يأتي من النبع فوق البيت بالجاذبية. والدفء من موقدَي حطب وكثير من الصوف. في الصيف تجف المصاطب وتطول الأمسيات؛ وفي الخريف يمتلئ الفناء بالسلال.'
      ),
      L(
        'Orchard, our restaurant, is the old kitchen with a longer table. The menu is written each morning after the garden walk, and the bread is made twice a day.',
        '«الأوركارد» مطبخنا القديم مع طاولة أطول. تُكتب القائمة كل صباح بعد جولة الحديقة، ويُخبز الخبز مرتين في اليوم.'
      ),
    ],
    facts: [
      { k: L('Setting', 'الموقع'), v: L('Olive terraces at 900 m', 'مصاطب زيتون على ارتفاع 900 م') },
      { k: L('Keys', 'عدد الوحدات'), v: L('14 rooms and suites', '14 غرفة وجناحًا') },
      { k: L('From the village', 'من القرية'), v: L('20 minutes on foot', '20 دقيقة سيرًا') },
      { k: L('Season', 'الموسم'), v: L('April to November', 'أبريل إلى نوفمبر') },
    ],
    highlights: [
      {
        title: L('A garden that sets the menu', 'حديقة تكتب القائمة'),
        body: L('Two hundred metres of beds, a fig wall, six kinds of tomato and a herb terrace. The cooks pick at seven; the menu is on the board by eight.', 'مئتا متر من الأحواض، وجدار تين، وستة أصناف من الطماطم، ومصطبة أعشاب. يقطف الطهاة في السابعة، وتُعلَّق القائمة في الثامنة.'),
        image: '/img/dining-ward.webp',
      },
      {
        title: L('The olive harvest', 'حصاد الزيتون'),
        body: L('In late October and November guests are welcome to pick, and to follow the fruit to the mill in the valley to see it pressed the same afternoon.', 'في أواخر أكتوبر ونوفمبر يُدعى الضيوف للقطف، ولمتابعة الثمر إلى المعصرة في الوادي لرؤيته يُعصر في العصر نفسه.'),
        image: '/img/exp-olive.webp',
      },
      {
        title: L('Cold water, warm stone', 'ماء بارد وحجر دافئ'),
        body: L('The spa sits in the old stable: a plunge pool under a vault, a hammam of local marble, and rooms that stay cool without air conditioning.', 'السبا في الإسطبل القديم: مسبح غطس تحت قبو، وحمّام من رخام محلي، وغرف تبقى باردة بلا تكييف.'),
        image: '/img/spa-pool.webp',
      },
    ],
    diningId: 'orchard',
    experiences: ['olive'],
  },
  {
    slug: 'layl',
    name: L('Layl', 'ليل'),
    kicker: L('The old-town house', 'بيت المدينة القديمة'),
    tagline: L('A palace in the old quarter, around a courtyard of orange trees', 'قصر في الحي القديم حول فناء من أشجار البرتقال'),
    region: L('The Old Quarter, coastal medina', 'الحي القديم، المدينة الساحلية'),
    hero: '/img/hero-layl.webp',
    card: '/img/hero-layl.webp',
    accent: '#3B3A63',
    intro: L(
      'A merchant\'s palace from the eighteenth century, restored room by room: sixteen keys, three courtyards, a roof that runs the length of the building, and a hammam in the basement that still works.',
      'قصر تاجر من القرن الثامن عشر، رُمّم غرفة غرفة: ستة عشر مفتاحًا، وثلاثة أفنية، وسطح يمتد بطول المبنى، وحمّام في القبو ما زال يعمل.'
    ),
    story: [
      L(
        'The palace had been a school, then a warehouse, then empty. We took four years over it, keeping every tile we could lift, and re-cutting only what was broken beyond use.',
        'كان القصر مدرسة، ثم مخزنًا، ثم خاليًا. أمضينا أربع سنوات فيه، محتفظين بكل بلاطة أمكن رفعها، ونعيد قطع ما تلف منها فقط.'
      ),
      L(
        'The rooms are arranged in silence: thick walls, deep shutters, no televisions. The light changes through the day, from the cool blue of the courtyard to the gold of the roof at six.',
        'الغرف مرتبة في سكون: جدران سميكة ومصاريع عميقة ولا تلفزيونات. يتغير الضوء عبر النهار، من أزرق الفناء البارد إلى ذهب السطح في السادسة.'
      ),
      L(
        'Lantern, the roof restaurant, serves the food of the old Levant in small plates, and the call to prayer from the mosque next door is part of the evening whether you are religious or not.',
        '«لانترن»، مطعم السطح، يقدّم طعام المشرق القديم في أطباق صغيرة، وأذان المسجد المجاور جزء من المساء سواء كنت متدينًا أو لا.'
      ),
    ],
    facts: [
      { k: L('Setting', 'الموقع'), v: L('Old quarter, walkable medina', 'الحي القديم، مدينة قابلة للمشي') },
      { k: L('Keys', 'عدد الوحدات'), v: L('16 rooms and suites', '16 غرفة وجناحًا') },
      { k: L('From the sea', 'من البحر'), v: L('6 minutes on foot', '6 دقائق سيرًا') },
      { k: L('Season', 'الموسم'), v: L('All year', 'طوال العام') },
    ],
    highlights: [
      {
        title: L('Three courtyards', 'ثلاثة أفنية'),
        body: L('One for oranges, one for shade and a fountain, one for breakfast. Each is a room without a ceiling, and guests treat them as such.', 'واحد للبرتقال، وواحد للظل والنافورة، وواحد للفطور. كل فناء غرفة بلا سقف، والضيوف يتعاملون معها كذلك.'),
        image: '/img/room-lantern-suite.webp',
      },
      {
        title: L('The hammam below', 'الحمّام في الأسفل'),
        body: L('A working eighteenth-century hammam of pale marble, with star-shaped skylights and a steam that smells faintly of eucalyptus.', 'حمّام من القرن الثامن عشر من رخام فاتح، بنوافذ سماوية على شكل نجوم وبخار تفوح منه رائحة الكافور.'),
        image: '/img/spa-hammam.webp',
      },
      {
        title: L('The roof at six', 'السطح في السادسة'),
        body: L('Dinner above the rooftops, with the minaret on one side and the sea on the other. In winter there are blankets and braziers.', 'عشاء فوق الأسطح، والمئذنة من جهة والبحر من جهة. في الشتاء هناك أغطية ومجامر.'),
        image: '/img/dining-layl.webp',
      },
    ],
    diningId: 'lantern',
    experiences: ['souk'],
  },
]

export const ROOMS: Room[] = [
  {
    id: 'dune-suite',
    property: 'qamar',
    name: L('Dune Suite', 'جناح الكثيب'),
    size: 62,
    guests: 2,
    beds: L('One king', 'سرير كينج'),
    view: L('Dune and sky', 'الكثيب والسماء'),
    rate: 680,
    image: '/img/room-dune-suite.webp',
    desc: L('A canvas suite with a window seat cut into the wall and a terrace that ends where the sand begins.', 'جناح من القماش فيه مقعد نافذة محفور في الجدار وشرفة تنتهي حيث يبدأ الرمل.'),
    amenities: [L('Private terrace', 'شرفة خاصة'), L('Outdoor shower', 'دش خارجي'), L('Fire bowl', 'وعاء نار'), L('Breakfast included', 'الفطور مشمول'), L('No television', 'بلا تلفزيون')],
  },
  {
    id: 'mirage-villa',
    property: 'qamar',
    name: L('Mirage Pool Villa', 'فيلا السراب'),
    size: 120,
    guests: 3,
    beds: L('One king + daybed', 'كينج + سرير نهاري'),
    view: L('Private pool, open dune', 'مسبح خاص وكثيب مفتوح'),
    rate: 1450,
    image: '/img/room-mirage-villa.webp',
    desc: L('Walls that slide away entirely, a plunge pool on the terrace, and a butler who appears when needed and not before.', 'جدران تنزلق بالكامل، ومسبح غطس على الشرفة، وخادم يظهر عند الحاجة لا قبلها.'),
    amenities: [L('Plunge pool', 'مسبح غطس'), L('Butler service', 'خدمة خادم'), L('Indoor & outdoor shower', 'دش داخلي وخارجي'), L('Breakfast included', 'الفطور مشمول'), L('Fireplace', 'مدفأة')],
  },
  {
    id: 'qamar-royal',
    property: 'qamar',
    name: L('Qamar Royal Pavilion', 'جناح قمر الملكي'),
    size: 210,
    guests: 4,
    beds: L('Two kings', 'سريرا كينج'),
    view: L('Valley panorama', 'بانوراما الوادي'),
    rate: 2600,
    image: '/img/room-qamar-royal.webp',
    desc: L('The largest tent in the camp: two bedrooms, a sitting room, a private fire terrace and a dining tent for six.', 'أكبر خيمة في المخيم: غرفتا نوم، وصالة، وشرفة نار خاصة، وخيمة طعام لستة.'),
    amenities: [L('Two bedrooms', 'غرفتا نوم'), L('Private dining tent', 'خيمة طعام خاصة'), L('Butler & guide', 'خادم ومرشد'), L('Full board', 'إقامة كاملة'), L('Private transfer', 'نقل خاص')],
  },
  {
    id: 'reef-room',
    property: 'bahriya',
    name: L('Reef Room', 'غرفة الشعاب'),
    size: 48,
    guests: 2,
    beds: L('One king', 'سرير كينج'),
    view: L('Sea through louvres', 'البحر عبر المصاريع'),
    rate: 520,
    image: '/img/room-reef-room.webp',
    desc: L('A bright room in the old stone house, with shutters that turn the sea into stripes of light on the floor.', 'غرفة مشرقة في البيت الحجري القديم، بمصاريع تحوّل البحر إلى خطوط ضوء على الأرض.'),
    amenities: [L('Sea view', 'إطلالة على البحر'), L('Outdoor shower', 'دش خارجي'), L('Breakfast included', 'الفطور مشمول'), L('Bicycles', 'دراجات'), L('Reef kit', 'عدة الشعاب')],
  },
  {
    id: 'overwater-villa',
    property: 'bahriya',
    name: L('Overwater Villa', 'فيلا فوق الماء'),
    size: 96,
    guests: 3,
    beds: L('One king + daybed', 'كينج + سرير نهاري'),
    view: L('Lagoon, west-facing', 'البحيرة، نحو الغرب'),
    rate: 1180,
    image: '/img/room-overwater-villa.webp',
    desc: L('Standing in the water at the end of the walkway, with a glass floor panel, a deck and steps straight into the lagoon.', 'قائمة في الماء عند نهاية الممر، بأرضية زجاجية وشرفة ودرجات تنزل مباشرة إلى البحيرة.'),
    amenities: [L('Glass floor panel', 'أرضية زجاجية'), L('Lagoon steps', 'درجات إلى البحيرة'), L('Outdoor deck', 'شرفة خارجية'), L('Breakfast included', 'الفطور مشمول'), L('Snorkel kit', 'عدة غطس')],
  },
  {
    id: 'bahriya-residence',
    property: 'bahriya',
    name: L('Bahriya Beach Residence', 'مسكن بحرية على الشاطئ'),
    size: 240,
    guests: 6,
    beds: L('Three kings', 'ثلاثة أسرّة كينج'),
    view: L('Beach and shallow water', 'الشاطئ والماء الضحل'),
    rate: 3200,
    image: '/img/room-bahriya-residence.webp',
    desc: L('A house of its own on the quiet end of the beach: three bedrooms, a cook, and a boat that is yours for the day.', 'بيت مستقل في الطرف الهادئ من الشاطئ: ثلاث غرف نوم، وطاهٍ، وقارب لك طوال اليوم.'),
    amenities: [L('Three bedrooms', 'ثلاث غرف نوم'), L('Private cook', 'طاهٍ خاص'), L('Day boat', 'قارب نهاري'), L('Full board', 'إقامة كاملة'), L('Private garden', 'حديقة خاصة')],
  },
  {
    id: 'olive-terrace',
    property: 'ward',
    name: L('Olive Terrace Room', 'غرفة مصطبة الزيتون'),
    size: 42,
    guests: 2,
    beds: L('One queen', 'سرير كوين'),
    view: L('Terraces and mist', 'المصاطب والضباب'),
    rate: 420,
    image: '/img/room-olive-terrace.webp',
    desc: L('A quiet room on the upper floor of the farm, with an arched window over the terraces and a window seat for the morning.', 'غرفة هادئة في الطابق العلوي من المزرعة، بنافذة مقوسة على المصاطب ومقعد للصباح.'),
    amenities: [L('Garden view', 'إطلالة على الحديقة'), L('Wood stove', 'موقد حطب'), L('Breakfast included', 'الفطور مشمول'), L('Walking maps', 'خرائط مشي'), L('Wool blankets', 'أغطية صوف')],
  },
  {
    id: 'rose-garden',
    property: 'ward',
    name: L('Rose Garden Suite', 'جناح حديقة الورد'),
    size: 78,
    guests: 3,
    beds: L('One king + sofa bed', 'كينج + سرير أريكة'),
    view: L('Rose garden', 'حديقة الورد'),
    rate: 890,
    image: '/img/room-rose-garden.webp',
    desc: L('A sitting room with French doors onto the rose garden, and a bathroom with a copper tub by the window.', 'صالة بأبواب فرنسية على حديقة الورد، وحمّام بحوض نحاسي عند النافذة.'),
    amenities: [L('Copper tub', 'حوض نحاسي'), L('Private garden door', 'باب حديقة خاص'), L('Fireplace', 'مدفأة'), L('Breakfast included', 'الفطور مشمول'), L('Spa credit', 'رصيد سبا')],
  },
  {
    id: 'ward-farmhouse',
    property: 'ward',
    name: L('The Farmhouse', 'بيت المزرعة'),
    size: 180,
    guests: 5,
    beds: L('Two kings + single', 'سريرا كينج + فردي'),
    view: L('Orchard and valley', 'البستان والوادي'),
    rate: 1750,
    image: '/img/room-ward-farmhouse.webp',
    desc: L('The old farmhouse next to the main building, with its own kitchen, hearth and long table under the fig tree.', 'بيت المزرعة القديم بجوار المبنى الرئيسي، بمطبخه وموقده وطاولته الطويلة تحت شجرة التين.'),
    amenities: [L('Private kitchen', 'مطبخ خاص'), L('Open hearth', 'موقد مفتوح'), L('Fig terrace', 'شرفة التين'), L('Full board', 'إقامة كاملة'), L('Bicycles', 'دراجات')],
  },
  {
    id: 'courtyard-room',
    property: 'layl',
    name: L('Courtyard Room', 'غرفة الفناء'),
    size: 38,
    guests: 2,
    beds: L('One queen', 'سرير كوين'),
    view: L('Orange courtyard', 'فناء البرتقال'),
    rate: 390,
    image: '/img/room-courtyard-room.webp',
    desc: L('A small, cool room off the orange courtyard, with a mashrabiya screen and a window that opens onto the trees.', 'غرفة صغيرة باردة على فناء البرتقال، بمشربية ونافذة تفتح على الأشجار.'),
    amenities: [L('Courtyard view', 'إطلالة على الفناء'), L('Mashrabiya screen', 'مشربية'), L('Breakfast included', 'الفطور مشمول'), L('Rooftop access', 'دخول السطح'), L('Hammam access', 'دخول الحمّام')],
  },
  {
    id: 'lantern-suite',
    property: 'layl',
    name: L('Lantern Suite', 'جناح الفانوس'),
    size: 65,
    guests: 3,
    beds: L('One king + daybed', 'كينج + سرير نهاري'),
    view: L('Courtyard and rooftops', 'الفناء والأسطح'),
    rate: 760,
    image: '/img/room-lantern-suite.webp',
    desc: L('A vaulted salon with inlaid tile, velvet seating and a doorway onto the courtyard; the bedroom is up three steps and very quiet.', 'صالة مقببة ببلاط مطعّم ومقاعد مخملية وباب على الفناء؛ غرفة النوم على ثلاث درجات، هادئة جدًا.'),
    amenities: [L('Vaulted salon', 'صالة مقببة'), L('Hammam ritual included', 'طقس الحمّام مشمول'), L('Breakfast on the roof', 'فطور على السطح'), L('Butler service', 'خدمة خادم'), L('Air conditioning', 'تكييف')],
  },
  {
    id: 'layl-apartment',
    property: 'layl',
    name: L('Layl Palace Apartment', 'شقة قصر ليل'),
    size: 150,
    guests: 4,
    beds: L('Two kings', 'سريرا كينج'),
    view: L('Rooftops and the sea', 'الأسطح والبحر'),
    rate: 1600,
    image: '/img/room-layl-apartment.webp',
    desc: L('The top floor of the palace: two bedrooms, a long dining room, a painted ceiling and a private stair to the roof.', 'الطابق الأخير من القصر: غرفتا نوم، وغرفة طعام طويلة، وسقف مزخرف، ودرج خاص إلى السطح.'),
    amenities: [L('Two bedrooms', 'غرفتا نوم'), L('Private roof stair', 'درج خاص للسطح'), L('Dining room', 'غرفة طعام'), L('Breakfast included', 'الفطور مشمول'), L('Butler service', 'خدمة خادم')],
  },
]

export const roomById = (id: string) => ROOMS.find((r) => r.id === id)
export const propertyBySlug = (slug: string) => PROPERTIES.find((p) => p.slug === slug)
export const roomsByProperty = (slug: string) => ROOMS.filter((r) => r.property === slug)
