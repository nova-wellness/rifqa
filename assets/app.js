/* رِفقة — local-first fibromyalgia / chronic pain companion.
   No network, no accounts: everything lives in localStorage on this device. */
(function () {
'use strict';

var DB_KEY = 'rifqa.v1';

var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); };

/* ---------- icons ---------- */
var I = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10.5 12 4l8 6.5"/><path d="M6 9.8V19a1 1 0 0 0 1 1h3.5v-5h3V20H17a1 1 0 0 0 1-1V9.8"/></svg>',
  log: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4.5" width="16" height="15.5" rx="3"/><path d="M8 9.5h8M8 13.5h5M8 17h3"/></svg>',
  body: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2.2"/><path d="M12 7.6v6.2"/><path d="M8.2 10.2 12 8.4l3.8 1.8"/><path d="M12 13.8 9.4 20M12 13.8 14.6 20"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19V5"/><path d="M4 19h16"/><path d="M8 16v-4M12.5 16V8M17 16v-6"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2 2 2 0 1 1-4 0 1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3 15a2 2 0 1 1 0-4 1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10 4.1a2 2 0 1 1 4 0 1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 21 11a2 2 0 1 1 0 4z"/></svg>',
  flame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3s4.5 3.6 4.5 8.2A4.5 4.5 0 0 1 12 15.7a4.5 4.5 0 0 1-4.5-4.5C7.5 8.5 9 6.5 12 3z"/><path d="M12 21a6 6 0 0 0 6-6"/><path d="M6 15a6 6 0 0 0 6 6"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="10" width="15" height="10" rx="3"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10"/></svg>',
  spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4M12 17v4M4.5 12h4M15.5 12h4M6.7 6.7l2.8 2.8M14.5 14.5l2.8 2.8M17.3 6.7l-2.8 2.8M9.5 14.5l-2.8 2.8"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>',
  wind: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h11a3 3 0 1 0-3-3"/><path d="M3 12h15a3 3 0 1 1-3 3"/><path d="M3 16h8"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 5 5l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5z"/></svg>',
  alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4.5 3 20h18L12 4.5z"/><path d="M12 10v4.5M12 17.4v.2"/></svg>',
  down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11"/><path d="m7.5 11 4.5 4.5 4.5-4.5"/><path d="M5 20h14"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 7h15"/><path d="M9.5 7V5.5A1.5 1.5 0 0 1 11 4h2a1.5 1.5 0 0 1 1.5 1.5V7"/><path d="M6.5 7l1 12a2 2 0 0 0 2 1.9h5a2 2 0 0 0 2-1.9l1-12"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/></svg>',
  leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19c0-8 5-13 14-13 0 9-5 13-14 13z"/><path d="M5 19c3-5 6-8 11-10"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-9.2A4 4 0 0 1 12 8a4 4 0 0 1 7 2.8C19 15.6 12 20 12 20z"/></svg>',
  note: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5h9l4 4V20a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 20V5a1.5 1.5 0 0 1 1-1.5z"/><path d="M9 9h6M9 13h6M9 17h4"/></svg>',
  pill: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="9" width="18" height="6" rx="3" transform="rotate(-40 12 12)"/><path d="M9 9l6 6"/></svg>',
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5.5" width="16" height="15" rx="3"/><path d="M8 3.5v4M16 3.5v4M4 10.5h16"/></svg>',
  stetho: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3v5a4 4 0 0 0 8 0V3"/><path d="M10 12v3a5 5 0 0 0 5 5 3 3 0 0 0 3-3v-2"/><circle cx="18" cy="12.5" r="1.6"/></svg>',
  wave: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 12c2-4 4-4 6 0s4 4 6 0 4-4 6 0"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 1.8a8.2 8.2 0 0 1 0 16.4 8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 0 1 12 3.8zm-3.1 4c-.2 0-.5 0-.7.3-.3.3-.9.9-.9 2s.9 2.3 1 2.5c.1.2 1.7 2.7 4.2 3.7 2 .8 2.4.6 2.9.6.4 0 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1 0-.1-.2-.2-.4-.3l-1.4-.7c-.2-.1-.4-.1-.5.1l-.6.7c-.1.2-.3.2-.5.1-.2-.1-.9-.3-1.7-1a6 6 0 0 1-1.2-1.5c-.1-.2 0-.3.1-.4l.4-.5c.1-.2.1-.3 0-.5l-.6-1.4c-.2-.4-.3-.4-.5-.4h-.3z"/></svg>',
  install: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M11 18.5h2"/></svg>'
};

/* ---------- copy ---------- */
var STR = {
ar: {
  appName: 'رِفقة', tagline: 'مساحة يومية للألم المزمن', dir: 'rtl', badge: 'نسخة أولية',
  nav_today: 'اليوم', nav_log: 'تسجيل', nav_body: 'الجسم', nav_patterns: 'الأنماط',
  greetMorning: 'صباح الخير', greetAfternoon: 'نهارك هادي', greetEvening: 'مساء الخير', greetNight: 'سهرة هادية',
  homeSub: 'إزيك النهارده؟ تكة واحدة كفاية.',
  loggedTitle: 'تسجيل النهارده', notLoggedTitle: 'لسه ما سجّلتيش النهارده',
  loggedText: 'اتحفظ. تقدري تعدّلي أي حاجة في أي وقت.', notLoggedText: '5 تكات وخلصنا، حوالي 20 ثانية.',
  lastLogWas: 'آخر تسجيل كان {d}. مفيش مشكلة خالص، النهارده صفحة جديدة.',
  logNow: 'سجّلي دلوقتي', editLog: 'تعديل',
  flareCta: 'أنا في نوبة ألم', flareTitle: 'إحنا معاك', flareCtaSub: 'ندخّلك وضع مبسط: تنفّس، راحة، وأهم حاجة واحدة بس.',
  quickLog: 'تسجيل النهارده', quickLogSub: '20 ثانية',
  quickMap: 'خريطة الجسم', quickMapSub: 'حددي مكان الألم',
  quickPatterns: 'الأنماط', quickPatternsSub: '7 أيام و30 يوم',
  oneThingLabel: 'أهم حاجة واحدة النهارده', oneThingEmpty: 'لسه ما كتبتيش حاجة. مش لازم.',
  privacyLine: 'كل حاجة على جهازك. مفيش حساب ومفيش سيرفر.',
  installTitle: 'ضيفي رِفقة على شاشتك',
  installBtn: 'ثبت التطبيق', installHint: 'تفتح أسرع، ومن غير شريط المتصفح.',
  installDone: 'اتثبتت. هتلاقيها على شاشتك.',
  installRow: 'ثبت التطبيق', installRowSub: 'ضيفي رِفقة على الشاشة الرئيسية',
  installHelpTitle: 'إزاي تضيفيها', installHelpDone: 'تمام',
  dismiss: 'إخفاء',
  checkTitle: 'تسجيل النهارده', checkSub: 'كل تكة بتتحفظ لوحدها. مش لازم تكمّلي كل حاجة.',
  pain: 'الألم', fatigue: 'التعب', sleep: 'جودة النوم', mood: 'المزاج', fog: 'الضباب الذهني',
  chipSleep: 'النوم', chipMood: 'المزاج', chipFog: 'التركيز',
  hint0to10: '0 = مفيش · 10 = أصعب حاجة ممكنة',
  saved: 'اتحفظ',
  noteLabel: 'إضافة ملاحظة', notePlaceholder: 'مثال: صحيت متيبسة، والمشي كان صعب شوية.',
  painD: ['مفيش', 'خفيف جدًا', 'خفيف', 'خفيف', 'متوسط', 'متوسط', 'متوسط', 'شديد', 'شديد', 'شديد جدًا', 'أقصى حد'],
  sleepO: ['سيء جدًا', 'سيء', 'متوسط', 'كويس', 'ممتاز'],
  moodO: ['وحش', 'مش حلو', 'عادي', 'كويس', 'حلو'],
  mapTitle: 'خريطة الجسم', mapSub: 'دوسي على المكان اللي بيتعبك. بيتسجّل على يوم النهارده.',
  front: 'من قدام', back: 'من ورا',
  legendMild: 'خفيف', legendMid: 'متوسط', legendHigh: 'شديد',
  mapEmpty: 'لسه ما حددتيش أماكن. دوسي على أي منطقة تبدأي.',
  mapCount: '{n} مكان مسجّل النهارده',
  sheetSeverity: 'شدة الألم', sheetType: 'نوع الإحساس', sheetTypeHint: 'اختاري كل اللي ينطبق',
  clearRegion: 'مسح المنطقة', done: 'تم',
  typeBurn: 'حارق', typeStab: 'ناغز', typePress: 'ضاغط', typeNumb: 'خدر/تنميل', typeStiff: 'تيبس', typeAche: 'موجّع',
  patternsTitle: 'الأنماط', patternsSub: 'محسوبة من اللي إنتي سجّلتيها على الجهاز.',
  range7: '7 أيام', range30: '30 يوم',
  metricPain: 'متوسط الألم', metricFatigue: 'متوسط التعب', metricSleep: 'متوسط النوم', metricDays: 'أيام سجّلتي فيها',
  of10: 'من 10', of5: 'من 5', dayUnit: 'يوم',
  chartPain: 'الألم', chartFatigue: 'التعب', chartSleep: 'النوم',
  emptyPatternsT: 'لسه مفيش حاجة تتقري',
  emptyPatternsS: 'الأنماط بتتبني من تسجيلك اليومي. أول يوم تسجّليه، هتبدأي تشوفي متوسطاتك ورسوماتك هنا.',
  emptyPatternsBtn: 'سجّلي النهارده',
  notEnough: 'محتاجين كام يوم تسجيل تاني عشان نبدأ نشوف نمط. مفيش استعجال خالص.',
  noData: 'مفيش بيانات في الفترة دي.',
  avgInsight: 'متوسط الألم في الفترة دي {v} من 10، و{hi} أيام كان الألم فيها 7 أو أكتر.',
  sleepInsight: 'في {n} يوم سجّلتي فيهم النوم والألم مع بعض: الأيام اللي نومك كان أقل كان فيها ألم أعلى بحوالي {d} درجة في المتوسط. ده ارتباط في سجلاتك — مش دليل إن النوم هو السبب.',
  sleepNoDiff: 'مفيش فرق واضح بين الألم في أيام النوم الحلو وأيام النوم الوحش في سجلاتك.',
  bodyInsight: 'أكتر مكان بيتكرر: {region} ({n} يوم).',
  flareInsight: 'سجّلتي {n} نوبة في الفترة دي.',
  disclaimerPatterns: 'الأنماط دي من سجلاتك إنتي. مش تشخيص، ومش نصيحة طبية. والارتباط مش معناه إن حاجة سبب لحاجة.',
  settingsTitle: 'الإعدادات', secGeneral: 'عام', lang: 'اللغة', textSize: 'حجم الخط',
  contrast: 'تباين عالي', contrastSub: 'ألوان أوضح وخط أعلى تباين',
  motion: 'حركة أقل', motionSub: 'يوقف الأنيميشن والانتقالات',
  secContact: 'شخص تثق فيه', contactName: 'الاسم', contactPhone: 'رقم الموبايل',
  contactNote: 'بيظهر في وضع النوبة كزر اتصال مباشر. بيتحفظ على جهازك بس.', save: 'حفظ', savedContact: 'اتحفظ',
  secData: 'بياناتك', exportJson: 'تصدير نسخة من بياناتي', exportCsv: 'تصدير جدول (CSV)',
  exportNote: 'الملف بيتنزّل على جهازك إنتي. مفيش حاجة بتتبعت لأي مكان.',
  deleteAll: 'مسح كل البيانات', deleteNote: 'بيشيل كل التسجيلات وخريطة الجسم والنوبات من الجهاز.',
  confirmDelete: 'متأكدة؟ المسح نهائي، ومش ممكن نرجّع البيانات.', cancel: 'إلغاء', confirmYes: 'امسحي كل حاجة',
  deleted: 'اتمسح كله', exported: 'الملف نزل على جهازك',
  secAbout: 'عن التطبيق', aboutText: 'رِفقة أداة شخصية لتسجيل الأعراض ومتابعتها. مش بيشخّص، ومش بيعالج، ومش بديل عن استشارة طبيب أو مختص. لو عندك عرض جديد أو شديد أو بيزيد بسرعة، اطلبي رعاية طبية.',
  version: 'الإصدار', workingTitleNote: 'اسم مؤقت للمراجعة، لسه بيتفحص قبل الاعتماد.',
  flareEyebrow: 'وضع النوبة', flareSub: 'مش مطلوب منك حاجة دلوقتي. ولا تسجيلي، ولا تكمّلي حاجة. خدي نفس.',
  breathStart: 'تنفّسي معايا', breathStop: 'وقفي', inhale: 'شهيق', hold: 'احبسي شوية', exhale: 'زفير',
  restTitle: 'ارتاحي 10 دقايق', restSub: 'هعدّلك الوقت، وأنا ساكتة.', restStart: 'ابدأي', restPause: 'وقّفي مؤقتًا', restResume: 'كمّلي', restReset: 'من الأول',
  oneThingTitle: 'أهم حاجة واحدة النهارده', oneThingSub: 'حاجة واحدة بس. الباقي ممكن يستنى.', oneThingPlaceholder: 'مثال: أشرب مية وأنام بدري',
  callTitle: 'كلّمي حد تثق فيه', callSub: 'مكالمة على طول، من غير ما تدوري على الرقم.',
  callMissing: 'ضيفي الاسم والرقم من الإعدادات، ويبقى زر جاهز هنا.',
  urgentTitle: 'علامات محتاجة رعاية عاجلة', urgentSub: 'لو حصل أي من دول، ما تفترضيهاش نوبة — اطلبي رعاية طبية.',
  urgent1: 'ألم في الصدر، أو ضيق نفس جديد أو بيزيد.',
  urgent2: 'ضعف أو تنميل مفاجئ في الوش أو الدراع أو الرجل، أو كلام متلخبط.',
  urgent3: 'فقدان وعي، أو تشنجات، أو صداع مفاجئ شديد جدًا.',
  urgent4: 'حمى مع تيبس في الرقبة، أو طفح مش معروف سببه.',
  urgent5: 'جرح أو كدمة كبيرة، أو ألم جديد شديد وبيزيد بسرعة.',
  crisisLine: 'ولو حاسة إنك مش قادرة تكمل، أو عندك أفكار تأذي نفسك — دي حالة تستاهل مساعدة فورية. كلّمي حد قريب منك أو خدمات الطوارئ في بلدك.',
  noteFlareTitle: 'سطر عن النوبة', noteFlarePlaceholder: 'اختياري: إيه اللي حصل قبلها؟ إيه اللي ساعد؟',
  exitFlare: 'خرجت من النوبة', exitDone: 'سجّلنا إن النوبة خلصت. خدي وقتك.',
  flareFoot: 'رِفقة مش بديل عن الطبيب. الأعراض الجديدة أو الشديدة أو اللي بتزيد بسرعة محتاجة تقييم طبي.',
  onbTitle: 'رِفقة', onbSub: 'مساحة هادئة تتابعي فيها الألم والتعب والنوم والمزاج — يوم بيوم، من غير ضغط.',
  point1: 'تسجيل في 20 ثانية، من غير أي إلزام.',
  point2: 'خريطة جسم تحددي عليها مكان الألم وشدته.',
  point3: 'وضع نوبة مبسط لما اليوم يكون صعب.',
  point4: 'كل حاجة على جهازك: مفيش حساب ومفيش سيرفر.',
  start: 'يلا نبدأ', onbFine: 'رِفقة أداة تتبّع شخصية. مش بيشخّص، ومش بيعالج، ومش بديل عن استشارة طبيب.',
  regionHead: 'الرأس', regionNeck: 'الرقبة', regionShoulderL: 'الكتف الشمال', regionShoulderR: 'الكتف اليمين',
  regionChest: 'الصدر', regionAbdomen: 'البطن', regionHips: 'الحوض',
  regionUpperArmL: 'الذراع الشمال (فوق)', regionUpperArmR: 'الذراع اليمين (فوق)',
  regionForearmL: 'الساعد الشمال', regionForearmR: 'الساعد اليمين',
  regionHandL: 'الكف الشمال', regionHandR: 'الكف اليمين',
  regionThighL: 'الفخذ الشمال', regionThighR: 'الفخذ اليمين',
  regionKneeL: 'الركبة الشمال', regionKneeR: 'الركبة اليمين',
  regionCalfL: 'السمانة الشمال', regionCalfR: 'السمانة اليمين',
  regionFootL: 'القدم الشمال', regionFootR: 'القدم اليمين',
  regionUpperBack: 'أعلى الضهر', regionMidBack: 'وسط الضهر', regionLowerBack: 'أسفل الضهر',
  regionButtockL: 'الشمال (خلف)', regionButtockR: 'اليمين (خلف)'
},
en: {
  appName: 'Rifqa', tagline: 'A daily space for chronic pain', dir: 'ltr', badge: 'Early version',
  nav_today: 'Today', nav_log: 'Log', nav_body: 'Body', nav_patterns: 'Patterns',
  greetMorning: 'Good morning', greetAfternoon: 'Good afternoon', greetEvening: 'Good evening', greetNight: 'Late night',
  homeSub: 'How are you today? One tap is enough.',
  loggedTitle: "Today's log", notLoggedTitle: 'Nothing logged yet today',
  loggedText: 'Saved. You can change anything, any time.', notLoggedText: 'Five taps, about 20 seconds.',
  lastLogWas: 'Last log was {d}. That is completely fine, today is a fresh page.',
  logNow: 'Log now', editLog: 'Edit',
  flareCta: "I'm having a flare", flareTitle: "We're with you", flareCtaSub: 'A stripped-down mode: breathe, rest, one thing only.',
  quickLog: 'Log today', quickLogSub: '20 seconds',
  quickMap: 'Body map', quickMapSub: 'Mark where it hurts',
  quickPatterns: 'Patterns', quickPatternsSub: 'Last 7 and 30 days',
  oneThingLabel: 'The one thing today', oneThingEmpty: 'Nothing written. That is allowed.',
  privacyLine: 'Everything stays on your device. No account, no server.',
  installTitle: 'Add Rifqa to your home screen',
  installBtn: 'Install app', installHint: 'Opens faster, without the browser bar.',
  installDone: 'Installed. You will find it on your home screen.',
  installRow: 'Install app', installRowSub: 'Add Rifqa to your home screen',
  installHelpTitle: 'How to install', installHelpDone: 'Got it',
  dismiss: 'Dismiss',
  checkTitle: "Today's check-in", checkSub: 'Every tap saves on its own. You do not have to finish.',
  pain: 'Pain', fatigue: 'Fatigue', sleep: 'Sleep quality', mood: 'Mood', fog: 'Brain fog',
  chipSleep: 'Sleep', chipMood: 'Mood', chipFog: 'Fog',
  hint0to10: '0 = none · 10 = worst possible',
  saved: 'Saved',
  noteLabel: 'Add a note', notePlaceholder: 'e.g. woke up stiff, walking was hard.',
  painD: ['None', 'Very mild', 'Mild', 'Mild', 'Moderate', 'Moderate', 'Moderate', 'Severe', 'Severe', 'Very severe', 'Worst'],
  sleepO: ['Very poor', 'Poor', 'Okay', 'Good', 'Great'],
  moodO: ['Awful', 'Low', 'Okay', 'Good', 'Great'],
  mapTitle: 'Body map', mapSub: 'Tap where it hurts. It saves to today.',
  front: 'Front', back: 'Back',
  legendMild: 'Mild', legendMid: 'Moderate', legendHigh: 'Severe',
  mapEmpty: 'No areas marked yet. Tap any region to start.',
  mapCount: '{n} areas marked today',
  sheetSeverity: 'Pain level', sheetType: 'Kind of sensation', sheetTypeHint: 'Choose all that apply',
  clearRegion: 'Clear area', done: 'Done',
  typeBurn: 'Burning', typeStab: 'Stabbing', typePress: 'Pressing', typeNumb: 'Numb/tingling', typeStiff: 'Stiffness', typeAche: 'Aching',
  patternsTitle: 'Patterns', patternsSub: 'Computed only from what you logged on this device.',
  range7: '7 days', range30: '30 days',
  metricPain: 'Average pain', metricFatigue: 'Average fatigue', metricSleep: 'Average sleep', metricDays: 'Days logged',
  of10: 'of 10', of5: 'of 5', dayUnit: 'days',
  chartPain: 'Pain', chartFatigue: 'Fatigue', chartSleep: 'Sleep',
  notEnough: 'A few more logged days and a pattern starts to show. No rush at all.',
  emptyPatternsT: 'Nothing to read yet',
  emptyPatternsS: 'Patterns build from your daily check-in. Log the first day and your averages and charts start here.',
  emptyPatternsBtn: 'Log today',
  noData: 'No data in this range.',
  avgInsight: 'Average pain in this range is {v} of 10, and pain was 7 or more on {hi} days.',
  sleepInsight: 'On {n} days you logged both sleep and pain: pain averaged about {d} points higher on your lower-sleep days. That is a correlation in your own records, not proof that sleep is the cause.',
  sleepNoDiff: 'No clear difference in pain between good-sleep and poor-sleep days in your records.',
  bodyInsight: 'Most repeated area: {region} ({n} days).',
  flareInsight: 'You logged {n} flare(s) in this range.',
  disclaimerPatterns: 'These patterns come from your own records. Not a diagnosis, not medical advice, and a correlation is not a cause.',
  settingsTitle: 'Settings', secGeneral: 'General', lang: 'Language', textSize: 'Text size',
  contrast: 'High contrast', contrastSub: 'Stronger colours and contrast',
  motion: 'Reduce motion', motionSub: 'Turns off animation and transitions',
  secContact: 'Trusted person', contactName: 'Name', contactPhone: 'Phone number',
  contactNote: 'Shown in flare mode as a one-tap call button. Stored on this device only.', save: 'Save', savedContact: 'Saved',
  secData: 'Your data', exportJson: 'Export a copy of my data', exportCsv: 'Export a table (CSV)',
  exportNote: 'The file downloads to your device. Nothing is sent anywhere.',
  deleteAll: 'Delete all data', deleteNote: 'Removes every log, body map mark and flare from this device.',
  confirmDelete: 'Are you sure? This is permanent and cannot be undone.', cancel: 'Cancel', confirmYes: 'Delete everything',
  deleted: 'All data deleted', exported: 'File downloaded',
  secAbout: 'About', aboutText: 'Rifqa is a personal tool for recording and reviewing symptoms. It does not diagnose, treat, or replace advice from a doctor or specialist. If a symptom is new, severe, or getting worse quickly, seek medical care.',
  version: 'Version', workingTitleNote: 'Working title for review, not yet cleared.',
  flareEyebrow: 'Flare mode', flareSub: 'Nothing is required of you right now. Not logging, not finishing anything. Take a breath.',
  breathStart: 'Breathe with me', breathStop: 'Stop', inhale: 'Breathe in', hold: 'Hold', exhale: 'Breathe out',
  restTitle: 'Rest for 10 minutes', restSub: 'I will keep the time and stay quiet.', restStart: 'Start', restPause: 'Pause', restResume: 'Resume', restReset: 'Reset',
  oneThingTitle: 'The one thing today', oneThingSub: 'One thing only. The rest can wait.', oneThingPlaceholder: 'e.g. drink water and sleep early',
  callTitle: 'Call someone you trust', callSub: 'One tap, no searching for the number.',
  callMissing: 'Add a name and number in settings and this becomes a ready button.',
  urgentTitle: 'Signs that need urgent care', urgentSub: 'If any of these happen, do not assume it is a flare. Seek medical care.',
  urgent1: 'Chest pain, or new or worsening shortness of breath.',
  urgent2: 'Sudden weakness or numbness in the face, arm or leg, or slurred speech.',
  urgent3: 'Loss of consciousness, seizures, or a sudden very severe headache.',
  urgent4: 'Fever with a stiff neck, or an unexplained rash.',
  urgent5: 'A large wound or bruise, or severe new pain that is getting worse quickly.',
  crisisLine: 'And if you feel you cannot keep going, or you have thoughts of harming yourself, that needs immediate help. Call someone close to you, or emergency services where you live.',
  noteFlareTitle: 'A line about this flare', noteFlarePlaceholder: 'Optional: what came before it? What helped?',
  exitFlare: 'The flare is over', exitDone: 'Flare closed. Take your time.',
  flareFoot: 'Rifqa is not a substitute for a doctor. New, severe, or quickly worsening symptoms need medical assessment.',
  onbTitle: 'Rifqa', onbSub: 'A calm space to follow pain, fatigue, sleep and mood, day by day, with no pressure.',
  point1: 'A 20-second check-in, with no obligation.',
  point2: 'A body map to mark where it hurts and how much.',
  point3: 'A stripped-down flare mode for the hard days.',
  point4: 'Everything on your device: no account, no server.',
  start: 'Get started', onbFine: 'Rifqa is a personal tracking tool. It does not diagnose or treat, and does not replace advice from a doctor.',
  regionHead: 'Head', regionNeck: 'Neck', regionShoulderL: 'Left shoulder', regionShoulderR: 'Right shoulder',
  regionChest: 'Chest', regionAbdomen: 'Abdomen', regionHips: 'Hips',
  regionUpperArmL: 'Left upper arm', regionUpperArmR: 'Right upper arm',
  regionForearmL: 'Left forearm', regionForearmR: 'Right forearm',
  regionHandL: 'Left hand', regionHandR: 'Right hand',
  regionThighL: 'Left thigh', regionThighR: 'Right thigh',
  regionKneeL: 'Left knee', regionKneeR: 'Right knee',
  regionCalfL: 'Left calf', regionCalfR: 'Right calf',
  regionFootL: 'Left foot', regionFootR: 'Right foot',
  regionUpperBack: 'Upper back', regionMidBack: 'Mid back', regionLowerBack: 'Lower back',
  regionButtockL: 'Left buttock', regionButtockR: 'Right buttock'
}
};


