import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export type Lang = 'en' | 'ar'
export type Loc = { en: string; ar: string }
export const L = (en: string, ar: string): Loc => ({ en, ar })

const dict: Record<string, Loc> = {
  'nav.houses': L('Houses', 'البيوت'),
  'nav.stays': L('Stays', 'الإقامات'),
  'nav.experiences': L('Experiences', 'التجارب'),
  'nav.dining': L('Dining', 'المطاعم'),
  'nav.wellness': L('Spa', 'السبا'),
  'nav.weddings': L('Weddings', 'الأعراس'),
  'nav.offers': L('Offers', 'العروض'),
  'nav.journal': L('Journal', 'المجلة'),
  'nav.gallery': L('Gallery', 'المعرض'),
  'nav.contact': L('Contact', 'اتصل بنا'),
  'nav.book': L('Book a stay', 'احجز إقامة'),
  'nav.menu': L('Menu', 'القائمة'),
  'nav.close': L('Close', 'إغلاق'),
  'nav.home': L('Home', 'الرئيسية'),

  'cta.explore': L('Explore the houses', 'تعرّف على البيوت'),
  'cta.book': L('Book a stay', 'احجز إقامة'),
  'cta.availability': L('Check availability', 'تحقّق من الإتاحة'),
  'cta.viewAll': L('View all', 'عرض الكل'),
  'cta.viewRooms': L('View rooms & rates', 'الغرف والأسعار'),
  'cta.discover': L('Discover', 'اكتشف'),
  'cta.seeHouse': L('See the house', 'شاهد البيت'),
  'cta.readMore': L('Read the story', 'اقرأ الحكاية'),
  'cta.enquire': L('Make an enquiry', 'أرسل استفسارًا'),
  'cta.send': L('Send', 'إرسال'),
  'cta.back': L('Back', 'رجوع'),
  'cta.continue': L('Continue', 'متابعة'),
  'cta.confirm': L('Confirm reservation', 'تأكيد الحجز'),
  'cta.downloadIcs': L('Add to calendar (.ics)', 'أضف إلى التقويم (.ics)'),
  'cta.cancel': L('Cancel reservation', 'إلغاء الحجز'),
  'cta.bookAnother': L('Book another stay', 'احجز إقامة أخرى'),
  'cta.subscribe': L('Subscribe', 'اشترك'),
  'cta.reset': L('Start over', 'ابدأ من جديد'),

  'label.from': L('from', 'من'),
  'label.night': L('per night', 'في الليلة'),
  'label.nights': L('nights', 'ليالٍ'),
  'label.nightOne': L('night', 'ليلة'),
  'label.guests': L('guests', 'ضيوف'),
  'label.guest': L('guest', 'ضيف'),
  'label.perStay': L('per stay', 'للكل إقامة'),
  'label.perNight': L('per night', 'لكل ليلة'),
  'label.upTo': L('up to', 'حتى'),
  'label.min': L('min', 'دقيقة'),
  'label.included': L('Included', 'مشمول'),
  'label.allHouses': L('All houses', 'كل البيوت'),
  'label.filters': L('Filter', 'تصفية'),
  'label.nightly': L('nightly', 'ليليًا'),
  'label.total': L('Total', 'الإجمالي'),
  'label.taxes': L('Taxes & service (12%)', 'الضرائب والخدمة (12%)'),
  'label.stay': L('Stay', 'الإقامة'),
  'label.extras': L('Extras', 'الإضافات'),
  'label.dates': L('Dates', 'التواريخ'),

  'booking.title': L('Reserve your stay', 'احجز إقامتك'),
  'booking.lead': L('Four houses, twelve stays. Choose your dates and we will hold the room for you.', 'أربعة بيوت واثنتا عشرة إقامة. اختر تواريخك وسنحفظ لك الغرفة.'),
  'booking.step1': L('Dates', 'التواريخ'),
  'booking.step2': L('Stay', 'الإقامة'),
  'booking.step3': L('Extras', 'الإضافات'),
  'booking.step4': L('Details', 'البيانات'),
  'booking.step5': L('Review', 'المراجعة'),
  'booking.house': L('House', 'البيت'),
  'booking.checkIn': L('Check-in', 'تاريخ الوصول'),
  'booking.checkOut': L('Check-out', 'تاريخ المغادرة'),
  'booking.adults': L('Adults', 'البالغون'),
  'booking.children': L('Children', 'الأطفال'),
  'booking.chooseHouse': L('Which house?', 'أي بيت؟'),
  'booking.chooseRoom': L('Choose a room or suite', 'اختر غرفة أو جناحًا'),
  'booking.chooseExtras': L('Make it yours', 'أضف ما يناسبك'),
  'booking.extrasHint': L('Optional. You can add these later by writing to the concierge.', 'اختياري. يمكنك إضافتها لاحقًا بمراسلة الكونسيرج.'),
  'booking.details': L('Guest details', 'بيانات الضيف'),
  'booking.firstName': L('First name', 'الاسم الأول'),
  'booking.lastName': L('Last name', 'اسم العائلة'),
  'booking.email': L('Email', 'البريد الإلكتروني'),
  'booking.phone': L('Phone', 'الهاتف'),
  'booking.country': L('Country of residence', 'بلد الإقامة'),
  'booking.requests': L('Anything we should know?', 'هل هناك ما ينبغي أن نعرفه؟'),
  'booking.requestsHint': L('Dietary needs, a celebration, an early arrival — the concierge reads every note.', 'احتياجات غذائية، مناسبة، وصول مبكر — الكونسيرج يقرأ كل ملاحظة.'),
  'booking.arrivalTime': L('Estimated arrival', 'وقت الوصول المتوقع'),
  'booking.summary': L('Your reservation', 'حجزك'),
  'booking.confirmNote': L('No card is charged on this page. The concierge confirms your reservation by email within one working day.', 'لا يُخصم أي مبلغ في هذه الصفحة. يؤكد الكونسيرج حجزك بالبريد خلال يوم عمل واحد.'),
  'booking.confirmed': L('Your stay is reserved', 'تم حفظ إقامتك'),
  'booking.confirmedLead': L('A confirmation is on its way. Keep this reference — the concierge will ask for it.', 'التأكيد في طريقه إليك. احتفظ بهذا الرقم — سيطلبه الكونسيرج.'),
  'booking.ref': L('Reservation reference', 'رقم الحجز'),
  'booking.noRoom': L('Choose a room to continue.', 'اختر غرفة للمتابعة.'),
  'booking.invalidDates': L('Check-out must be after check-in.', 'يجب أن تكون المغادرة بعد الوصول.'),
  'booking.invalidEmail': L('Enter a valid email address.', 'أدخل بريدًا إلكترونيًا صحيحًا.'),
  'booking.required': L('This field is required.', 'هذا الحقل مطلوب.'),
  'booking.myBookings': L('My bookings', 'حجوزاتي'),
  'booking.myBookingsLead': L('Reservations saved in this browser. Nothing here is sent anywhere else.', 'الحجوزات المحفوظة في هذا المتصفح. لا يُرسل شيء منها إلى أي مكان آخر.'),
  'booking.empty': L('No reservations yet.', 'لا توجد حجوزات بعد.'),
  'booking.emptyLead': L('When you book a stay it will appear here, with its reference and calendar file.', 'عند حجز إقامة ستظهر هنا مع رقمها وملف التقويم.'),
  'booking.cancelled': L('Reservation cancelled.', 'تم إلغاء الحجز.'),
  'booking.cancelledStatus': L('Cancelled', 'ملغى'),
  'booking.active': L('Confirmed', 'مؤكد'),
  'booking.policy': L('Free cancellation until 7 days before arrival. After that, the first night is charged.', 'إلغاء مجاني حتى 7 أيام قبل الوصول. بعد ذلك تُحتسب الليلة الأولى.'),
  'booking.checkInTime': L('Check-in from 3:00 PM', 'الوصول من 3:00 مساءً'),
  'booking.checkOutTime': L('Check-out by 12:00 PM', 'المغادرة حتى 12:00 ظهرًا'),
  'booking.referenceHelp': L('Reference', 'الرقم'),
  'booking.stayLength': L('Length of stay', 'مدة الإقامة'),
  'booking.roomRate': L('Room rate', 'سعر الغرفة'),

  'form.name': L('Name', 'الاسم'),
  'form.email': L('Email', 'البريد الإلكتروني'),
  'form.phone': L('Phone (optional)', 'الهاتف (اختياري)'),
  'form.subject': L('Subject', 'الموضوع'),
  'form.message': L('Message', 'الرسالة'),
  'form.sent': L('Thank you — your note is with the concierge.', 'شكرًا لك — وصلت ملاحظتك إلى الكونسيرج.'),
  'form.newsletter': L('Letters from the houses, four times a year.', 'رسائل من البيوت، أربع مرات في السنة.'),
  'form.subscribed': L('You are on the list. Thank you.', 'أنت على القائمة. شكرًا لك.'),
  'form.consent': L('I agree to be contacted about this enquiry.', 'أوافق على التواصل معي بخصوص هذا الاستفسار.'),

  'footer.houses': L('The houses', 'البيوت'),
  'footer.explore': L('Explore', 'استكشف'),
  'footer.group': L('The group', 'المجموعة'),
  'footer.fiction': L('AZAL is a fictional brand, built as a design demonstration. Every house, rate, location and story on this site is invented; nothing here is a real place and no bookings are taken.', 'أزل علامة خيالية، صُممت كنموذج لعرض التصميم. كل بيت وسعر وموقع وحكاية على هذا الموقع مُختلقة؛ لا شيء هنا مكان حقيقي ولا تُقبل أي حجوزات.'),
  'footer.rights': L('© 2026 AZAL Resorts. A fictional brand.', '© 2026 منتجعات أزل. علامة خيالية.'),
  'footer.concierge': L('Concierge, day and night', 'الكونسيرج، ليلًا ونهارًا'),
  'footer.terms': L('Terms', 'الشروط'),
  'footer.privacy': L('Privacy', 'الخصوصية'),
  'footer.accessibility': L('Accessibility', 'إمكانية الوصول'),

  'theme.light': L('Light', 'نهاري'),
  'theme.dark': L('Dark', 'ليلي'),
  'lang.other': L('العربية', 'English'),

  'common.all': L('All', 'الكل'),
  'common.none': L('None', 'لا شيء'),
  'common.selected': L('Selected', 'مختار'),
  'common.add': L('Add', 'أضف'),
  'common.remove': L('Remove', 'أزل'),
  'common.close': L('Close', 'إغلاق'),
  'common.guests': L('Guests', 'الضيوف'),
  'common.size': L('Size', 'المساحة'),
  'common.beds': L('Beds', 'الأسرّة'),
  'common.view': L('View', 'الإطلالة'),
  'common.house': L('House', 'البيت'),
  'common.from': L('From', 'من'),
  'common.to': L('to', 'إلى'),
}