/* ---------- v2 copy ---------- */
var EXTRA = {
ar: {
  nav_more: 'المزيد',
  railToday: 'متابعتك النهارده', railTodaySub: 'سريع، من غير إلزام',
  railCare: 'توعية ودعم', railCareSub: 'برامج مع دكتورة نون',
  railTools: 'أدواتك', railToolsSub: 'كل حاجة محفوظة على جهازك',
  more: 'المزيد', moreSub: 'كل حاجة في مكان واحد',
  posterLog: 'تسجيل النهارده', posterLogDone: 'اتسجّل', posterLogNew: 'لسه',
  posterMap: 'خريطة الجسم', posterMapS: 'حددي مكان الألم',
  posterPatterns: 'الأنماط', posterPatternsS: 'آخر 7 و30 يوم',
  posterFlare: 'وضع النوبة', posterFlareS: 'تنفّس وراحة',
  posterNutrition: 'التوعية الغذائية', posterNutritionS: 'جلسات توعية جماعية',
  posterSupport: 'الدعم النفسي', posterSupportS: 'توعية ومهارات تعامل',
  posterVisit: 'زيارة الطبيب', posterVisitS: 'ملخص من سجلاتك',
  offBadgeNote: 'التفاصيل على واتساب',
  bigLog: 'تسجيل', bigMap: 'الجسم', bigPatterns: 'الأنماط', bigNutrition: 'التغذية', bigSupport: 'الدعم', bigVisit: 'الزيارة',
  railCareTag: 'برامج دكتورة نون', railTodayTag: 'متابعة سريعة', railToolsTag: 'كل أدواتك',
  adLabel: 'إعلان', adTitle: 'مساحة إعلانية', adText: 'مكان متاح لعيادة أو معمل أو مختص.',
  adCta: 'للاستفسار عن الإعلان', adWa: 'واتساب',
  toolVisit: 'زيارة الطبيب', toolVisitS: 'ملخص تقرأيه أو توريه للطبيب',
  toolHelped: 'اللي ساعدني', toolHelpedS: 'سجّلي اللي خفف عنك',
  toolFactors: 'العوامل', toolFactorsS: 'توتر، نشاط، طقس، أكل — ملاحظات بس',
  toolMeds: 'الأدوية والمواعيد', toolMedsS: 'تنظيم من غير نصايح دواء',
  toolNotes: 'ملاحظاتي', toolNotesS: 'دوّري في ملاحظات أيامك',
  toolSettings: 'الإعدادات', toolSettingsS: 'المظهر والبيانات واللغة',
  offerIncludes: 'اللي بيشمله', offerNot: 'اللي مش بيشمله', subscribe: 'اشترك بخصم 50%',
  offerFine: 'السعر ومدة البرنامج بيتحددوا في المحادثة على واتساب. مفيش أي دفع جوه التطبيق.',
  offBadge: 'خصم 50%',
  nutritionLead: 'برنامج توعية غذائية جماعي: تفهمي أساسيات الأكل المتوازن من غير حمية ولا ممنوعات، وتختاري اللي يناسب يومك.',
  nutritionB1: 'جلسات توعية جماعية أسبوعية عن الأكل المتوازن والطاقة.',
  nutritionB2: 'أفكار وجبات سهلة في أيام التعب، وتجهيز أكل مسبق بخطوات قليلة.',
  nutritionB3: 'قراءة الملصقات، والشهية، والفرق بين التوعية والحمية العلاجية.',
  nutritionB4: 'مساحة أسئلة جماعية، وملاحظات شخصية على أكل وسجلاتك.',
  nutritionN1: 'مش خطة غذائية شخصية ولا حساب سعرات فردي.',
  nutritionN2: 'مفيش مكمّلات ولا جرعات ولا أدوية، ومفيش وعود شفاء.',
  nutritionN3: 'مش بديل عن استشارة طبيب أو أخصائي تغذية معتمد لحالتك.',
  supportLead: 'برنامج توعية ودعم نفسي: فهم التوتر والقلق المصاحب للألم المزمن، ومهارات تهدئة، ومتى تدوري على مختص.',
  supportB1: 'جلسات توعية جماعية عن القلق والتوتر والإحباط مع الألم المزمن.',
  supportB2: 'تمارين تنفّس وتنظيم مشاعر وإعداد لمقابلة مختص.',
  supportB3: 'علامات تستاهلي معاها مساعدة متخصصة، وإزاي تدوري عليها.',
  supportB4: 'مساحة جماعية للأسئلة، بخصوصية.',
  supportN1: 'مش علاج نفسي، ومش تشخيص، ومش جلسة فردية مع معالج.',
  supportN2: 'مفيش وعود بتحسّن مضمون، ولا استبدال لأي علاج دوائي.',
  supportN3: 'لو في أزمة أو أفكار تأذي نفسك، دي حالة تستاهل مساعدة فورية.',
  visitTitle: 'زيارة الطبيب', visitLead: 'ملخص من سجلاتك إنتي، تقرأيه في العيادة أو توريه للطبيب. مش تقرير طبي ولا تشخيص.',
  visitPeriod: 'آخر 4 أسابيع', visitPain: 'متوسط الألم', visitSleep: 'متوسط النوم', visitFatigue: 'متوسط التعب',
  visitDays: 'أيام مسجّلة', visitAreas: 'أكتر أماكن متكررة', visitFlares: 'نوبات مسجّلة',
  visitQuestions: 'أسئلتك للطبيب', visitAddQ: 'أضيفي سؤال', visitQPh: 'مثال: هل الألم اللي في ضهري محتاج فحص؟',
  visitCopy: 'نسخ الملخص', visitCopied: 'اتنسخ',
  visitFine: 'كل الأرقام دي من اللي سجّلتيها بنفسك. الطبيب هو اللي يفسّرها.',
  factorsTitle: 'العوامل', factorsLead: 'سجّلي اللي حواليك في اليوم. دي ملاحظات، مش أسباب: التطبيق مش بيقول إن حاجة سبب لحاجة.',
  stress: 'التوتر', activity: 'النشاط', weather: 'الطقس', food: 'أكل لاحظتي منه حاجة؟', other: 'حاجة تانية',
  weatherO: ['عادي', 'حار', 'بارد', 'متغير', 'رطب'], factorsSaved: 'اتحفظ',
  helpedTitle: 'اللي ساعدني', helpedLead: 'سجّلي اللي جربتيه وخفف عنك، ترجعي له وقت النوبة.',
  helpedAdd: 'أضيفي', helpedPh: 'مثال: كمادة دافية، أو مشي 5 دقايق',
  helpedEmpty: 'لسه مفيش حاجة مسجّلة النهارده.', helpedPast: 'أيام فاتت',
  medsTitle: 'الأدوية والمواعيد', medsLead: 'تنظيم بس: التطبيق بيسجّل اللي الطبيب كتبه، ومش بيقولك تاخدي إيه ولا تعدّلي جرعة.',
  medName: 'اسم الدواء', medDose: 'الجرعة زي ما الطبيب كتبها', medTimes: 'المواعيد (مثال: 9 ص، 9 م)',
  add: 'إضافة', del: 'حذف', visitsTitle: 'المواعيد', visitName: 'اسم الطبيب أو العيادة', visitDate: 'التاريخ', visitTime: 'الوقت',
  addToCal: 'أضيفي للتقويم', noMeds: 'مفيش أدوية مسجّلة.', noVisits: 'مفيش مواعيد مسجّلة.',
  notesTitle: 'ملاحظاتي', searchPh: 'دوّري في ملاحظاتك', noNotes: 'لسه مفيش ملاحظات. الملاحظة بتتكتب في شاشة التسجيل.',
  noResults: 'مفيش نتايج.', theme: 'المظهر', themeDay: 'نهاري', themeNight: 'ليلي نجمي',
  moreFlare: 'وضع النوبة', moreSub2: 'أدوات ومتابعة',
  adMsg: 'مرحبا دكتورة نون، عايزة أستفسر عن المساحة الإعلانية جوه تطبيق رِفقة.',
  waMsgNutrition: 'مرحبا دكتورة نون، عايزة أشترك في برنامج التوعية الغذائية بخصم 50%.',
  waMsgSupport: 'مرحبا دكتورة نون، عايزة أشترك في برنامج الدعم النفسي بخصم 50%.'
},
en: {
  nav_more: 'More',
  railToday: 'Today', railTodaySub: 'quick, nothing required',
  railCare: 'Guidance and support', railCareSub: 'programmes with Dr. Omnia',
  railTools: 'Your tools', railToolsSub: 'everything stays on this device',
  more: 'More', moreSub: 'everything in one place',
  posterLog: 'Today', posterLogDone: 'logged', posterLogNew: 'not yet',
  posterMap: 'Body map', posterMapS: 'mark where it hurts',
  posterPatterns: 'Patterns', posterPatternsS: 'last 7 and 30 days',
  posterFlare: 'Flare mode', posterFlareS: 'breathe and rest',
  posterNutrition: 'Nutrition awareness', posterNutritionS: 'group awareness sessions',
  posterSupport: 'Psychological support', posterSupportS: 'awareness and coping skills',
  posterVisit: 'Doctor visit', posterVisitS: 'a summary from your records',
  offBadgeNote: 'Details on WhatsApp',
  bigLog: 'Log', bigMap: 'Body', bigPatterns: 'Patterns', bigNutrition: 'Nutrition', bigSupport: 'Support', bigVisit: 'Visit',
  railCareTag: "Dr. Nour's programmes", railTodayTag: 'quick tracking', railToolsTag: 'all your tools',
  adLabel: 'Ad', adTitle: 'Advertising space', adText: 'Available for a clinic, lab or practitioner.',
  adCta: 'Ask about this space', adWa: 'WhatsApp',
  toolVisit: 'Doctor visit', toolVisitS: 'a summary to read out or hand over',
  toolHelped: 'What helped', toolHelpedS: 'record what eased it',
  toolFactors: 'Factors', toolFactorsS: 'stress, activity, weather, food: notes only',
  toolMeds: 'Medication and appointments', toolMedsS: 'an organiser, no advice',
  toolNotes: 'My notes', toolNotesS: 'search your daily notes',
  toolSettings: 'Settings', toolSettingsS: 'theme, data and language',
  offerIncludes: 'What it covers', offerNot: 'What it does not cover', subscribe: 'Subscribe with 50% off',
  offerFine: 'The price and the programme length are agreed in the WhatsApp conversation. No payment inside the app.',
  offBadge: '50% off',
  nutritionLead: 'A group nutrition awareness programme: the basics of balanced eating, with no diet and no forbidden list.',
  nutritionB1: 'Weekly group sessions on balanced eating and energy.',
  nutritionB2: 'Easy meal ideas for low-energy days and simple batch prep.',
  nutritionB3: 'Reading labels, appetite, and the difference between awareness and a therapeutic diet.',
  nutritionB4: 'A group space for questions, plus your own notes on food and symptoms.',
  nutritionN1: 'Not a personal meal plan or individual calorie counting.',
  nutritionN2: 'No supplements, doses or medication, and no cure claims.',
  nutritionN3: 'Not a replacement for a doctor or an accredited dietitian.',
  supportLead: 'A psychological awareness and support programme: understanding stress and anxiety alongside chronic pain, calming skills, and when to seek a specialist.',
  supportB1: 'Group awareness sessions on anxiety, stress and frustration with chronic pain.',
  supportB2: 'Breathing, emotional regulation and preparation for seeing a specialist.',
  supportB3: 'Signs that deserve professional help, and how to find it.',
  supportB4: 'A private group space for questions.',
  supportN1: 'Not psychotherapy, not a diagnosis, not an individual session with a therapist.',
  supportN2: 'No promise of improvement and no replacement for any treatment.',
  supportN3: 'If you are in crisis or having thoughts of harming yourself, that needs immediate help.',
  visitTitle: 'Doctor visit', visitLead: 'A summary from your own records, to read out or hand over. Not a medical report and not a diagnosis.',
  visitPeriod: 'last 4 weeks', visitPain: 'Average pain', visitSleep: 'Average sleep', visitFatigue: 'Average fatigue',
  visitDays: 'Days logged', visitAreas: 'Most repeated areas', visitFlares: 'Flares logged',
  visitQuestions: 'Your questions', visitAddQ: 'Add a question', visitQPh: 'e.g. does the pain in my back need imaging?',
  visitCopy: 'Copy the summary', visitCopied: 'Copied',
  visitFine: 'Every number here is what you recorded yourself. Only a doctor can interpret it.',
  factorsTitle: 'Factors', factorsLead: 'Record what surrounded the day. These are notes, not causes: the app never says one thing caused another.',
  stress: 'Stress', activity: 'Activity', weather: 'Weather', food: 'Anything you noticed with food?', other: 'Anything else',
  weatherO: ['Normal', 'Hot', 'Cold', 'Changeable', 'Humid'], factorsSaved: 'Saved',
  helpedTitle: 'What helped', helpedLead: 'Record what you tried that eased it, so you can find it again during a flare.',
  helpedAdd: 'Add', helpedPh: 'e.g. a warm compress, or a 5 minute walk',
  helpedEmpty: 'Nothing recorded today yet.', helpedPast: 'Earlier days',
  medsTitle: 'Medication and appointments', medsLead: 'An organiser only: it records what your doctor prescribed. It never suggests what to take or how much.',
  medName: 'Medication name', medDose: 'Dose as your doctor wrote it', medTimes: 'Times (e.g. 9 am, 9 pm)',
  add: 'Add', del: 'Delete', visitsTitle: 'Appointments', visitName: 'Doctor or clinic', visitDate: 'Date', visitTime: 'Time',
  addToCal: 'Add to calendar', noMeds: 'No medication recorded.', noVisits: 'No appointments recorded.',
  notesTitle: 'My notes', searchPh: 'Search your notes', noNotes: 'No notes yet. Notes are written on the check-in screen.',
  noResults: 'No matches.', theme: 'Appearance', themeDay: 'Day', themeNight: 'Night sky',
  moreFlare: 'Flare mode', moreSub2: 'tools and tracking',
  adMsg: 'Hello Dr. Omnia, I would like to ask about the advertising space in the Rifqa app.',
  waMsgNutrition: 'Hello Dr. Omnia, I would like to join the nutrition awareness programme with the 50% discount.',
  waMsgSupport: 'Hello Dr. Omnia, I would like to join the psychological support programme with the 50% discount.'
}
};
Object.keys(EXTRA).forEach(function (l) { Object.keys(EXTRA[l]).forEach(function (k) { STR[l][k] = EXTRA[l][k]; }); });

/* ---------- state ---------- */
var DEF = { v: 1, onboarded: false, days: {}, body: {}, flares: [], factors: {}, helped: {},
  questions: [], meds: [], visits: [], settings: {
  lang: 'ar', scale: 1, contrast: false, theme: 'light', motion: true,
  contact: { name: '', phone: '' }, installDismissed: false, installSeen: false
} };
var db = load();
var view = 'home';
var navDepth = 0, overlayPushed = 0;
var range = 7;
var mapSide = 'front';
var flareOpen = false;
var VIEWS = ['home','checkin','map','patterns','settings','more','nutrition','support','visit','factors','helped','meds','notes'];

function load() {
  try {
    var raw = localStorage.getItem(DB_KEY);
    if (!raw) return JSON.parse(JSON.stringify(DEF));
    var d = JSON.parse(raw);
    return merge(DEF, d);
  } catch (e) { return JSON.parse(JSON.stringify(DEF)); }
}
function merge(base, over) {
  var out = JSON.parse(JSON.stringify(base));
  if (!over || typeof over !== 'object') return out;
  Object.keys(over).forEach(function (k) {
    var v = over[k];
    if (v && typeof v === 'object' && !Array.isArray(v) && out[k] && typeof out[k] === 'object' && !Array.isArray(out[k])) out[k] = merge(out[k], v);
    else out[k] = v;
  });
  return out;
}
function save() {
  try { localStorage.setItem(DB_KEY, JSON.stringify(db)); return true; }
  catch (e) { toast(db.settings.lang === 'en' ? 'Storage is full, this change was not saved' : 'مساحة التخزين مليانة، التغيير ده ما اتحفظش'); return false; }
}
function L() { return db.settings.lang === 'en' ? 'en' : 'ar'; }
function t(k) { var s = STR[L()]; return s[k] != null ? s[k] : (STR.ar[k] != null ? STR.ar[k] : k); }
function fill(str, obj) { return String(str).replace(/\{(\w+)\}/g, function (m, k) { return obj[k] != null ? obj[k] : m; }); }

/* ---------- dates ---------- */
function key(d) {
  d = d || new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
function parseKey(k) { var p = k.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
function addDays(k, n) { var d = parseKey(k); d.setDate(d.getDate() + n); return key(d); }
var MONTHS = { ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] };
var DAYS = { ar: ['الأحد', 'الاتنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة', 'السبت'], en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] };
function fmtDate(k, short) {
  var d = parseKey(k), m = MONTHS[L()][d.getMonth()];
  if (short) return d.getDate() + ' ' + m;
  return (L() === 'ar' ? DAYS.ar[d.getDay()] + '، ' : DAYS.en[d.getDay()] + ', ') + d.getDate() + ' ' + m;
}
function today() { return key(new Date()); }
function day(k) {
  if (!db.days[k]) db.days[k] = {};
  return db.days[k];
}
function isEmptyDay(o) { return !o || Object.keys(o).filter(function (x) { return x !== 'updatedAt'; }).length === 0; }

/* ---------- ui helpers ---------- */
var toastTimer;
function toast(msg) {
  var el = $('#toast'); if (!el) return;
  el.textContent = msg; el.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.classList.remove('show'); }, 1700);
}
function sevColor(n) { return n >= 7 ? '#D9614F' : n >= 4 ? '#1D9BD1' : '#4FB8B4'; }
function sevClass(n) { return n >= 7 ? 'sev-high' : n >= 4 ? 'sev-mid' : 'sev-low'; }
function scaleHTML(name, value, opts) {
  opts = opts || {};
  var h = '<div class="scale" role="group" aria-label="' + esc(opts.label || name) + '">';
  for (var i = 0; i <= 10; i++) {
    h += '<button type="button" data-act="set" data-field="' + name + '" data-val="' + i + '"' +
      (value === i ? ' class="on"' : '') +
      ' aria-pressed="' + (value === i) + '">' + i + '</button>';
  }
  return h + '</div>';
}
function chipsHTML(name, items, value, multi) {
  var h = '<div class="chips" role="group">';
  items.forEach(function (it, i) {
    var on = multi ? (value || []).indexOf(it) >= 0 : value === i;
    h += '<button type="button" class="chip' + (on ? ' on' : '') + '" data-act="set" data-field="' + name + '" data-val="' + i + '"' +
      ' data-multi="' + (multi ? 1 : 0) + '" aria-pressed="' + on + '"><span class="dot"></span>' + esc(it) + '</button>';
  });
  return h + '</div>';
}
function num(n) { return (Math.round(n * 10) / 10).toString(); }

/* ---------- body map geometry ---------- */
function r2(n) { return Math.round(n * 10) / 10; }
function capsule(x1, y1, x2, y2, w1, w2) {
  var dx = x2 - x1, dy = y2 - y1, len = Math.sqrt(dx * dx + dy * dy) || 1;
  var ux = dx / len, uy = dy / len, nx = -uy, ny = ux;
  var r1 = w1 / 2, r2v = w2 / 2, k = 0.5523;
  var ax = x1 + nx * r1, ay = y1 + ny * r1;
  var bx = x2 + nx * r2v, by = y2 + ny * r2v;
  var cx = x2 - nx * r2v, cy = y2 - ny * r2v;
  var dx2 = x1 - nx * r1, dy2 = y1 - ny * r1;
  function p(x, y) { return r2(x) + ' ' + r2(y); }
  return 'M' + p(ax, ay) + 'L' + p(bx, by) +
    'C' + p(bx + ux * r2v * k, by + uy * r2v * k) + ' ' + p(cx + ux * r2v * k, cy + uy * r2v * k) + ' ' + p(cx, cy) +
    'L' + p(dx2, dy2) +
    'C' + p(dx2 - ux * r1 * k, dy2 - uy * r1 * k) + ' ' + p(ax - ux * r1 * k, ay - uy * r1 * k) + ' ' + p(ax, ay) + 'Z';
}
function rrect(x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  return 'M' + r2(x + r) + ' ' + r2(y) + 'h' + r2(w - 2 * r) + 'a' + r2(r) + ' ' + r2(r) + ' 0 0 1 ' + r2(r) + ' ' + r2(r) +
    'v' + r2(h - 2 * r) + 'a' + r2(r) + ' ' + r2(r) + ' 0 0 1 ' + r2(-r) + ' ' + r2(r) + 'h' + r2(-(w - 2 * r)) +
    'a' + r2(r) + ' ' + r2(r) + ' 0 0 1 ' + r2(-r) + ' ' + r2(-r) + 'v' + r2(-(h - 2 * r)) + 'a' + r2(r) + ' ' + r2(r) + ' 0 0 1 ' + r2(r) + ' ' + r2(-r) + 'Z';
}
function ell(cx, cy, rx, ry) {
  return 'M' + r2(cx - rx) + ' ' + r2(cy) + 'a' + r2(rx) + ' ' + r2(ry) + ' 0 1 0 ' + r2(2 * rx) + ' 0a' + r2(rx) + ' ' + r2(ry) + ' 0 1 0 ' + r2(-2 * rx) + ' 0Z';
}
/* one clean silhouette; regions sit on top and only show colour when marked */
var LIMBS = {
  armL: { x1: 157, y1: 104, x2: 168, y2: 256, w1: 26, w2: 15 },
  armR: { x1: 83, y1: 104, x2: 72, y2: 256, w1: 26, w2: 15 },
  legL: { x1: 106, y1: 224, x2: 105, y2: 410, w1: 32, w2: 17 },
  legR: { x1: 134, y1: 224, x2: 135, y2: 410, w1: 32, w2: 17 }
};
var SEGS = {
  arm: [['shoulder', 0.03, 0.17], ['upperArm', 0.17, 0.52], ['forearm', 0.52, 0.84], ['hand', 0.84, 0.995]],
  leg: [['thigh', 0.02, 0.46], ['knee', 0.46, 0.60], ['calf', 0.60, 0.93], ['foot', 0.93, 0.995]]
};
function segPath(L, t0, t1, shrink) {
  function px(t) { return L.x1 + (L.x2 - L.x1) * t; }
  function py(t) { return L.y1 + (L.y2 - L.y1) * t; }
  function pw(t) { return (L.w1 + (L.w2 - L.w1) * t) * (shrink || 0.94); }
  return capsule(px(t0), py(t0), px(t1), py(t1), pw(t0), pw(t1));
}
function silShapes() {
  return [
    ell(120, 42, 24, 29),
    rrect(108, 64, 24, 26, 9),
    rrect(92, 92, 56, 144, 26),
    ell(155, 108, 18, 16),
    ell(85, 108, 18, 16),
    capsule(LIMBS.armL.x1, LIMBS.armL.y1, LIMBS.armL.x2, LIMBS.armL.y2, LIMBS.armL.w1, LIMBS.armL.w2),
    capsule(LIMBS.armR.x1, LIMBS.armR.y1, LIMBS.armR.x2, LIMBS.armR.y2, LIMBS.armR.w1, LIMBS.armR.w2),
    capsule(LIMBS.legL.x1, LIMBS.legL.y1, LIMBS.legL.x2, LIMBS.legL.y2, LIMBS.legL.w1, LIMBS.legL.w2),
    capsule(LIMBS.legR.x1, LIMBS.legR.y1, LIMBS.legR.x2, LIMBS.legR.y2, LIMBS.legR.w1, LIMBS.legR.w2)
  ];
}
function limbRegions(side) {
  var out = [], armKey = side === 'L' ? 'armL' : 'armR', legKey = side === 'L' ? 'legL' : 'legR';
  SEGS.arm.forEach(function (s) { out.push({ id: s[0] + side, d: segPath(LIMBS[armKey], s[1], s[2]) }); });
  SEGS.leg.forEach(function (s) { out.push({ id: s[0] + side, d: segPath(LIMBS[legKey], s[1], s[2]) }); });
  return out;
}
function bodyRegions(side) {
  var base = [
    { id: 'head', d: ell(120, 42, 23, 28) },
    { id: 'neck', d: rrect(109, 66, 22, 24, 8) }
  ];
  if (side === 'front') {
    base.push({ id: 'chest', d: rrect(96, 94, 48, 58, 18) });
    base.push({ id: 'abdomen', d: rrect(98, 154, 44, 40, 14) });
    base.push({ id: 'hips', d: rrect(96, 194, 48, 36, 14) });
  } else {
    base.push({ id: 'upperBack', d: rrect(96, 94, 48, 46, 16) });
    base.push({ id: 'midBack', d: rrect(98, 142, 44, 34, 13) });
    base.push({ id: 'lowerBack', d: rrect(98, 178, 44, 34, 13) });
    base.push({ id: 'buttockL', d: rrect(122, 194, 23, 36, 11) });
    base.push({ id: 'buttockR', d: rrect(95, 194, 23, 36, 11) });
  }
  return base.concat(limbRegions('L'), limbRegions('R'));
}
function bodySVG(side) {
  var marks = db.body[today()] || {};
  var base = '<g class="silhouette" aria-hidden="true">' +
    silShapes().map(function (d) { return '<path d="' + d + '"/>'; }).join('') + '</g>';
  var hit = bodyRegions(side).map(function (r) {
    var mk = marks[r.id];
    var lvl = mk && mk.l != null ? mk.l : 0;
    var nm = t('region' + r.id.charAt(0).toUpperCase() + r.id.slice(1));
    return '<path class="rg' + (lvl > 0 ? ' has' : '') + '" d="' + r.d + '" data-region="' + r.id + '"' +
      (lvl > 0 ? ' style="--rc:' + sevColor(lvl) + '"' : '') +
      ' tabindex="0" role="button" aria-label="' + esc(nm) + '"/>';
  }).join('');
  return '<svg class="map-svg" viewBox="0 0 240 430" role="img" aria-label="' + esc(t('mapTitle')) + '">' +
    '<defs><linearGradient id="skinGrad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="430">' +
    '<stop offset="0" class="st0"/><stop offset="1" class="st1"/></linearGradient></defs>' +
    base + '<g class="hitlayer">' + hit + '</g></svg>';
}