type Ctx = {
  lang: Lang
  setLang: (l: Lang) => void
  toggleLang: () => void
  t: (key: string, vars?: Record<string, string | number>) => string
  L: (loc: Loc | undefined) => string
  dir: 'ltr' | 'rtl'
  fmtDate: (iso: string, opts?: Intl.DateTimeFormatOptions) => string
  fmtMoney: (n: number) => string
  fmtNum: (n: number) => string
  theme: 'light' | 'dark'
  toggleTheme: () => void
}

const LanguageContext = createContext<Ctx | null>(null)

function readStored<T extends string>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem(key)
    if (v) return v as T
  } catch {}
  return fallback
}

export function AppProviders({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => readStored<Lang>('azal.lang', 'en'))
  const [theme, setTheme] = useState<'light' | 'dark'>(() => readStored<'light' | 'dark'>('azal.theme', 'light'))

  const dir: 'ltr' | 'rtl' = lang === 'ar' ? 'rtl' : 'ltr'

  useEffect(() => {
    const html = document.documentElement
    html.lang = lang
    html.dir = dir
    try { localStorage.setItem('azal.lang', lang) } catch {}
  }, [lang, dir])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0E0C0B' : '#F6F1E8')
    try { localStorage.setItem('azal.theme', theme) } catch {}
  }, [theme])

  const value = useMemo<Ctx>(() => {
    const t = (key: string, vars?: Record<string, string | number>) => {
      const entry = dict[key]
      let s = entry ? entry[lang] : key
      if (vars) for (const [k, v] of Object.entries(vars)) s = s.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v))
      return s
    }
    const fmtDate = (iso: string, opts?: Intl.DateTimeFormatOptions) => {
      const d = new Date(iso + (iso.length <= 10 ? 'T12:00:00' : ''))
      const locale = lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB'
      return new Intl.DateTimeFormat(locale, opts ?? { day: 'numeric', month: 'short', year: 'numeric' }).format(d)
    }
    const fmtMoney = (n: number) =>
      new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n)
    const fmtNum = (n: number) => new Intl.NumberFormat('en-US').format(n)
    return {
      lang, setLang: setLangState, toggleLang: () => setLangState((p) => (p === 'en' ? 'ar' : 'en')),
      t, L: (loc?: Loc) => (loc ? loc[lang] : ''), dir, fmtDate, fmtMoney, fmtNum, theme,
      toggleTheme: () => setTheme((p) => (p === 'light' ? 'dark' : 'light')),
    }
  }, [lang, theme])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useI18n() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useI18n must be used inside AppProviders')
  return ctx
}