/* ---------- shared chrome ---------- */
var MARK = '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="7.2" stroke="#EAF5F2" stroke-width="1.7" stroke-linecap="round" stroke-dasharray="31 15" transform="rotate(-35 12 12)"/><circle cx="12" cy="12" r="2.5" fill="#9FE3D6"/></svg>';
function header() {
  return '<div class="topbar"><div class="brand"><div class="brand-mark">' + MARK + '</div>' +
    '<div><div class="brand-name">' + t('appName') + '</div><div class="brand-sub">' + t('tagline') + '</div></div></div>' +
    '<div class="topbar-actions"><button class="icon-btn" data-act="go" data-view="settings" aria-label="' + esc(t('settingsTitle')) + '">' + I.gear + '</button></div></div>';
}
function navHTML() {
  var items = [['home', 'nav_today', I.home], ['checkin', 'nav_log', I.log], ['map', 'nav_body', I.body], ['patterns', 'nav_patterns', I.chart], ['more', 'nav_more', I.grid]];
  return '<nav class="nav"><div class="nav-inner">' + items.map(function (it) {
    return '<a href="#' + it[0] + '" class="' + (view === it[0] ? 'on' : '') + '" data-act="go" data-view="' + it[0] + '"' +
      (view === it[0] ? ' aria-current="page"' : '') + '>' + it[2] + '<span>' + t(it[1]) + '</span></a>';
  }).join('') + '</div></nav>';
}
function greeting() {
  var h = new Date().getHours();
  return h < 5 ? t('greetNight') : h < 12 ? t('greetMorning') : h < 17 ? t('greetAfternoon') : h < 22 ? t('greetEvening') : t('greetNight');
}
function lastLoggedBefore(k) {
  var keys = Object.keys(db.days).filter(function (x) { return x < k && !isEmptyDay(db.days[x]); }).sort();
  return keys.length ? keys[keys.length - 1] : null;
}
function isStandalone() {
  return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
}

/* ---------- home (v2 shell) ---------- */
var WA = '201060713242';
function waLink(text) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(text); }
function art(kind, c1, c2, bigWord, tag, wm, idx) {
  var id = 'p' + Math.random().toString(36).slice(2, 8);
  var shadow = '<filter id="sh' + id + '" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#06222B" flood-opacity=".45"/></filter>';
  var grain = '<filter id="gr' + id + '"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>';
  var defs = '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient>' +
    '<radialGradient id="b' + id + '" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".55"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="c' + id + '" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="' + c1 + '" stop-opacity=".85"/><stop offset="1" stop-color="' + c1 + '" stop-opacity="0"/></radialGradient>' +
    shadow + grain + '</defs>';

  // layered light blobs (gradient-mesh feel)
  var blobs = '<circle cx="152" cy="34" r="96" fill="url(#b' + id + ')" opacity=".55"/>' +
    '<circle cx="26" cy="196" r="92" fill="url(#c' + id + ')" opacity=".7"/>' +
    '<circle cx="118" cy="150" r="70" fill="url(#b' + id + ')" opacity=".18"/>';

  var ink = 'rgba(255,255,255,.92)', ink2 = 'rgba(255,255,255,.42)';
  var comp = {
    // sun arcs rising from the bottom, layered rings
    log: '<g fill="none" stroke="' + ink + '" stroke-linecap="round">' +
      '<path d="M10 150a90 90 0 0 1 180 0" stroke-width="1.4" opacity=".5"/>' +
      '<path d="M34 150a66 66 0 0 1 132 0" stroke-width="1.4" opacity=".38"/>' +
      '<path d="M58 150a42 42 0 0 1 84 0" stroke-width="1.4" opacity=".28"/></g>' +
      '<circle cx="100" cy="150" r="26" fill="#FFFFFF" opacity=".92"/>' +
      '<circle cx="100" cy="150" r="40" fill="none" stroke="' + ink2 + '" stroke-width="1" stroke-dasharray="2 5"/>' +
      '<g stroke="' + ink + '" stroke-width="2.6" stroke-linecap="round" opacity=".85"><path d="M100 150v-14"/><path d="M100 150h11"/></g>',
    // topographic contours + a spine of dots and one marked point
    map: '<g fill="none" stroke="' + ink + '" stroke-width="1.3">' +
      '<ellipse cx="100" cy="92" rx="74" ry="58" opacity=".30"/><ellipse cx="100" cy="92" rx="58" ry="44" opacity=".42"/>' +
      '<ellipse cx="100" cy="92" rx="42" ry="31" opacity=".55"/><ellipse cx="100" cy="92" rx="26" ry="19" opacity=".7"/></g>' +
      '<path d="M100 34c-16 0-24 10-24 26v30c0 9 5 14 11 14h26c6 0 11-5 11-14V60c0-16-8-26-24-26z" fill="none" stroke="' + ink + '" stroke-width="1.8" opacity=".9"/>' +
      '<circle cx="86" cy="84" r="7.5" fill="#FF7A66"/><circle cx="86" cy="84" r="14" fill="none" stroke="#FF7A66" stroke-width="1.4" opacity=".55"/>',
    // area chart with layered waves
    patterns: '<path d="M8 138c26-4 34-30 56-30s30 22 52 22 32-26 52-30 24 4 28 6v50H8z" fill="#FFFFFF" opacity=".16"/>' +
      '<path d="M8 138c26-4 34-30 56-30s30 22 52 22 32-26 52-30 24 4 28 6" fill="none" stroke="' + ink + '" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M8 160c30 6 40-10 62-10s28 14 50 14 34-16 56-16" fill="none" stroke="' + ink + '" stroke-width="1.2" opacity=".45" stroke-linecap="round"/>' +
      '<g fill="#FFFFFF"><circle cx="64" cy="108" r="3.4"/><circle cx="116" cy="130" r="3.4"/><circle cx="168" cy="100" r="3.4"/></g>',
    // botanical line work with layered leaves
    nutrition: '<g stroke="' + ink + '" fill="none" stroke-width="1.6" stroke-linecap="round">' +
      '<path d="M100 172c0-52 22-82 62-92" opacity=".9"/>' +
      '<path d="M100 172c0-46-20-74-58-84" opacity=".7"/>' +
      '<path d="M118 118c14-2 26-10 32-22-14-2-26 4-32 22z" fill="#FFFFFF" fill-opacity=".28"/>' +
      '<path d="M84 126c-14-4-24-14-28-26 14 0 24 8 28 26z" fill="#FFFFFF" fill-opacity=".22"/>' +
      '<path d="M112 92c10-6 20-18 22-30-14 2-22 12-22 30z" fill="#FFFFFF" fill-opacity=".2"/></g>' +
      '<g fill="' + ink + '" opacity=".8"><circle cx="132" cy="150" r="2.6"/><circle cx="70" cy="158" r="2.2"/><circle cx="148" cy="128" r="2"/></g>',
    // two overlapping circles, soft blend, small heart in the join
    support: '<circle cx="76" cy="104" r="46" fill="#FFFFFF" opacity=".22"/><circle cx="126" cy="104" r="46" fill="#FFFFFF" opacity=".22"/>' +
      '<circle cx="76" cy="104" r="46" fill="none" stroke="' + ink + '" stroke-width="1.4" opacity=".65"/>' +
      '<circle cx="126" cy="104" r="46" fill="none" stroke="' + ink + '" stroke-width="1.4" opacity=".65"/>' +
      '<path d="M101 122s-17-10-17-22a9.6 9.6 0 0 1 17-5.6A9.6 9.6 0 0 1 118 100c0 12-17 22-17 22z" fill="#FFFFFF" opacity=".95"/>',
    // stacked document panels at angles + orbit ring
    visit: '<g transform="rotate(-9 100 110)"><rect x="56" y="52" width="86" height="104" rx="14" fill="#FFFFFF" opacity=".16"/></g>' +
      '<g transform="rotate(4 100 110)"><rect x="60" y="46" width="86" height="104" rx="14" fill="#FFFFFF" opacity=".22"/></g>' +
      '<g transform="rotate(-2 100 110)"><rect x="64" y="40" width="86" height="104" rx="14" fill="#FFFFFF" opacity=".92"/>' +
      '<g stroke="' + c2 + '" stroke-width="2.4" stroke-linecap="round" opacity=".55"><path d="M78 66h58"/><path d="M78 84h40"/><path d="M78 102h48"/></g>' +
      '<circle cx="128" cy="122" r="10" fill="' + c1 + '"/><path d="M123 122l4 4 7-8" stroke="#FFFFFF" stroke-width="2.2" fill="none" stroke-linecap="round"/></g>' +
      '<ellipse cx="100" cy="112" rx="82" ry="58" fill="none" stroke="' + ink2 + '" stroke-width="1" stroke-dasharray="3 6" transform="rotate(-18 100 112)"/>'
  }[kind] || '';

  var text = '<g filter="url(#sh' + id + ')"><text x="184" y="204" text-anchor="start" direction="rtl" font-family="PlexAr,sans-serif" font-weight="700" font-size="32" fill="#FFFFFF">' + esc(bigWord) + '</text>' +
    (tag ? '<text x="184" y="226" text-anchor="start" direction="rtl" font-family="PlexAr,sans-serif" font-weight="500" font-size="11.5" fill="rgba(255,255,255,.85)">' + esc(tag) + '</text>' : '') + '</g>';

  return '<svg viewBox="0 0 200 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + defs +
    '<rect width="200" height="250" fill="url(#' + id + ')"/>' + blobs + comp +
    '<rect width="200" height="250" filter="url(#gr' + id + ')" opacity=".08"/>' +
    '<path d="M-20 236L120 -20h58L38 236z" fill="#FFFFFF" opacity=".05"/>' +
    '<path d="M-20 258L150 -20h26L6 258z" fill="#FFFFFF" opacity=".035"/>' +
    '<rect x="16" y="16" width="26" height="2" rx="1" fill="rgba(255,255,255,.55)"/>' +
    (idx ? '<text x="16" y="38" direction="ltr" font-family="PlexAr,sans-serif" font-weight="600" font-size="11" fill="rgba(255,255,255,.62)">' + esc(idx) + '</text>' : '') +
    (wm ? '<text x="196" y="112" text-anchor="end" direction="ltr" font-family="PlexAr,sans-serif" font-weight="700" font-size="104" fill="#FFFFFF" opacity=".22">' + esc(wm) + '</text>' : '') +
    text + '</svg>';
}

function poster(img, title, sub, view, badge, idx, variant, tint, tintD) {
  return '<a class="poster ' + (variant || 'v-full') + '" href="#' + view + '" data-act="go" data-view="' + view + '" aria-label="' + esc(title) + '"' +
    (tint ? ' style="--tint:' + tint + ';--tint-d:' + (tintD || tint) + '"' : '') + '>' +
    '<span class="poster-media"><img src="img/' + img + '.jpg" alt="" loading="lazy" decoding="async"></span>' +
    '<span class="poster-veil"></span>' +
    (badge ? '<span class="poster-tag">' + esc(badge) + '</span>' : '') +
    (idx ? '<span class="poster-num">' + idx + '</span>' : '') +
    '<span class="poster-type"><span class="poster-t">' + esc(title) + '</span><span class="poster-s">' + esc(sub) + '</span></span></a>';
}
function railHead(titleKey, subKey, moreView) {
  return '<div class="rail-head"><div><div class="rail-title">' + t(titleKey) + '</div><div class="rail-sub">' + t(subKey) + '</div></div>' +
    (moreView ? '<a class="rail-more" href="#' + moreView + '" data-act="go" data-view="' + moreView + '">' + t('more') + I.arrow + '</a>' : '') + '</div>';
}
function heroStars() {
  var s = '', pts = [[18,26],[52,12],[86,34],[120,18],[158,30],[196,14],[232,36],[268,20],[304,32],[338,16],[30,78],[74,96],[150,70],[214,88],[286,74],[330,92],[46,140],[128,150],[240,146],[318,138]];
  for (var i = 0; i < pts.length; i++) s += '<circle cx="' + pts[i][0] + '" cy="' + pts[i][1] + '" r="' + (i % 3 === 0 ? 1.5 : 1) + '" fill="rgba(240,210,126,' + (0.35 + (i % 4) * 0.15) + ')"/>';
  return '<svg class="hero-stars" viewBox="0 0 360 170" preserveAspectRatio="none" aria-hidden="true">' + s + '</svg>';
}
function homeHTML() {
  var k = today(), d = db.days[k], has = !isEmptyDay(d);
  var chips = '';
  if (has) {
    var rows = [];
    if (d.pain != null) rows.push(t('pain') + ' <b>' + d.pain + '</b>');
    if (d.fatigue != null) rows.push(t('fatigue') + ' <b>' + d.fatigue + '</b>');
    if (d.sleep != null) rows.push(t('chipSleep') + ' <b>' + t('sleepO')[d.sleep] + '</b>');
    if (d.fog != null) rows.push(t('chipFog') + ' <b>' + d.fog + '</b>');
    chips = rows.map(function (r) { return '<span class="hero-chip">' + r + '</span>'; }).join('');
  }
  var hero = '<div class="hero">' + '<div class="hero-media"><img src="img/hero.jpg" alt="" fetchpriority="high"></div>'
    + '<span class="hero-veil"></span>' +
    '<div class="hero-inner">' +
    '<div class="hero-eyebrow">' + greeting() + ' · ' + fmtDate(k) + '</div>' +
    '<h1 class="hero-title">' + (has ? t('loggedTitle') : t('notLoggedTitle')) + '</h1>' +
    '<p class="hero-text">' + (has ? t('loggedText') : t('homeSub')) + '</p>' +
    (has ? '<div class="hero-chips">' + chips + '</div>' : '') +
    '<div class="hero-cta"><button class="btn primary" data-act="go" data-view="checkin">' + (has ? t('editLog') : t('logNow')) + '</button>' +
    '<button class="btn ghostlight" data-act="flareOpen">' + I.flame + ' ' + t('flareCta') + '</button></div>' +
    '</div></div>';

  var rail1 = '<div class="rail">' + railHead('railToday', 'railTodaySub') + '<div class="rail-scroll">' +
    poster('poster-checkin', t('posterLog'), has ? t('posterLogDone') : t('posterLogNew'), 'checkin', null, '01', 'v-full', '#3B5C7A', '#13293D') +
    poster('poster-body', t('posterMap'), t('posterMapS'), 'map', null, '02', 'v-split', '#7A4A3A', '#3A211A') +
    poster('poster-patterns', t('posterPatterns'), t('posterPatternsS'), 'patterns', null, '03', 'v-band', '#4A3C6B', '#221A3A') +
    '</div></div>';
    poster('log', '#1D9BD1', '#0B5F7A', t('bigLog'), t('posterLog'), has ? t('posterLogDone') : t('posterLogNew'), 'checkin', null, (has && d.pain != null) ? String(d.pain) : '', '01') +
    poster('map', '#0FA3A8', '#08424F', t('bigMap'), t('posterMap'), t('posterMapS'), 'map', null, '', '02') +
    poster('patterns', '#38B8C9', '#0B6E86', t('bigPatterns'), t('posterPatterns'), t('posterPatternsS'), 'patterns', null, '', '03') +
    '</div></div>';

  var rail2 = '<div class="rail w2">' + railHead('railCare', 'railCareSub', 'more') + '<div class="rail-scroll">' +
    poster('poster-nutrition', t('posterNutrition'), t('posterNutritionS'), 'nutrition', t('offBadge'), '04', 'v-inset', '#2F6B4A', '#123726') +
    poster('poster-support', t('posterSupport'), t('posterSupportS'), 'support', t('offBadge'), '05', 'v-full', '#2E5E7A', '#102A3A') +
    poster('poster-visit', t('posterVisit'), t('posterVisitS'), 'visit', null, '06', 'v-top', '#8A5A2B', '#3A2312') +
    '</div></div>';
    poster('nutrition', '#7FD6C8', '#12857F', t('bigNutrition'), t('posterNutrition'), t('posterNutritionS'), 'nutrition', t('offBadge'), '', '04') +
    poster('support', '#4FA8E0', '#1B5E8C', t('bigSupport'), t('posterSupport'), t('posterSupportS'), 'support', t('offBadge'), '', '05') +
    poster('visit', '#2BB3B0', '#0C5566', t('bigVisit'), t('posterVisit'), t('posterVisitS'), 'visit', null, '', '06') +
    '</div></div>';

  var ad = '<div class="adcard"><div class="ad-top"><span class="ad-badge">' + t('adLabel') + '</span><span class="ad-kicker">' + t('adTitle') + '</span></div>' +
    '<div class="ad-text">' + t('adText') + '</div>' +
    '<a class="ad-cta" href="' + waLink(t('adMsg')) + '" target="_blank" rel="noopener">' + I.wa + ' ' + t('adCta') + '</a></div>';

  var tools = '<div class="rail">' + railHead('railTools', 'railToolsSub') +
    '<div class="list-card">' +
    listRow('visit', I.stetho, 'bg-teal', 'shape-squircle', 'toolVisit', 'toolVisitS') +
    listRow('helped', I.heart, 'bg-mint', 'shape-pill', 'toolHelped', 'toolHelpedS') +
    listRow('factors', I.wave, 'bg-sky', 'shape-squircle', 'toolFactors', 'toolFactorsS') +
    listRow('meds', I.pill, 'bg-aqua', 'shape-pill', 'toolMeds', 'toolMedsS') +
    listRow('notes', I.note, 'bg-deep', 'shape-squircle', 'toolNotes', 'toolNotesS') +
    listRow('settings', I.gear, 'bg-slate', 'shape-squircle', 'toolSettings', 'toolSettingsS') +
    '</div></div>';

  return '<div class="screen">' + header() + hero + installStrip() + rail1 + rail2 + ad + tools +
    '<p class="disclaimer" style="text-align:center">' + t('privacyLine') + '</p></div>';
}
function listRow(view, icon, bg, shape, titleKey, subKey) {
  return '<a class="list-row" href="#' + view + '" data-act="go" data-view="' + view + '">' +
    '<span class="list-ico ' + bg + ' ' + shape + '">' + icon + '</span>' +
    '<span><span class="list-t">' + t(titleKey) + '</span><span class="list-s" style="display:block">' + t(subKey) + '</span></span>' +
    '<span class="list-r">' + I.arrow + '</span></a>';
}

/* ---------- check-in ---------- */
function fieldBlock(labelKey, valueHTML, control, hintKey) {
  return '<div class="field"><div class="field-head"><span class="field-label">' + t(labelKey) + '</span>' +
    (hintKey ? '<span class="field-hint">' + t(hintKey) + '</span>' : '') +
    (valueHTML ? '<span class="field-value">' + valueHTML + '</span>' : '') + '</div>' + control + '</div>';
}
function checkinHTML() {
  var k = today(), d = day(k);
  var painDesc = d.pain != null ? t('painD')[d.pain] : '';
  return '<div class="screen">' + header() +
    '<div><h1 class="onb-title" style="font-size:1.5rem">' + t('checkTitle') + '</h1>' +
    '<p class="hint" style="margin-top:4px">' + fmtDate(k) + ' · ' + t('checkSub') + '</p></div>' +
    '<div class="card">' +
    fieldBlock('pain', d.pain != null ? d.pain + '<span>/10 · ' + painDesc + '</span>' : '', scaleHTML('pain', d.pain, { label: t('pain') }), 'hint0to10') +
    fieldBlock('fatigue', d.fatigue != null ? d.fatigue + '<span>/10</span>' : '', scaleHTML('fatigue', d.fatigue, { label: t('fatigue') })) +
    fieldBlock('fog', d.fog != null ? d.fog + '<span>/10</span>' : '', scaleHTML('fog', d.fog, { label: t('fog') })) +
    fieldBlock('sleep', '', chipsHTML('sleep', t('sleepO'), d.sleep)) +
    fieldBlock('mood', '', chipsHTML('mood', t('moodO'), d.mood)) +
    '</div>' +
    '<div class="autosave">' + I.check + '<span>' + t('saved') + ' · ' + t('checkSub') + '</span></div>' +
    '<details class="card flat"' + (d.note ? ' open' : '') + '><summary style="cursor:pointer;font-weight:600;font-size:.92rem">' + t('noteLabel') + '</summary>' +
    '<textarea class="note-input" id="noteInput" style="margin-top:12px" rows="2" placeholder="' + esc(t('notePlaceholder')) + '">' + esc(d.note || '') + '</textarea></details>' +
    '<p class="disclaimer">' + t('aboutText') + '</p></div>';
}

/* ---------- map screen ---------- */
function mapHTML() {
  var k = today(), marks = db.body[k] || {};
  var count = Object.keys(marks).length;
  return '<div class="screen">' + header() +
    '<div><h1 class="onb-title" style="font-size:1.5rem">' + t('mapTitle') + '</h1>' +
    '<p class="hint" style="margin-top:4px">' + t('mapSub') + '</p></div>' +
    '<div class="seg"><button data-act="side" data-side="front" class="' + (mapSide === 'front' ? 'on' : '') + '">' + t('front') + '</button>' +
    '<button data-act="side" data-side="back" class="' + (mapSide === 'back' ? 'on' : '') + '">' + t('back') + '</button></div>' +
    '<div class="map-wrap">' + bodySVG(mapSide) + '</div>' +
    '<div class="legend"><span><i style="background:#4FA79B"></i>' + t('legendMild') + '</span>' +
    '<span><i style="background:#D9922F"></i>' + t('legendMid') + '</span>' +
    '<span><i style="background:#D9614F"></i>' + t('legendHigh') + '</span></div>' +
    '<div class="map-summary">' + I.body + '<span>' + (count ? fill(t('mapCount'), { n: count }) : t('mapEmpty')) + '</span></div>' +
    '<p class="disclaimer">' + t('aboutText') + '</p></div>';
}

function regionEditor(id) {
  var k = today();
  if (!db.body[k]) db.body[k] = {};
  var marks = db.body[k];
  var m = marks[id] || { l: null, t: [] };
  var types = ['typeBurn', 'typeStab', 'typePress', 'typeNumb', 'typeStiff', 'typeAche'];
  var name = t('region' + id.charAt(0).toUpperCase() + id.slice(1));
  var html = '<div class="sheet-backdrop" data-act="sheetClose"></div><div class="sheet" role="dialog" aria-modal="true" aria-label="' + esc(name) + '">' +
    '<div class="sheet-grab"></div><div class="sheet-head"><div><div class="sheet-title">' + esc(name) + '</div>' +
    '<div class="sheet-sub">' + fmtDate(k) + '</div></div>' +
    '<button class="sheet-close" data-act="sheetClose" aria-label="' + esc(t('done')) + '">' + I.close + '</button></div>' +
    '<div class="field"><div class="field-head"><span class="field-label">' + t('sheetSeverity') + '</span>' +
    '<span class="field-value" id="sevVal">' + (m.l != null ? m.l + '<span>/10</span>' : '') + '</span></div>' +
    '<div class="scale" id="sevScale" role="group" aria-label="' + esc(t('sheetSeverity')) + '">';
  for (var i = 0; i <= 10; i++) {
    html += '<button type="button" data-act="regionSev" data-region="' + id + '" data-val="' + i + '"' +
      (m.l === i ? ' class="on"' : '') + '>' + i + '</button>';
  }
  html += '</div></div><div class="field"><div class="field-head"><span class="field-label">' + t('sheetType') + '</span>' +
    '<span class="field-hint">' + t('sheetTypeHint') + '</span></div><div class="chips three" id="typeChips">';
  types.forEach(function (tk) {
    var on = (m.t || []).indexOf(tk) >= 0;
    html += '<button type="button" class="chip' + (on ? ' on' : '') + '" data-act="regionType" data-region="' + id + '" data-type="' + tk + '" aria-pressed="' + on + '"><span class="dot"></span>' + t(tk) + '</button>';
  });
  html += '</div></div><div style="display:flex;gap:10px;margin-top:18px">' +
    '<button class="btn ghost small" data-act="regionClear" data-region="' + id + '" style="flex:1">' + I.trash + t('clearRegion') + '</button>' +
    '<button class="btn small" data-act="sheetClose" style="flex:1.4">' + t('done') + '</button></div></div>';
  var root = $('#sheetRoot');
  root.innerHTML = html;
  document.body.style.overflow = 'hidden';
  pushOverlay();
}
function closeSheet() {
  $('#sheetRoot').innerHTML = '';
  document.body.style.overflow = '';
}

/* ---------- patterns ---------- */
function series(n) {
  var out = [], k = today();
  for (var i = n - 1; i >= 0; i--) {
    var kk = addDays(k, -i), d = db.days[kk] || {};
    out.push({ k: kk, pain: d.pain, fatigue: d.fatigue, sleep: d.sleep, logged: !isEmptyDay(d) });
  }
  return out;
}
function avg(arr) {
  var v = arr.filter(function (x) { return x != null; });
  if (!v.length) return null;
  return v.reduce(function (a, b) { return a + b; }, 0) / v.length;
}
function chartHTML(titleKey, data, cls, max, axisLabels) {
  var last = null;
  data.forEach(function (p) { if (p != null) last = p; });
  var bars = data.map(function (v) {
    if (v == null) return '<div class="bar-wrap"><div class="bar empty" style="height:100%"></div></div>';
    return '<div class="bar-wrap"><div class="bar ' + cls + '" style="height:' + Math.max(6, (v / max) * 100) + '%"></div></div>';
  }).join('');
  var axis = axisLabels && axisLabels.length
    ? '<div class="chart-axis">' + axisLabels.map(function (l) { return '<span>' + esc(l) + '</span>'; }).join('') + '</div>'
    : '';
  return '<div class="card chart-card"><div class="chart-head"><span class="chart-title">' + t(titleKey) + '</span>' +
    '<span class="chart-last">' + (last != null ? num(last) : '—') + '</span></div>' +
    '<div class="chart">' + bars + '</div>' + axis + '</div>';
}
function axisLabelsFor(data) {
  var idx = [];
  data.forEach(function (x, i) { if (data.length <= 7 || i % 5 === 0) idx.push(i); });
  return idx.map(function (i) { return String(parseKey(data[i].k).getDate()); });
}
function patternsHTML() {
  var data = series(range);
  var painVals = data.map(function (x) { return x.pain; });
  var fatVals = data.map(function (x) { return x.fatigue; });
  var sleepVals = data.map(function (x) { return x.sleep; });
  var daysLogged = data.filter(function (x) { return x.logged; }).length;
  var avgPain = avg(painVals), avgFat = avg(fatVals), avgSleep = avg(sleepVals);
  var insights = [];

  if (daysLogged < 3) {
    insights.push('<p>' + t('notEnough') + '</p>');
  } else {
    var hi = painVals.filter(function (v) { return v != null && v >= 7; }).length;
    if (avgPain != null) insights.push('<p>' + fill(t('avgInsight'), { v: num(avgPain), hi: hi }) + '</p>');
    var pairs = data.filter(function (x) { return x.sleep != null && x.pain != null; });
    if (pairs.length >= 5) {
      var sAvg = avg(pairs.map(function (x) { return x.sleep; }));
      var low = pairs.filter(function (x) { return x.sleep <= sAvg - 0.5; }).map(function (x) { return x.pain; });
      var high = pairs.filter(function (x) { return x.sleep >= sAvg + 0.5; }).map(function (x) { return x.pain; });
      if (low.length >= 2 && high.length >= 2) {
        var diff = avg(low) - avg(high);
        if (diff >= 1) insights.push('<p>' + fill(t('sleepInsight'), { n: pairs.length, d: num(diff) }) + '</p>');
        else insights.push('<p>' + t('sleepNoDiff') + '</p>');
      }
    }
    var tally = {};
    data.forEach(function (x) {
      var b = db.body[x.k] || {};
      Object.keys(b).forEach(function (id) { tally[id] = (tally[id] || 0) + 1; });
    });
    var best = null;
    Object.keys(tally).forEach(function (id) { if (!best || tally[id] > tally[best]) best = id; });
    if (best) insights.push('<p>' + fill(t('bodyInsight'), {
      region: '<b>' + esc(t('region' + best.charAt(0).toUpperCase() + best.slice(1))) + '</b>', n: tally[best]
    }) + '</p>');
    var start = data[0].k;
    var flares = db.flares.filter(function (f) { return key(new Date(f.start)) >= start; }).length;
    if (flares > 0) insights.push('<p>' + fill(t('flareInsight'), { n: flares }) + '</p>');
  }

  var avgSleep5 = avg(sleepVals.map(function (v) { return v == null ? null : v + 1; }));
  var metrics = '<div class="metrics">' +
    metricCard('metricPain', avgPain, t('of10'), 'pain') +
    metricCard('metricFatigue', avgFat, t('of10'), 'fatigue') +
    metricCard('metricSleep', avgSleep5, t('of5'), 'sleep') +
    metricCard('metricDays', daysLogged, t('dayUnit'), 'days') + '</div>';

  var axis = axisLabelsFor(data);
  return '<div class="screen">' + header() +
    '<div><h1 class="onb-title" style="font-size:1.5rem">' + t('patternsTitle') + '</h1>' +
    '<p class="hint" style="margin-top:4px">' + t('patternsSub') + '</p></div>' +
    '<div class="seg"><button data-act="range" data-range="7" class="' + (range === 7 ? 'on' : '') + '">' + t('range7') + '</button>' +
    '<button data-act="range" data-range="30" class="' + (range === 30 ? 'on' : '') + '">' + t('range30') + '</button></div>' +
    (daysLogged === 0 ? '<div class="card empty-card"><div class="card-title">' + t('emptyPatternsT') + '</div>' +
      '<p class="hint" style="margin-top:6px">' + t('emptyPatternsS') + '</p>' +
      '<a class="btn accent" style="margin-top:12px" href="#checkin" data-act="go" data-view="checkin">' + t('emptyPatternsBtn') + '</a></div>' : '') +
    metrics +
    chartHTML('chartPain', painVals, 'pain', 10, axis) +
    chartHTML('chartFatigue', fatVals, 'fatigue', 10, axis) +
    chartHTML('chartSleep', sleepVals.map(function (v) { return v == null ? null : (v + 1); }), 'sleep', 5, axis) +
    (insights.length ? '<div class="insight"><div class="i-ico">' + I.spark + '</div><div>' + insights.join('') + '</div></div>' : '') +
    '<p class="disclaimer">' + t('disclaimerPatterns') + '</p></div>';
}
function metricCard(labelKey, value, unit, cls) {
  return '<div class="metric"><div class="m-l">' + t(labelKey) + '</div>' +
    '<div class="m-v">' + (value == null ? '—' : num(value)) + ' <small>' + unit + '</small></div>' +
    '<div class="m-s">' + (cls === 'days' ? '' : '') + '</div></div>';
}

/* ---------- settings ---------- */
function settingsHTML() {
  var s = db.settings, c = s.contact || { name: '', phone: '' };
  return '<div class="screen">' + header() +
    '<h1 class="onb-title" style="font-size:1.5rem">' + t('settingsTitle') + '</h1>' +
    '<div class="card"><div class="card-title">' + t('secGeneral') + '</div>' +
    '<div class="row"><div><div class="row-t">' + t('lang') + '</div></div><div class="row-r"><div class="lang-seg">' +
    '<button data-act="setLang" data-lang="ar" class="' + (L() === 'ar' ? 'on' : '') + '">العربية</button>' +
    '<button data-act="setLang" data-lang="en" class="' + (L() === 'en' ? 'on' : '') + '">English</button></div></div></div>' +
    '<div class="row"><div><div class="row-t">' + t('textSize') + '</div></div><div class="row-r"><div class="size-seg">' +
    '<button data-act="setScale" data-scale="0" class="' + (s.scale === 0 ? 'on' : '') + '">A</button>' +
    '<button data-act="setScale" data-scale="1" class="' + (s.scale === 1 ? 'on' : '') + '">A</button>' +
    '<button data-act="setScale" data-scale="2" class="' + (s.scale === 2 ? 'on' : '') + '">A</button></div></div></div>' +
    '<div class="row"><div><div class="row-t">' + t('theme') + '</div><div class="row-s">' + t('contrastSub') + '</div></div>' +
    '<div class="row-r"><div class="lang-seg">' +
    '<button data-act="setTheme" data-theme="light" class="' + (s.theme !== 'night' ? 'on' : '') + '">' + t('themeDay') + '</button>' +
    '<button data-act="setTheme" data-theme="night" class="' + (s.theme === 'night' ? 'on' : '') + '">' + t('themeNight') + '</button></div></div></div>' +
    '<div class="row"><div><div class="row-t">' + t('motion') + '</div><div class="row-s">' + t('motionSub') + '</div></div>' +
    '<div class="row-r"><button class="switch' + (s.motion ? '' : ' on') + '" data-act="toggleMotion" role="switch" aria-checked="' + (!s.motion) + '" aria-label="' + esc(t('motion')) + '"></button></div></div>' +
    (isStandalone() ? '' : '<div class="row"><div><div class="row-t">' + t('installRow') + '</div><div class="row-s">' + t('installRowSub') + '</div></div>' +
      '<div class="row-r"><button class="btn secondary small" data-act="installNow">' + t('installBtn') + '</button></div></div>') +
    '</div>' +
    '<div class="card"><div class="card-title">' + I.phone + t('secContact') + '</div>' +
    '<div class="row" style="border-bottom:none;padding-bottom:8px"><input class="field-input" id="cName" value="' + esc(c.name) + '" placeholder="' + esc(t('contactName')) + '" aria-label="' + esc(t('contactName')) + '"></div>' +
    '<div class="row" style="border-bottom:none;padding-top:0"><input class="field-input" id="cPhone" value="' + esc(c.phone) + '" placeholder="' + esc(t('contactPhone')) + '" inputmode="tel" aria-label="' + esc(t('contactPhone')) + '"></div>' +
    '<p class="hint" style="margin:8px 0 12px">' + t('contactNote') + '</p>' +
    '<button class="btn secondary block small" data-act="saveContact">' + t('save') + '</button></div>' +
    '<div class="card"><div class="card-title">' + I.lock + t('secData') + '</div>' +
    '<div class="row"><div><div class="row-t">' + t('exportJson') + '</div><div class="row-s">' + t('exportNote') + '</div></div>' +
    '<div class="row-r"><button class="btn secondary small" data-act="exportJson">' + I.down + '</button></div></div>' +
    '<div class="row"><div><div class="row-t">' + t('exportCsv') + '</div></div>' +
    '<div class="row-r"><button class="btn secondary small" data-act="exportCsv">' + I.down + '</button></div></div>' +
    '<div class="row"><div><div class="row-t" style="color:var(--coral)">' + t('deleteAll') + '</div><div class="row-s">' + t('deleteNote') + '</div></div>' +
    '<div class="row-r"><button class="btn danger small" data-act="deleteAll">' + I.trash + '</button></div></div></div>' +
    '<div class="card"><div class="card-title">' + t('secAbout') + '</div>' +
    '<p style="font-size:.88rem;color:var(--ink-2);line-height:1.7">' + t('aboutText') + '</p>' +
    '<div style="display:flex;gap:8px;align-items:center;margin-top:12px"><span class="pill">' + t('badge') + '</span>' +
    '<span class="hint">' + t('version') + ' 1.0 · ' + t('workingTitleNote') + '</span></div></div>' +
    '</div>';
}

/* ---------- onboarding ---------- */
function onboardingHTML() {
  var art = '<svg viewBox="0 0 300 190" fill="none" aria-hidden="true">' +
    '<defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#175651"/><stop offset="1" stop-color="#1C4A5C"/></linearGradient>' +
    '<radialGradient id="g2" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#9FE3D6" stop-opacity=".9"/><stop offset="1" stop-color="#9FE3D6" stop-opacity="0"/></radialGradient></defs>' +
    '<circle cx="150" cy="95" r="74" fill="url(#g1)"/>' +
    '<circle cx="196" cy="52" r="58" fill="url(#g2)"/>' +
    '<circle cx="150" cy="95" r="54" stroke="#7FD3C8" stroke-opacity=".55" stroke-width="1.2"/>' +
    '<circle cx="150" cy="95" r="40" stroke="#EAF5F2" stroke-opacity=".35" stroke-width="1.2"/>' +
    '<circle cx="150" cy="95" r="26" stroke="#EAF5F2" stroke-opacity=".55" stroke-width="1.2"/>' +
    '<circle cx="150" cy="95" r="9" fill="#EAF5F2" fill-opacity=".92"/>' +
    '</svg>';
  return '<div class="onb"><div class="onb-top"><div class="onb-art">' + art + '</div>' +
    '<h1 class="onb-title">' + t('onbTitle') + '</h1><p class="onb-sub">' + t('onbSub') + '</p>' +
    '<div class="onb-points">' +
    pointHTML(I.log, t('point1')) + pointHTML(I.body, t('point2')) + pointHTML(I.flame, t('point3')) + pointHTML(I.lock, t('point4')) +
    '</div></div><div class="onb-bottom">' +
    '<div class="lang-seg" style="align-self:center">' +
    '<button data-act="setLang" data-lang="ar" class="' + (L() === 'ar' ? 'on' : '') + '">العربية</button>' +
    '<button data-act="setLang" data-lang="en" class="' + (L() === 'en' ? 'on' : '') + '">English</button></div>' +
    '<button class="btn block" data-act="start">' + t('start') + '</button>' +
    '<p class="onb-fine">' + t('onbFine') + '</p></div></div>';
}
function pointHTML(icon, text) {
  return '<div class="onb-point"><span class="p-ico">' + icon + '</span><span>' + text + '</span></div>';
}

/* ---------- flare mode ---------- */
var BREATH = [{ k: 'inhale', s: 4 }, { k: 'hold', s: 2 }, { k: 'exhale', s: 6 }];
var breath = { on: false, idx: 0, timer: null };
var rest = { left: 600, on: false, timer: null };

function flareHTML() {
  var c = db.settings.contact || {};
  var hasContact = c.phone && c.phone.replace(/[^\d+]/g, '').length >= 5;
  var callBtn = hasContact
    ? '<a class="fact" href="tel:' + esc(c.phone.replace(/[^\d+]/g, '')) + '"><span class="f-ico">' + I.phone + '</span>' +
      '<span><span class="f-t">' + t('callTitle') + '</span><span class="f-s">' + esc(c.name || c.phone) + '</span></span><span class="f-r">' + I.arrow + '</span></a>'
    : '<button class="fact" data-act="contactSettings"><span class="f-ico">' + I.phone + '</span>' +
      '<span><span class="f-t">' + t('callTitle') + '</span><span class="f-s">' + t('callMissing') + '</span></span><span class="f-r">' + I.arrow + '</span></button>';
  var oneThing = (db.days[today()] && db.days[today()].oneThing) || '';
  return '<div class="flare" role="dialog" aria-modal="true" aria-label="' + esc(t('flareEyebrow')) + '"><div class="flare-inner">' +
    '<div class="flare-top"><span class="flare-brand"><span style="width:26px;height:26px;display:inline-grid;place-items:center">' + MARK + '</span>' + t('appName') + '</span>' +
    '<button class="flare-exit" data-act="flareClose">' + t('exitFlare') + '</button></div>' +
    '<div><div class="flare-eyebrow">' + t('flareEyebrow') + '</div><h1 class="flare-title">' + t('flareTitle') + '</h1>' +
    '<p class="flare-sub">' + t('flareSub') + '</p></div>' +
    '<div class="breath-stage"><div class="breath" id="breath"><span class="ring"></span><span class="ring"></span>' +
    '<div class="core"><span id="breathText">' + t('breathStart') + '</span></div></div></div>' +
    '<button class="btn block" data-act="breathToggle" id="breathBtn" style="background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.22)">' + I.wind + ' ' + t('breathStart') + '</button>' +
    '<div class="flare-actions">' +
    '<button class="fact" data-act="restToggle"><span class="f-ico">' + I.moon + '</span>' +
    '<span><span class="f-t">' + t('restTitle') + '</span><span class="f-s">' + t('restSub') + '</span></span><span class="f-r">' + I.arrow + '</span></button>' +
    '<div id="restPanel" style="display:none"><div class="flare-panel"><div class="timer" id="restTimer">10:00</div>' +
    '<div class="timer-row"><button class="flare-btn-ghost" data-act="restStart" id="restBtn">' + t('restStart') + '</button>' +
    '<button class="flare-btn-ghost" data-act="restReset">' + t('restReset') + '</button></div></div></div>' +
    '<button class="fact" data-act="oneThingToggle"><span class="f-ico">' + I.spark + '</span>' +
    '<span><span class="f-t">' + t('oneThingTitle') + '</span><span class="f-s">' + t('oneThingSub') + '</span></span><span class="f-r">' + I.arrow + '</span></button>' +
    '<div id="oneThingPanel" style="display:none"><div class="flare-panel">' +
    '<input class="field-input" id="oneThingInput" value="' + esc(oneThing) + '" placeholder="' + esc(t('oneThingPlaceholder')) + '" style="background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.2);color:#EAF5F2">' +
    '</div></div>' + callBtn +
    '<button class="fact" data-act="urgentToggle"><span class="f-ico">' + I.alert + '</span>' +
    '<span><span class="f-t">' + t('urgentTitle') + '</span><span class="f-s">' + t('urgentSub') + '</span></span><span class="f-r">' + I.arrow + '</span></button>' +
    '<div id="urgentPanel" style="display:none"><div class="flare-panel"><ul>' +
    '<li>' + t('urgent1') + '</li><li>' + t('urgent2') + '</li><li>' + t('urgent3') + '</li><li>' + t('urgent4') + '</li><li>' + t('urgent5') + '</li>' +
    '</ul><p style="margin-top:10px">' + t('crisisLine') + '</p></div></div>' +
    '<div class="flare-panel" style="padding:14px"><div style="font-weight:600;margin-bottom:8px">' + t('noteFlareTitle') + '</div>' +
    '<textarea class="flare-note" id="flareNote" rows="2" placeholder="' + esc(t('noteFlarePlaceholder')) + '">' + esc(currentFlareNote()) + '</textarea></div>' +
    '</div>' +
    '<p class="flare-foot">' + t('flareFoot') + '</p>' +
    '</div></div>';
}
function currentFlareNote() {
  var f = db.flares[db.flares.length - 1];
  return f && !f.end ? (f.note || '') : '';
}
function openFlare() {
  if (!flareOpen) {
    db.flares.push({ start: Date.now(), end: null, note: '' });
    save(); flareOpen = true;
  }
  $('#flareRoot').innerHTML = flareHTML();
  document.body.style.overflow = 'hidden';
  pushOverlay();
}
function closeFlare() {
  var f = db.flares[db.flares.length - 1];
  if (f && !f.end) { f.end = Date.now(); save(); }
  stopBreath(); stopRest();
  flareOpen = false;
  $('#flareRoot').innerHTML = '';
  document.body.style.overflow = '';
  toast(t('exitDone'));
  render();
}
function breathTick() {
  var ph = BREATH[breath.idx % BREATH.length];
  var txt = $('#breathText'), b = $('#breath');
  if (txt) txt.textContent = t(ph.k);
  if (b) b.classList.toggle('grow', ph.k !== 'exhale');
  breath.timer = setTimeout(function () { breath.idx++; breathTick(); }, ph.s * 1000);
}
function startBreath() {
  breath.on = true; breath.idx = 0;
  var btn = $('#breathBtn');
  if (btn) btn.innerHTML = t('breathStop');
  breathTick();
}
function stopBreath() {
  breath.on = false;
  clearTimeout(breath.timer); breath.timer = null;
  var txt = $('#breathText'), b = $('#breath'), btn = $('#breathBtn');
  if (txt) txt.textContent = t('breathStart');
  if (b) b.classList.remove('grow');
  if (btn) btn.innerHTML = I.wind + ' ' + t('breathStart');
}
function fmtTimer(s) { return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }
function renderRest() {
  var el = $('#restTimer'); if (el) el.textContent = fmtTimer(rest.left);
  var btn = $('#restBtn'); if (btn) btn.textContent = rest.on ? t('restPause') : (rest.left === 600 ? t('restStart') : t('restResume'));
}
function startRest() {
  if (rest.on) { stopRest(); return; }
  rest.on = true;
  rest.timer = setInterval(function () {
    rest.left--;
    if (rest.left <= 0) { rest.left = 0; stopRest(); }
    renderRest();
  }, 1000);
  renderRest();
}
function stopRest() {
  rest.on = false; clearInterval(rest.timer); rest.timer = null; renderRest();
}

/* ---------- data out ---------- */
function download(name, text, mime) {
  var blob = new Blob([text], { type: mime || 'application/json;charset=utf-8' });
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url; a.download = name; a.style.display = 'none';
  document.body.appendChild(a); a.click();
  setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 2000);
}
function exportJson() {
  var payload = { app: 'rifqa', version: 1, exportedAt: new Date().toISOString(), data: db };
  download('rifqa-backup-' + today() + '.json', JSON.stringify(payload, null, 2));
  toast(t('exported'));
}
function exportCsv() {
  var rows = [['date', 'pain', 'fatigue', 'sleep_quality_1to5', 'mood_1to5', 'brain_fog', 'note', 'body_areas']];
  Object.keys(db.days).sort().forEach(function (k) {
    var d = db.days[k] || {};
    var areas = Object.keys(db.body[k] || {}).map(function (id) { return id + ':' + (db.body[k][id].l || ''); }).join(' ');
    rows.push([k, d.pain == null ? '' : d.pain, d.fatigue == null ? '' : d.fatigue,
      d.sleep == null ? '' : d.sleep + 1, d.mood == null ? '' : d.mood + 1, d.fog == null ? '' : d.fog,
      '"' + String(d.note || '').replace(/"/g, '""') + '"', '"' + areas + '"']);
  });
  download('rifqa-log-' + today() + '.csv', '\ufeff' + rows.map(function (r) { return r.join(','); }).join('\n'), 'text/csv;charset=utf-8');
  toast(t('exported'));
}
function askDelete() {
  var html = '<div class="sheet-backdrop" data-act="sheetClose"></div><div class="sheet" role="dialog" aria-modal="true">' +
    '<div class="sheet-grab"></div><div class="sheet-head"><div><div class="sheet-title">' + t('deleteAll') + '</div>' +
    '<div class="sheet-sub">' + t('deleteNote') + '</div></div>' +
    '<button class="sheet-close" data-act="sheetClose" aria-label="' + esc(t('cancel')) + '">' + I.close + '</button></div>' +
    '<p style="font-size:.92rem;color:var(--ink-2);line-height:1.7">' + t('confirmDelete') + '</p>' +
    '<div style="display:flex;gap:10px;margin-top:18px"><button class="btn secondary" data-act="sheetClose" style="flex:1">' + t('cancel') + '</button>' +
    '<button class="btn" data-act="deleteConfirmed" style="flex:1.3;background:var(--coral)">' + t('confirmYes') + '</button></div></div>';
  $('#sheetRoot').innerHTML = html;
  document.body.style.overflow = 'hidden';
  pushOverlay();
}
function deleteEverything() {
  try { localStorage.removeItem(DB_KEY); } catch (e) { }
  db = JSON.parse(JSON.stringify(DEF));
  closeSheet();
  overlayPushed = 0;
  applySettings();
  setView('home');
  toast(t('deleted'));
}

/* ---------- apply settings ---------- */
function applySettings() {
  var s = db.settings;
  var lang = s.lang === 'en' ? 'en' : 'ar';
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';
  document.body.dir = lang === 'en' ? 'ltr' : 'rtl';
  document.documentElement.setAttribute('data-scale', String(s.scale));
  document.documentElement.setAttribute('data-theme', (s.theme === 'night' || s.contrast) ? 'night' : 'light');
  document.documentElement.setAttribute('data-motion', s.motion ? 'on' : 'off');
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', s.contrast ? '#061A19' : '#0E3B3A');
}

/* ---------- render ---------- */
function setView(v, replace) {
  if (VIEWS.indexOf(v) < 0) v = 'home';
  var same = (v === view);
  view = v;
  try {
    if (replace || same) history.replaceState({ v: v }, '', '#' + v);
    else { history.pushState({ v: v }, '', '#' + v); navDepth++; }
  } catch (e) { }
  render();
  window.scrollTo(0, 0);
}
function render() {
  var app = $('#app');
  if (!db.onboarded) { app.innerHTML = onboardingHTML(); return; }
  var html;
  if (view === 'checkin') html = checkinHTML();
  else if (view === 'map') html = mapHTML();
  else if (view === 'patterns') html = patternsHTML();
  else if (view === 'settings') html = settingsHTML();
  else if (view === 'more') html = moreHTML();
  else if (view === 'nutrition') html = offerHTML('nutrition');
  else if (view === 'support') html = offerHTML('support');
  else if (view === 'visit') html = visitHTML();
  else if (view === 'factors') html = factorsHTML();
  else if (view === 'helped') html = helpedHTML();
  else if (view === 'meds') html = medsHTML();
  else if (view === 'notes') html = notesHTML();
  else html = homeHTML();
  app.innerHTML = html + navHTML();
}

/* ---------- inner pages ---------- */
function pageTop(titleKey, lead) {
  return '<div class="topbar"><button class="icon-btn" data-act="back" aria-label="' + esc(t('cancel')) + '">' + I.arrow + '</button>' +
    '<div class="brand"><div><div class="brand-name">' + t(titleKey) + '</div>' +
    (lead ? '<div class="brand-sub">' + esc(lead) + '</div>' : '') + '</div></div>' +
    '<div class="topbar-actions"><button class="icon-btn" data-act="go" data-view="settings" aria-label="' + esc(t('settingsTitle')) + '">' + I.gear + '</button></div></div>';
}
function moreHTML() {
  return '<div class="screen">' + header() +
    '<div><h1 class="onb-title" style="font-size:1.5rem">' + t('more') + '</h1><p class="hint" style="margin-top:4px">' + t('moreSub') + '</p></div>' +
    '<div class="list-card">' +
    listRow('visit', I.stetho, 'bg-teal', 'shape-squircle', 'toolVisit', 'toolVisitS') +
    listRow('helped', I.heart, 'bg-mint', 'shape-pill', 'toolHelped', 'toolHelpedS') +
    listRow('factors', I.wave, 'bg-sky', 'shape-squircle', 'toolFactors', 'toolFactorsS') +
    listRow('meds', I.pill, 'bg-aqua', 'shape-pill', 'toolMeds', 'toolMedsS') +
    listRow('notes', I.note, 'bg-deep', 'shape-squircle', 'toolNotes', 'toolNotesS') +
    '</div>' +
    '<div class="list-card">' +
    listRow('nutrition', I.leaf, 'bg-mint', 'shape-squircle', 'posterNutrition', 'posterNutritionS') +
    listRow('support', I.heart, 'bg-aqua', 'shape-pill', 'posterSupport', 'posterSupportS') +
    '</div>' +
    '<div class="list-card">' +
    listRow('settings', I.gear, 'bg-slate', 'shape-squircle', 'toolSettings', 'toolSettingsS') +
    '</div>' +
    '<p class="disclaimer">' + t('aboutText') + '</p></div>';
}
function offerHTML(kind) {
  var nut = kind === 'nutrition';
  var title = nut ? t('posterNutrition') : t('posterSupport');
  var lead = nut ? t('nutritionLead') : t('supportLead');
  var bullets = nut ? [t('nutritionB1'), t('nutritionB2'), t('nutritionB3'), t('nutritionB4')] : [t('supportB1'), t('supportB2'), t('supportB3'), t('supportB4')];
  var nots = nut ? [t('nutritionN1'), t('nutritionN2'), t('nutritionN3')] : [t('supportN1'), t('supportN2'), t('supportN3')];
  var msg = nut ? t('waMsgNutrition') : t('waMsgSupport');
  return '<div class="screen">' + pageTop(title, t('railCare')) +
    '<div class="offer-hero">' +
    '<div class="offer-media"><img src="img/' + (nut ? 'poster-nutrition' : 'poster-support') + '.jpg" alt=""></div>' +
    '<span class="offer-veil"></span>' +
    '<div class="offer-inner"><span class="offer-badge">' + t('offBadge') + '</span>' +
    '<div class="offer-t">' + t(title) + '</div>' +
    '<p class="offer-lead">' + lead + '</p></div></div>' +
    '<a class="btn wa block" href="' + waLink(msg) + '" target="_blank" rel="noopener">' + I.wa + ' ' + t('subscribe') + '</a>' +
    '<div class="card"><div class="card-title">' + I.check + t('offerIncludes') + '</div><ul class="bullets">' +
    bullets.map(function (b) { return '<li>' + b + '</li>'; }).join('') + '</ul></div>' +
    '<div class="card"><div class="card-title">' + I.alert + t('offerNot') + '</div><ul class="bullets muted">' +
    nots.map(function (b) { return '<li>' + b + '</li>'; }).join('') + '</ul></div>' +
    '<a class="btn wa block" href="' + waLink(msg) + '" target="_blank" rel="noopener">' + I.wa + ' ' + t('subscribe') + '</a>' +
    '<p class="disclaimer" style="text-align:center">' + t('offerFine') + '</p>' +
    '<a class="rail-more" style="justify-content:center;display:flex" href="#more" data-act="go" data-view="more">' + t('more') + I.arrow + '</a></div>';
}
function visitRange(n) {
  var data = series(n), out = { pain: avg(data.map(function (x) { return x.pain; })), fat: avg(data.map(function (x) { return x.fatigue; })),
    sleep: avg(data.map(function (x) { return x.sleep == null ? null : x.sleep + 1; })), days: data.filter(function (x) { return x.logged; }).length,
    areas: [], flares: 0 };
  var tally = {};
  data.forEach(function (x) { var b = db.body[x.k] || {}; Object.keys(b).forEach(function (id) { tally[id] = (tally[id] || 0) + 1; }); });
  out.areas = Object.keys(tally).sort(function (a, b) { return tally[b] - tally[a]; }).slice(0, 3).map(function (id) { return { id: id, n: tally[id] }; });
  out.flares = db.flares.filter(function (f) { return key(new Date(f.start)) >= data[0].k; }).length;
  return out;
}
function visitSummaryText() {
  var s = visitRange(28);
  var lines = [t('visitTitle') + ' · ' + fmtDate(addDays(today(), -27), true) + ' → ' + fmtDate(today(), true)];
  lines.push(t('visitPain') + ': ' + (s.pain == null ? '—' : num(s.pain)) + ' / 10');
  lines.push(t('visitFatigue') + ': ' + (s.fat == null ? '—' : num(s.fat)) + ' / 10');
  lines.push(t('visitSleep') + ': ' + (s.sleep == null ? '—' : num(s.sleep)) + ' / 5');
  lines.push(t('visitDays') + ': ' + s.days);
  if (s.areas.length) lines.push(t('visitAreas') + ': ' + s.areas.map(function (a) { return t('region' + a.id.charAt(0).toUpperCase() + a.id.slice(1)) + ' (' + a.n + ')'; }).join('، '));
  if (s.flares) lines.push(t('visitFlares') + ': ' + s.flares);
  if (db.questions.length) { lines.push(t('visitQuestions') + ':'); db.questions.forEach(function (q) { lines.push('- ' + q); }); }
  return lines.join('\n');
}
function visitHTML() {
  var s = visitRange(28);
  var qs = db.questions.length
    ? db.questions.map(function (q, i) { return '<div class="qrow"><span>' + esc(q) + '</span><button class="qdel" data-act="delQ" data-i="' + i + '" aria-label="' + esc(t('del')) + '">' + I.close + '</button></div>'; }).join('')
    : '<p class="hint">' + t('visitAddQ') + '</p>';
  return '<div class="screen">' + pageTop('visitTitle', t('visitPeriod')) +
    '<p class="hint">' + t('visitLead') + '</p>' +
    '<div class="metrics">' +
    metricCard('visitPain', s.pain, t('of10'), 'pain') +
    metricCard('visitFatigue', s.fat, t('of10'), 'fatigue') +
    metricCard('visitSleep', s.sleep, t('of5'), 'sleep') +
    metricCard('visitDays', s.days, t('dayUnit'), 'days') + '</div>' +
    '<div class="card"><div class="card-title">' + I.body + t('visitAreas') + '</div>' +
    (s.areas.length ? '<div class="chips two">' + s.areas.map(function (a) {
      return '<span class="pill" style="justify-content:center">' + esc(t('region' + a.id.charAt(0).toUpperCase() + a.id.slice(1))) + ' · ' + a.n + '</span>';
    }).join('') + '</div>' : '<p class="hint">' + t('noData') + '</p>') +
    (s.flares ? '<div class="autosave" style="margin-top:10px">' + I.flame + '<span>' + t('visitFlares') + ': ' + s.flares + '</span></div>' : '') + '</div>' +
    '<div class="card"><div class="card-title">' + I.note + t('visitQuestions') + '</div>' + qs +
    '<div style="display:flex;gap:8px;margin-top:12px"><input class="field-input" id="qInput" placeholder="' + esc(t('visitQPh')) + '">' +
    '<button class="btn small" data-act="addQ">' + t('add') + '</button></div></div>' +
    '<button class="btn secondary block" data-act="copyVisit">' + I.note + ' ' + t('visitCopy') + '</button>' +
    '<p class="disclaimer">' + t('visitFine') + '</p></div>';
}
function factorsHTML() {
  var k = today();
  if (!db.factors[k]) db.factors[k] = {};
  var f = db.factors[k];
  var past = Object.keys(db.factors).filter(function (x) { return x < k && Object.keys(db.factors[x]).length; }).sort().reverse().slice(0, 5);
  return '<div class="screen">' + pageTop('factorsTitle', fmtDate(k)) +
    '<p class="hint">' + t('factorsLead') + '</p>' +
    '<div class="card">' +
    fieldBlock('stress', f.stress != null ? f.stress + '<span>/10</span>' : '', scaleHTML('stress', f.stress, { label: t('stress') })) +
    fieldBlock('activity', f.activity != null ? f.activity + '<span>/10</span>' : '', scaleHTML('activity', f.activity, { label: t('activity') })) +
    fieldBlock('weather', '', chipsHTML('weather', t('weatherO'), f.weather)) +
    '</div>' +
    '<div class="card"><div class="card-title">' + I.leaf + t('food') + '</div>' +
    '<textarea class="note-input" id="foodInput" rows="2" placeholder="' + esc(t('notePlaceholder')) + '">' + esc(f.food || '') + '</textarea>' +
    '<div class="card-title" style="margin:16px 0 8px">' + I.spark + t('other') + '</div>' +
    '<textarea class="note-input" id="otherInput" rows="2" placeholder="' + esc(t('notePlaceholder')) + '">' + esc(f.other || '') + '</textarea></div>' +
    (past.length ? '<div class="card"><div class="card-title">' + t('helpedPast') + '</div>' + past.map(function (d) {
      var x = db.factors[d];
      return '<div class="today-row"><span class="t-l">' + fmtDate(d, true) + '</span><span class="t-v">' +
        (x.stress != null ? t('stress') + ' ' + x.stress + ' · ' : '') + (x.activity != null ? t('activity') + ' ' + x.activity : '') + '</span></div>';
    }).join('') + '</div>' : '') +
    '<p class="disclaimer">' + t('disclaimerPatterns') + '</p></div>';
}
function helpedHTML() {
  var k = today(), list = db.helped[k] || [];
  var past = Object.keys(db.helped).filter(function (x) { return x < k && db.helped[x].length; }).sort().reverse().slice(0, 7);
  return '<div class="screen">' + pageTop('helpedTitle', fmtDate(k)) +
    '<p class="hint">' + t('helpedLead') + '</p>' +
    '<div class="card"><div class="card-title">' + I.heart + t('helpedTitle') + '</div>' +
    (list.length ? list.map(function (h, i) {
      return '<div class="qrow"><span>' + esc(h.text) + '</span><button class="qdel" data-act="delHelped" data-i="' + i + '" aria-label="' + esc(t('del')) + '">' + I.close + '</button></div>';
    }).join('') : '<p class="hint">' + t('helpedEmpty') + '</p>') +
    '<div style="display:flex;gap:8px;margin-top:12px"><input class="field-input" id="helpedInput" placeholder="' + esc(t('helpedPh')) + '">' +
    '<button class="btn small" data-act="addHelped">' + t('helpedAdd') + '</button></div></div>' +
    (past.length ? '<div class="card"><div class="card-title">' + t('helpedPast') + '</div>' + past.map(function (d) {
      return '<div class="today-row" style="align-items:flex-start"><span class="t-l">' + fmtDate(d, true) + '</span><span class="t-v" style="font-weight:500;text-align:end">' +
        db.helped[d].map(function (h) { return esc(h.text); }).join(' · ') + '</span></div>';
    }).join('') + '</div>' : '') + '</div>';
}
function icsFor(v) {
  function pad(n) { return String(n).padStart(2, '0'); }
  var date = (v.date || today()).replace(/-/g, '');
  var time = (v.time || '09:00').replace(':', '');
  var start = date + 'T' + time + '00';
  var endH = (parseInt(time.slice(0, 2), 10) + 1) % 24;
  var end = date + 'T' + pad(endH) + time.slice(2) + '00';
  var stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//rifqa//AR', 'BEGIN:VEVENT', 'UID:' + Date.now() + '@rifqa',
    'DTSTAMP:' + stamp, 'DTSTART:' + start, 'DTEND:' + end, 'SUMMARY:' + (v.title || ''), 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
}
function medsHTML() {
  return '<div class="screen">' + pageTop('medsTitle', t('medsLead')) +
    '<div class="card"><div class="card-title">' + I.pill + t('medsTitle') + '</div>' +
    (db.meds.length ? db.meds.map(function (m, i) {
      return '<div class="qrow"><span><b>' + esc(m.name) + '</b>' + (m.dose ? ' · ' + esc(m.dose) : '') + (m.times ? '<br><span class="hint">' + esc(m.times) + '</span>' : '') + '</span>' +
        '<button class="qdel" data-act="delMed" data-i="' + i + '" aria-label="' + esc(t('del')) + '">' + I.close + '</button></div>';
    }).join('') : '<p class="hint">' + t('noMeds') + '</p>') +
    '<div style="display:flex;flex-direction:column;gap:8px;margin-top:12px">' +
    '<input class="field-input" id="medName" placeholder="' + esc(t('medName')) + '">' +
    '<input class="field-input" id="medDose" placeholder="' + esc(t('medDose')) + '">' +
    '<input class="field-input" id="medTimes" placeholder="' + esc(t('medTimes')) + '">' +
    '<button class="btn small" data-act="addMed">' + t('add') + '</button></div></div>' +
    '<div class="card"><div class="card-title">' + I.cal + t('visitsTitle') + '</div>' +
    (db.visits.length ? db.visits.map(function (v, i) {
      return '<div class="qrow"><span><b>' + esc(v.title) + '</b><br><span class="hint">' + esc(v.date || '') + ' · ' + esc(v.time || '') + '</span></span>' +
        '<span style="display:flex;gap:6px"><button class="btn small secondary" data-act="ics" data-i="' + i + '">' + I.cal + '</button>' +
        '<button class="qdel" data-act="delVisit" data-i="' + i + '" aria-label="' + esc(t('del')) + '">' + I.close + '</button></span></div>';
    }).join('') : '<p class="hint">' + t('noVisits') + '</p>') +
    '<div style="display:flex;flex-direction:column;gap:8px;margin-top:12px">' +
    '<input class="field-input" id="visTitle" placeholder="' + esc(t('visitName')) + '">' +
    '<div style="display:flex;gap:8px"><input class="field-input" id="visDate" type="date"><input class="field-input" id="visTime" type="time"></div>' +
    '<button class="btn small" data-act="addVisit">' + t('add') + '</button></div></div>' +
    '<p class="disclaimer">' + t('medsLead') + '</p></div>';
}
function notesHTML() {
  var q = (db.settings._noteQuery || '').trim().toLowerCase();
  var keys = Object.keys(db.days).filter(function (k) { return (db.days[k].note || '').trim(); }).sort().reverse();
  if (q) keys = keys.filter(function (k) { return (db.days[k].note || '').toLowerCase().indexOf(q) >= 0; });
  return '<div class="screen">' + pageTop('notesTitle', t('toolNotesS')) +
    '<div style="display:flex;gap:8px"><input class="field-input" id="noteSearch" value="' + esc(db.settings._noteQuery || '') + '" placeholder="' + esc(t('searchPh')) + '">' + '</div>' +
    '<div class="card">' + (keys.length ? keys.slice(0, 60).map(function (k) {
      return '<div class="today-row" style="align-items:flex-start"><span class="t-l" style="min-width:70px">' + fmtDate(k, true) + '</span>' +
        '<span style="text-align:end;flex:1">' + esc(db.days[k].note) + '</span></div>';
    }).join('') : '<p class="hint">' + (q ? t('noResults') : t('noNotes')) + '</p>') + '</div></div>';
}

/* ---------- install ---------- */
var deferredPrompt = null;
function platformSteps() {
  var ua = navigator.userAgent || '';
  var en = L() === 'en';
  var iOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (iOS) return {
    title: en ? 'Safari or Chrome on iPhone' : 'سفاري أو كروم على الآيفون',
    steps: en ? ['Tap the share button in the browser bar (a square with an arrow pointing up).',
      'Scroll down the list and choose "Add to Home Screen".',
      'Tap "Add" at the top of the screen.']
      : ['دوسي على زر المشاركة في شريط المتصفح (مربع بسهم لفوق).',
        'انزلي في القائمة واختاري «إضافة إلى الشاشة الرئيسية».',
        'دوسي «إضافة» في أعلى الشاشة.']
  };
  if (/Android/i.test(ua)) return {
    title: en ? 'Chrome on Android' : 'كروم على الأندرويد',
    steps: en ? ['Tap the three dots at the top of the browser.',
      'Choose "Install app" or "Add to Home screen".',
      'Confirm "Install".']
      : ['دوسي على النقط التلاتة في أعلى المتصفح.',
        'اختاري «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».',
        'أكدي «تثبيت».']
  };
  return {
    title: en ? 'Your browser' : 'متصفحك',
    steps: en ? ['Look for the install icon in the address bar, or open the browser menu.',
      'Choose "Install app" or "Add to Home screen".']
      : ['دوري على أيقونة التثبيت في شريط العنوان، أو افتحي قائمة المتصفح.',
        'اختاري «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».']
  };
}
function installStrip() {
  if (isStandalone() || db.settings.installDismissed || !installFirstRun) return '';
  return '<div class="install-strip">' +
    '<span class="is-ico">' + I.install + '</span>' +
    '<span class="is-txt">' + t('installTitle') + '</span>' +
    '<button class="btn small is-btn" data-act="installNow">' + t('installBtn') + '</button>' +
    '<button class="is-x" data-act="dismissInstall" aria-label="' + esc(t('dismiss')) + '">' + I.close + '</button>' +
    '</div>';
}
function openInstallHelp() {
  var p = platformSteps();
  $('#sheetRoot').innerHTML = '<div class="sheet-backdrop" data-act="sheetClose"></div>' +
    '<div class="sheet" role="dialog" aria-modal="true" aria-label="' + esc(t('installHelpTitle')) + '">' +
    '<div class="sheet-grab"></div><div class="sheet-head"><div><div class="sheet-title">' + esc(t('installHelpTitle')) + '</div>' +
    '<div class="sheet-sub">' + esc(p.title) + '</div></div>' +
    '<button class="sheet-close" data-act="sheetClose" aria-label="' + esc(t('dismiss')) + '">' + I.close + '</button></div>' +
    '<ol class="steps">' + p.steps.map(function (s, i) {
      return '<li><b>' + (i + 1) + '</b><span>' + esc(s) + '</span></li>';
    }).join('') + '</ol>' +
    '<button class="btn block" data-act="sheetClose" style="margin-top:20px">' + t('installHelpDone') + '</button></div>';
  document.body.style.overflow = 'hidden';
  pushOverlay();
}
function doInstall() {
  if (deferredPrompt) {
    var p = deferredPrompt;
    deferredPrompt = null;
    try { p.prompt(); } catch (e) { openInstallHelp(); return; }
    if (p.userChoice && p.userChoice.then) {
      /* accepted or declined: either way she has seen it, so it never nags again */
      p.userChoice.then(function () {
        db.settings.installDismissed = true; save(); render();
      }).catch(function () { });
    }
    return;
  }
  openInstallHelp();
}
function pushOverlay() {
  try { history.pushState({ overlay: 1, v: view }, '', '#' + view); overlayPushed++; } catch (e) { }
}
function closeOverlay() {
  if (overlayPushed > 0) { history.back(); return; }
  closeSheet();
  if (flareOpen) closeFlare();
}
function isSheetOpen() { var r = $('#sheetRoot'); return !!(r && r.innerHTML.trim()); }

/* ---------- events ---------- */
document.addEventListener('click', function (e) {
  var regionEl = e.target.closest ? e.target.closest('[data-region]') : null;
  var el = e.target.closest ? e.target.closest('[data-act]') : null;
  if (regionEl && !el) {
    if (db.onboarded) regionEditor(regionEl.getAttribute('data-region'));
    return;
  }
  if (!el) return;
  var act = el.getAttribute('data-act');
  var field, val, k;

  switch (act) {
    case 'go': e.preventDefault(); setView(el.getAttribute('data-view')); break;
    case 'start': db.onboarded = true; save(); setView('home'); break;
    case 'setLang':
      db.settings.lang = el.getAttribute('data-lang'); save(); applySettings(); render();
      if (flareOpen) $('#flareRoot').innerHTML = flareHTML();
      break;
    case 'setScale': db.settings.scale = parseInt(el.getAttribute('data-scale'), 10); save(); applySettings(); render(); break;
    case 'toggleContrast': db.settings.contrast = !db.settings.contrast; save(); applySettings(); render(); break;
    case 'setTheme': db.settings.theme = el.getAttribute('data-theme'); db.settings.contrast = false; save(); applySettings(); render(); break;
    case 'toggleMotion': db.settings.motion = !db.settings.motion; save(); applySettings(); render(); break;
    case 'saveContact':
      var n = ($('#cName') || {}).value || '', p = ($('#cPhone') || {}).value || '';
      db.settings.contact = { name: n.trim(), phone: p.trim() }; if (save()) toast(t('savedContact'));
      break;
    case 'exportJson': exportJson(); break;
    case 'exportCsv': exportCsv(); break;
    case 'deleteAll': askDelete(); break;
    case 'deleteConfirmed': deleteEverything(); break;
    case 'dismissInstall': db.settings.installDismissed = true; save(); render(); break;
    case 'installNow': doInstall(); break;
    case 'set':
      field = el.getAttribute('data-field'); val = parseInt(el.getAttribute('data-val'), 10);
      k = today();
      if (field === 'stress' || field === 'activity' || field === 'weather') {
        if (!db.factors[k]) db.factors[k] = {};
        db.factors[k][field] = val;
        if (save()) toast(t('factorsSaved')); render();
        break;
      }
      day(k)[field] = val;
      day(k).updatedAt = Date.now();
      if (save()) toast(t('saved'));
      render();
      break;
    case 'side': mapSide = el.getAttribute('data-side'); render(); break;
    case 'range': range = parseInt(el.getAttribute('data-range'), 10); render(); break;
    case 'regionSev':
      var rid = el.getAttribute('data-region'), lv = parseInt(el.getAttribute('data-val'), 10);
      if (!db.body[today()]) db.body[today()] = {};
      var cur = db.body[today()][rid] || { t: [] };
      cur.l = lv; cur.at = Date.now();
      db.body[today()][rid] = cur; save();
      regionEditor(rid); render();
      break;
    case 'regionType':
      var rid2 = el.getAttribute('data-region'), ty = el.getAttribute('data-type');
      if (!db.body[today()]) db.body[today()] = {};
      var cur2 = db.body[today()][rid2] || { l: null, t: [] };
      cur2.t = cur2.t || [];
      var ix = cur2.t.indexOf(ty);
      if (ix >= 0) cur2.t.splice(ix, 1); else cur2.t.push(ty);
      db.body[today()][rid2] = cur2; save();
      regionEditor(rid2);
      break;
    case 'regionClear':
      var rid3 = el.getAttribute('data-region');
      if (db.body[today()]) delete db.body[today()][rid3];
      save(); closeSheet(); render();
      break;
    case 'sheetClose': closeOverlay(); break;
    case 'flareOpen': openFlare(); break;
    case 'flareClose': closeOverlay(); break;
    case 'breathToggle': if (breath.on) stopBreath(); else startBreath(); break;
    case 'restToggle':
      var rp = $('#restPanel'); if (rp) rp.style.display = rp.style.display === 'none' ? 'block' : 'none';
      break;
    case 'restStart': startRest(); break;
    case 'restReset': stopRest(); rest.left = 600; renderRest(); break;
    case 'oneThingToggle':
      var op = $('#oneThingPanel'); if (op) op.style.display = op.style.display === 'none' ? 'block' : 'none';
      break;
    case 'urgentToggle':
      var up = $('#urgentPanel'); if (up) up.style.display = up.style.display === 'none' ? 'block' : 'none';
      break;
    case 'contactSettings': closeFlare(); overlayPushed = 0; setView('settings'); break;
  }
});
document.addEventListener('input', function (e) {
  var id = e.target && e.target.id;
  if (id === 'noteInput') { day(today()).note = e.target.value; save(); }
  else if (id === 'oneThingInput') { day(today()).oneThing = e.target.value; save(); }
  else if (id === 'flareNote') {
    var f = db.flares[db.flares.length - 1];
    if (f && !f.end) { f.note = e.target.value; save(); }
  }
});
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') { closeOverlay(); }
});

/* ---------- v2 handlers ---------- */
document.addEventListener('click', function (e) {
  var el = e.target.closest ? e.target.closest('[data-act]') : null;
  if (!el) return;
  var act = el.getAttribute('data-act');
  var k = today();
  if (act === 'back') {
    if (navDepth > 0) { history.back(); return; }
    setView(view === 'more' ? 'home' : 'more', true);
    return;
  }
  if (act === 'addQ') {
    var qi = $('#qInput'); if (qi && qi.value.trim()) { db.questions.push(qi.value.trim()); save(); render(); }
    return;
  }
  if (act === 'delQ') { db.questions.splice(parseInt(el.getAttribute('data-i'), 10), 1); save(); render(); return; }
  if (act === 'copyVisit') {
    var txt = visitSummaryText();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () { toast(t('visitCopied')); }, function () { toast(t('visitCopy')); });
    } else { toast(t('visitCopy')); }
    return;
  }
  if (act === 'addHelped') {
    var hi = $('#helpedInput');
    if (hi && hi.value.trim()) { if (!db.helped[k]) db.helped[k] = []; db.helped[k].push({ text: hi.value.trim(), at: Date.now() }); save(); render(); }
    return;
  }
  if (act === 'delHelped') { if (db.helped[k]) db.helped[k].splice(parseInt(el.getAttribute('data-i'), 10), 1); save(); render(); return; }
  if (act === 'addMed') {
    var mn = $('#medName'), md = $('#medDose'), mt = $('#medTimes');
    if (mn && mn.value.trim()) {
      db.meds.push({ name: mn.value.trim(), dose: md ? md.value.trim() : '', times: mt ? mt.value.trim() : '' });
      save(); render();
    }
    return;
  }
  if (act === 'delMed') { db.meds.splice(parseInt(el.getAttribute('data-i'), 10), 1); save(); render(); return; }
  if (act === 'addVisit') {
    var vt = $('#visTitle'), vd = $('#visDate'), vtm = $('#visTime');
    if (vt && vt.value.trim() && vd && vd.value) {
      db.visits.push({ title: vt.value.trim(), date: vd.value, time: (vtm && vtm.value) || '09:00' });
      db.visits.sort(function (a, b) { return (a.date + a.time) < (b.date + b.time) ? -1 : 1; });
      save(); render();
    }
    return;
  }
  if (act === 'delVisit') { db.visits.splice(parseInt(el.getAttribute('data-i'), 10), 1); save(); render(); return; }
  if (act === 'ics') {
    var v = db.visits[parseInt(el.getAttribute('data-i'), 10)];
    if (v) download('visit-' + (v.date || today()) + '.ics', icsFor(v), 'text/calendar;charset=utf-8');
    return;
  }
});
document.addEventListener('input', function (e) {
  var id = e.target && e.target.id;
  if (id === 'foodInput' || id === 'otherInput') {
    var k = today(); if (!db.factors[k]) db.factors[k] = {};
    db.factors[k][id === 'foodInput' ? 'food' : 'other'] = e.target.value; save();
  } else if (id === 'noteSearch') {
    db.settings._noteQuery = e.target.value; save();
    render();
    var el = $('#noteSearch');
    if (el) { el.focus(); var n = el.value.length; try { el.setSelectionRange(n, n); } catch (err) { } }
  }
});

/* ---------- boot ---------- */
applySettings();
/* the install strip belongs to the very first open; after that it lives in settings only */
var installFirstRun = !db.settings.installSeen;
try { db.settings.installSeen = true; localStorage.setItem(DB_KEY, JSON.stringify(db)); } catch (e) { }
function hashView() {
  var v = (location.hash || '').replace('#', '');
  return VIEWS.indexOf(v) >= 0 ? v : 'home';
}
var initial = hashView();
try {
  if (initial !== 'home') {
    /* deep link or refresh: keep a root entry underneath so Back never drops her out of the app */
    history.replaceState({ v: 'home' }, '', '#home');
    history.pushState({ v: initial }, '', '#' + initial);
    navDepth = 1;
  } else {
    history.replaceState({ v: 'home' }, '', '#home');
  }
} catch (e) { }
view = initial;
render();
if ('serviceWorker' in navigator) {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('sw.js').catch(function () { });
  });
}
window.addEventListener('beforeinstallprompt', function (e) {
  e.preventDefault();
  deferredPrompt = e;
  if (view === 'home' && !db.settings.installDismissed && !isStandalone()) render();
});
window.addEventListener('appinstalled', function () {
  deferredPrompt = null;
  db.settings.installDismissed = true; save();
  render();
  toast(t('installDone'));
});
window.addEventListener('popstate', function () {
  if (flareOpen) { overlayPushed = Math.max(0, overlayPushed - 1); closeFlare(); return; }
  if (isSheetOpen()) { overlayPushed = Math.max(0, overlayPushed - 1); closeSheet(); return; }
  if (navDepth > 0) navDepth--;
  var v = hashView();
  if (v !== view) { view = v; render(); window.scrollTo(0, 0); }
});
})();
