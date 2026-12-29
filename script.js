/* ========================================
   BILINGUAL PORTFOLIO — ENGLISH / ARABIC
   ======================================== */
const translations = {
  en: {
    metaTitle: 'Ahmad Yamen Radwan | Mechatronics & Robotics',
    metaDescription: 'Ahmad Yamen Radwan — Mechatronics Engineer focused on robotics, automation, embedded systems, and WordPress web development.',
    skip: 'Skip to content', navAbout: 'About', navProjects: 'Projects', navWeb: 'Web Development', navSkills: 'Skills', navContact: 'Contact',
    downloadCV: 'Download CV', emailSocial: 'Email ↗', accuracyPill: '92% accuracy', skillMicrocontrollers: 'Microcontrollers', skillSensors: 'Sensors &amp; Actuators', skillComputerVision: 'Computer Vision', skillHardwareTroubleshooting: 'Hardware troubleshooting', skillPLC: 'PLC Ladder Logic', skillFuzzyLogic: 'Fuzzy Logic', skillPID: 'PID Control', logoAlt: 'AY logo', menu: 'Menu', close: 'Close', openToWork: '<span class="status-dot"></span> Open to entry-level opportunities', hello: "Hello, I'm", heroRole: 'Mechatronics Engineer',
    heroTags: 'Robotics <span>·</span> Automation <span>·</span> Embedded Systems <span>·</span> Web Development',
    heroDescription: 'I build practical solutions at the intersection of hardware, software, and intelligent systems, from robotics projects to WordPress websites.',
    exploreProjects: 'Explore my projects <span aria-hidden="true">↗</span>', profileStatus: '<span class="status-dot"></span> Mechatronics Engineer', currentFocus: 'CURRENT FOCUS', focusHeading: 'Turning ideas into working systems.',
    focusOne: '<span class="focus-icon">01</span><span>Robotics &amp; computer vision</span>', focusTwo: '<span class="focus-icon">02</span><span>Controls &amp; industrial automation</span>', focusThree: '<span class="focus-icon">03</span><span>Websites built with WordPress</span>',
    heroFooter: '<span>Latakia, Syria</span><span>Mechatronics · Web</span>', proofOne: 'Face recognition accuracy<br>in thesis project', proofTwo: 'Robotics projects<br>completed during studies', proofThree: 'Computers repaired<br>in hardware support role', proofFour: 'WordPress sites<br>delivered',
    aboutEyebrow: 'A LITTLE ABOUT ME', aboutHeading: 'Curious by nature.<br><span class="gradient-text">Practical by design.</span>', aboutLead: "I'm a Mechatronics Engineer, with hands-on experience in robotics, control systems, embedded development, and automation.",
    aboutDetail: 'My academic work brought together ESP32-CAM, computer vision, GPS, RFID, and control logic. Alongside engineering, I have experience with WordPress website development and enjoy making digital experiences clear and useful.',
    educationDegree: 'Bachelor in Electrical and Mechanical Engineering', educationMajor: 'Major in Mechatronics Engineering · Latakia University', educationDate: 'October 2021 - June 2026', wordpressDegree: 'WordPress Website Development', wordpressMajor: 'Dollani Bootcamp · WordPress, Elementor, WooCommerce, ACF and CSS', wordpressDate: 'September 2026 - December 2026',
    engineeringEyebrow: 'ENGINEERING WORK', projectsHeading: 'Projects that <span class="gradient-text">move ideas forward.</span>', projectsCount: '02 featured projects',
    attendanceLabel: 'ROBOTICS / COMPUTER VISION', attendanceMeta: '01 / THESIS PROJECT', attendanceTitle: 'Attendance Tracking Robot', attendanceDescription: 'An autonomous 4-wheeled robot that follows a line route between offices, stops at each one to scan faces with an ESP32-CAM + OpenFace pipeline, and logs attendance with timestamps.', attendanceDetails: 'Built on an Arduino Uno with an L298D motor shield, TCRT5000 line sensors and an HC-SR04 obstacle sensor. Faces are detected with SSD and converted to 128-D embeddings via OpenFace, then matched by cosine similarity against a JSON employee database. Navigation uses fuzzy logic and magnetic stop markers, and a Tkinter GUI lets admins manage profiles and review the attendance log. Tested to 92% recognition accuracy under normal office lighting.',
    deliveryLabel: 'AUTONOMY / NAVIGATION', deliveryMeta: '02 / ROBOTICS', deliveryTitle: 'StoreBot. Store Delivery Robot', deliveryDescription: 'A mall delivery robot that carries products from the store to the customer, coordinated by a web page and database, with GPS navigation, obstacle avoidance, and RFID access control.', deliveryDetails: 'An ESP32 handles connectivity and forwards client requests to an Arduino Mega, which drives the motors and reads ultrasonic, tilt, flame, and Ublox NEO GPS sensors. A web page and database assign an available robot or ask the client to wait 30 minutes, while an RFID + servo mechanism releases the purchase only for authorized cards. The project vision proposes upgrading to a Raspberry Pi with ROS, computer vision, and solar charging.',
    projectOverview1: 'Project overview <span class="project-details-icon" aria-hidden="true">＋</span>', projectOverview2: 'Project overview <span class="project-details-icon" aria-hidden="true">＋</span>',
    projectOverview: 'Project overview <span class="project-details-icon" aria-hidden="true">＋</span>',
    openRepoAria: 'Open the {title} repository on GitHub',
    webEyebrow: 'MY WEB DEVELOPMENT WORK', webHeading: 'Web <span class="gradient-text">Projects</span>', webDescription: 'Websites and digital experiences built with modern web technologies.', webOverlay: 'WordPress Project', webCategory: 'WEBSITE DEVELOPMENT',
    webRamitaTitle: 'Ramita Tour', webRamitaDescription: 'A tourism website developed with WordPress, featuring reusable content layouts and dynamic Courses and Testimonials sections.', webRamitaAlt: 'Ramita Tour website preview', webRamitaAria: 'Open the Ramita Tour repository on GitHub',
    webApolloTitle: 'Apollo Photography Academy', webApolloDescription: 'A platform for teaching photography fundamentals, essentials and how to become a master at photography. It supports requesting customized presets for your designs.', webApolloAlt: 'Apollo Photography Academy website preview', webApolloAria: 'Open the Apollo Photography Academy repository on GitHub',
    demoLink: 'View Demo <span aria-hidden="true">↗</span>', githubLink: 'GitHub <span aria-hidden="true">↗</span>', switchToArabic: 'Switch to Arabic', switchToEnglish: 'Switch to English',
    skillsEyebrow: 'TOOLKIT', skillsHeading: 'Skills I bring <span class="gradient-text">to the table.</span>', skillOne: 'Programming &amp; embedded', skillTwo: 'Robotics &amp; automation', skillThree: 'AI &amp; computer vision', skillFour: 'Web &amp; technical tools',
    contactEyebrow: 'HAVE A ROLE OR PROJECT IN MIND?', contactHeading: `Let's build something<br><span class="gradient-text">that works.</span>`, contactDescription: "I'm interested in entry-level opportunities in robotics, controls, and automation, as well as relevant web development projects.", emailMe: 'Email me <span aria-hidden="true">↗</span>', footerTagline: 'Designed to connect engineering with the digital world.', backToTop: 'Back to top ↑',
    signalCaption: 'HOW I BUILD', signalOne: 'Sensors &amp; microcontrollers', signalTwo: 'Vision &amp; control logic', signalThree: 'Interfaces &amp; web', signalPathAria: 'From sensors to interfaces',
    archCaption: 'System architecture',
    journeyEyebrow: 'BACKGROUND', journeyHeading: 'Education &amp; training <span class="gradient-text">at a glance.</span>', journeyOneDate: 'October 2021 - June 2026', journeyOneTitle: 'Bachelor in Electrical and Mechanical Engineering', journeyOneDetail: 'Major in Mechatronics Engineering · Latakia University', journeyTwoDate: 'During studies', journeyTwoTitle: 'Robotics projects', journeyTwoDetail: 'Attendance Tracking Robot (thesis) and StoreBot delivery robot', journeyThreeDate: 'September 2026 - December 2026', journeyThreeTitle: 'WordPress Website Development', journeyThreeDetail: 'Dollani Bootcamp · WordPress, Elementor, WooCommerce, ACF and CSS',
    copyEmail: 'Copy email', copied: 'Email copied ✓',
    mainNavigation: 'Main navigation', brandHome: 'Ahmad Yamen Radwan home', professionalFocus: 'Professional focus', profileAlt: 'Ahmad Yamen Radwan', attendanceAlt: 'Attendance tracking robot project', deliveryAlt: 'StoreBot delivery robot project'
  },
  ar: {
    metaTitle: 'أحمد يامن رضوان | ميكاترونيك وروبوتات',
    metaDescription: 'أحمد يامن رضوان — مهندس ميكاترونيك مهتم بالروبوتات والأتمتة والأنظمة المضمنة وتطوير مواقع ووردبريس.',
    skip: 'انتقل إلى المحتوى', navAbout: 'نبذة عني', navProjects: 'المشاريع', navWeb: 'تطوير الويب', navSkills: 'المهارات', navContact: 'تواصل معي',
    downloadCV: 'تحميل السيرة الذاتية', emailSocial: 'البريد الإلكتروني ↗', accuracyPill: 'دقة 92%', skillMicrocontrollers: 'المتحكمات الدقيقة', skillSensors: 'الحساسات والمشغّلات', skillComputerVision: 'الرؤية الحاسوبية', skillHardwareTroubleshooting: 'تشخيص أعطال الأجهزة', skillPLC: 'برمجة المتحكمات المنطقية <bdi lang="en">PLC</bdi>', skillFuzzyLogic: 'المنطق الضبابي', skillPID: 'التحكم <bdi lang="en">PID</bdi>', logoAlt: 'شعار AY', menu: 'القائمة', close: 'إغلاق', openToWork: '<span class="status-dot"></span> متاح للفرص الوظيفية للمبتدئين', hello: 'مرحباً، أنا', heroRole: 'خريج هندسة الميكاترونيك',
    heroTags: 'الروبوتات <span>·</span> الأتمتة <span>·</span> الأنظمة المضمنة <span>·</span> تطوير الويب',
    heroDescription: 'أطوّر حلولاً عملية تجمع بين الأجهزة والبرمجيات والأنظمة الذكية، بدءاً من مشاريع الروبوتات وصولاً إلى مواقع ووردبريس.',
    exploreProjects: 'استكشف مشاريعي <span aria-hidden="true">↗</span>', profileStatus: '<span class="status-dot"></span> مهندس ميكاترونيك', currentFocus: 'مجالات التركيز الحالية', focusHeading: 'أحوّل الأفكار إلى أنظمة عملية.',
    focusOne: '<span class="focus-icon">01</span><span>الروبوتات والرؤية الحاسوبية</span>', focusTwo: '<span class="focus-icon">02</span><span>أنظمة التحكم والأتمتة الصناعية</span>', focusThree: '<span class="focus-icon">03</span><span>مواقع مبنية باستخدام ووردبريس</span>',
    heroFooter: '<span>اللاذقية، سوريا</span><span>الميكاترونيك · الويب</span>', proofOne: 'دقة التعرّف على الوجوه<br>في مشروع التخرج', proofTwo: 'مشاريع روبوتات<br>أُنجزت خلال الدراسة', proofThree: 'حاسوب تم إصلاحه<br>ضمن الدعم الفني', proofFour: 'موقعا ووردبريس<br>تم تسليمهما',
    aboutEyebrow: 'نبذة مختصرة عني', aboutHeading: 'فضولي بطبيعتي.<br><span class="gradient-text">عملي في تصميم الحلول.</span>', aboutLead: 'أنا خريج هندسة الميكاترونيك من جامعة اللاذقية، وأهتم بالروبوتات وأنظمة التحكم وتطوير الأنظمة المضمنة والأتمتة.',
    aboutDetail: 'جمعت مشاريعي الأكاديمية بين <bdi lang="en">ESP32-CAM</bdi> والرؤية الحاسوبية ونظام تحديد المواقع <bdi lang="en">GPS</bdi> وتقنية <bdi lang="en">RFID</bdi> ومنطق التحكم. وإلى جانب الهندسة، لدي خبرة في تطوير مواقع ووردبريس وأستمتع بتصميم تجارب رقمية واضحة ومفيدة.',
    educationDegree: 'بكالوريوس في الهندسة الكهربائية والميكانيكية', educationMajor: 'اختصاص هندسة الميكاترونيك · جامعة اللاذقية', educationDate: 'أكتوبر 2021 - يونيو 2026', wordpressDegree: 'تطوير مواقع ووردبريس', wordpressMajor: 'معسكر دولاني التدريبي · <bdi lang="en">WordPress</bdi>، <bdi lang="en">Elementor</bdi>، <bdi lang="en">WooCommerce</bdi>، <bdi lang="en">ACF</bdi>، <bdi lang="en">CSS</bdi>', wordpressDate: 'سبتمبر 2026 - ديسمبر 2026',
    engineeringEyebrow: 'المشاريع الهندسية', projectsHeading: 'مشاريع <span class="gradient-text">تحوّل الأفكار إلى واقع.</span>', projectsCount: 'مشروعان مميزان',
    attendanceLabel: 'الروبوتات / الرؤية الحاسوبية', attendanceMeta: '01 / مشروع التخرج', attendanceTitle: 'روبوت تتبّع الحضور', attendanceDescription: 'روبوت ذاتي الحركة بأربع عجلات يتبع مساراً محدداً بين المكاتب، ويتوقف عند كل مكتب لمسح الوجوه باستخدام <bdi lang="en">ESP32-CAM</bdi> و<bdi lang="en">OpenFace</bdi>، ثم يسجّل الحضور مع الطوابع الزمنية.', attendanceDetails: 'يعتمد المشروع على <bdi lang="en">Arduino Uno</bdi> مع درع قيادة المحركات <bdi lang="en">L298D</bdi> وحساسات تتبّع الخط <bdi lang="en">TCRT5000</bdi> وحساس العوائق <bdi lang="en">HC-SR04</bdi>. تُكتشف الوجوه باستخدام <bdi lang="en">SSD</bdi> وتُحوّل إلى متجهات تمثيل ذات 128 بُعداً عبر <bdi lang="en">OpenFace</bdi>، ثم تُطابق باستخدام التشابه الكوني مع قاعدة بيانات الموظفين بصيغة <bdi lang="en">JSON</bdi>. يستخدم التنقّل المنطق الضبابي وعلامات توقف مغناطيسية، وتتيح واجهة <bdi lang="en">Tkinter</bdi> للمسؤولين إدارة الملفات ومراجعة سجل الحضور. بلغت دقة التعرّف المختبرة 92% في ظروف الإضاءة المكتبية المعتادة.',
    deliveryLabel: 'الاستقلالية / الملاحة', deliveryMeta: '02 / الروبوتات', deliveryTitle: 'StoreBot — روبوت توصيل داخل المتاجر', deliveryDescription: 'روبوت توصيل في مركز تجاري ينقل المنتجات من المتجر إلى العميل، وتنسّق عمله صفحة ويب وقاعدة بيانات، مع ملاحة <bdi lang="en">GPS</bdi> وتجنّب للعوائق والتحكم في الوصول باستخدام <bdi lang="en">RFID</bdi>.', deliveryDetails: 'يتولى <bdi lang="en">ESP32</bdi> الاتصال وإرسال طلبات العملاء إلى <bdi lang="en">Arduino Mega</bdi>، الذي يتحكم بالمحركات ويقرأ بيانات حساسات الموجات فوق الصوتية والميل واللهب ونظام تحديد المواقع <bdi lang="en">Ublox NEO</bdi>. تُعيّن صفحة ويب وقاعدة بيانات روبوتاً متاحاً أو تطلب من العميل الانتظار 30 دقيقة، بينما تتيح آلية <bdi lang="en">RFID</bdi> ومحرك مؤازر استلام المشتريات للبطاقات المصرّح بها فقط. وتتضمن الرؤية المستقبلية تطوير المشروع باستخدام <bdi lang="en">Raspberry Pi</bdi> و<bdi lang="en">ROS</bdi> والرؤية الحاسوبية والشحن بالطاقة الشمسية.',
    projectOverview1: 'نظرة عامة على المشروع <span class="project-details-icon" aria-hidden="true">＋</span>', projectOverview2: 'نظرة عامة على المشروع <span class="project-details-icon" aria-hidden="true">＋</span>',
    projectOverview: 'نظرة عامة على المشروع <span class="project-details-icon" aria-hidden="true">＋</span>',
    openRepoAria: 'فتح مستودع {title} على GitHub',
    webEyebrow: 'أعمالي في تطوير الويب', webHeading: 'مشاريع <span class="gradient-text">الويب</span>', webDescription: 'مواقع وتجارب رقمية طُوّرت باستخدام تقنيات ويب حديثة.', webOverlay: 'مشروع ووردبريس', webCategory: 'تطوير المواقع',
    webRamitaTitle: 'راميتا تور', webRamitaDescription: 'موقع سياحي طُوّر باستخدام ووردبريس، ويضم قوالب محتوى قابلة لإعادة الاستخدام وأقساماً ديناميكية للدورات وآراء العملاء.', webRamitaAlt: 'معاينة موقع راميتا تور', webRamitaAria: 'فتح مستودع راميتا تور على GitHub',
    webApolloTitle: 'أكاديمية أبولو للتصوير الفوتوغرافي', webApolloDescription: 'منصة لتعليم أساسيات التصوير الفوتوغرافي وأهم أدواته، وكيفية إتقانه للوصول إلى مستوى الاحتراف، وتتيح أيضاً طلب إعدادات مسبقة (<bdi lang="en">Presets</bdi>) مخصصة لتصاميمك.', webApolloAlt: 'معاينة موقع أكاديمية أبولو للتصوير الفوتوغرافي', webApolloAria: 'فتح مستودع أكاديمية أبولو للتصوير الفوتوغرافي على GitHub',
    demoLink: 'عرض العرض التجريبي <span aria-hidden="true">↗</span>', githubLink: '<bdi lang="en">GitHub</bdi> <span aria-hidden="true">↗</span>', switchToArabic: 'التبديل إلى العربية', switchToEnglish: 'التبديل إلى الإنجليزية',
    skillsEyebrow: 'مجموعة الأدوات', skillsHeading: 'المهارات التي <span class="gradient-text">أقدّمها.</span>', skillOne: 'البرمجة والأنظمة المضمنة', skillTwo: 'الروبوتات والأتمتة', skillThree: 'الذكاء الاصطناعي والرؤية الحاسوبية', skillFour: 'الويب والأدوات التقنية',
    contactEyebrow: 'هل لديك فرصة عمل أو مشروع؟', contactHeading: 'لنبنِ شيئاً<br><span class="gradient-text">يعمل بكفاءة.</span>', contactDescription: 'أهتم بالفرص الوظيفية للمبتدئين في الروبوتات وأنظمة التحكم والأتمتة، إضافة إلى مشاريع تطوير الويب ذات الصلة.', emailMe: 'راسلني عبر البريد <span aria-hidden="true">↗</span>', footerTagline: 'تصميم يربط الهندسة بالعالم الرقمي.', backToTop: 'العودة إلى الأعلى ↑',
    signalCaption: 'كيف أبني أعمالي', signalOne: 'الحساسات والمتحكمات الدقيقة', signalTwo: 'الرؤية ومنطق التحكم', signalThree: 'الواجهات والويب', signalPathAria: 'من الحساسات إلى الواجهات',
    archCaption: 'بنية النظام',
    journeyEyebrow: 'الخلفية', journeyHeading: 'التعليم والتدريب <span class="gradient-text">في لمحة.</span>', journeyOneDate: 'أكتوبر 2021 - يونيو 2026', journeyOneTitle: 'بكالوريوس في الهندسة الكهربائية والميكانيكية', journeyOneDetail: 'اختصاص هندسة الميكاترونيك · جامعة اللاذقية', journeyTwoDate: 'خلال الدراسة', journeyTwoTitle: 'مشاريع الروبوتات', journeyTwoDetail: 'روبوت تتبّع الحضور (مشروع التخرج) وروبوت التوصيل <bdi lang="en">StoreBot</bdi>', journeyThreeDate: 'سبتمبر 2026 - ديسمبر 2026', journeyThreeTitle: 'تطوير مواقع ووردبريس', journeyThreeDetail: 'معسكر دولاني التدريبي · <bdi lang="en">WordPress</bdi>، <bdi lang="en">Elementor</bdi>، <bdi lang="en">WooCommerce</bdi>، <bdi lang="en">ACF</bdi>، <bdi lang="en">CSS</bdi>',
    copyEmail: 'نسخ البريد الإلكتروني', copied: 'تم نسخ البريد الإلكتروني ✓',
    mainNavigation: 'التنقّل الرئيسي', brandHome: 'الصفحة الرئيسية لأحمد يامن رضوان', professionalFocus: 'مجالات التركيز المهني', profileAlt: 'أحمد يامن رضوان', attendanceAlt: 'مشروع روبوت تتبّع الحضور', deliveryAlt: 'مشروع روبوت التوصيل StoreBot'
  }
};

const languageToggle = document.querySelector('#language-toggle');
const LANGUAGE_STORAGE_KEY = 'portfolio-language';
let currentLanguage = 'en';
let portfolioData = null;
const openOverviewIds = new Set();
const DATA_URL = 'data/portfolio.json';
const DEFAULT_TYPES = [
  { id: 'engineering', label: { en: 'Engineering', ar: 'هندسة' }, layout: 'engineering', builtin: 'projects' },
  { id: 'web', label: { en: 'Web', ar: 'ويب' }, layout: 'web', builtin: 'web' }
];

function applyLanguage(language) {
  currentLanguage = language;
  const t = translations[language];
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.body.classList.toggle('arabic', language === 'ar');
  try { localStorage.setItem(LANGUAGE_STORAGE_KEY, language); } catch (error) { /* storage unavailable */ }

  /* Localize document metadata and social tags for the active language */
  const setMeta = (selector, value) => {
    const node = document.querySelector(selector);
    if (node) node.setAttribute('content', value);
  };
  const contentMeta = portfolioData && portfolioData.content && portfolioData.content.meta;
  const metaTitle = (contentMeta && pickField(contentMeta.title, language)) || t.metaTitle;
  const metaDescription = (contentMeta && pickField(contentMeta.description, language)) || t.metaDescription;
  document.title = metaTitle;
  setMeta('meta[name="description"]', metaDescription);
  setMeta('meta[property="og:title"]', metaTitle);
  setMeta('meta[property="og:description"]', metaDescription);
  setMeta('meta[name="twitter:title"]', metaTitle);
  setMeta('meta[name="twitter:description"]', metaDescription);
  setMeta('meta[property="og:locale"]', language === 'ar' ? 'ar_AR' : 'en');
  setMeta('meta[property="og:locale:alternate"]', language === 'ar' ? 'en' : 'ar');
  const localizedUrl = `https://ahmadyamen-radwan.github.io/AhmadYRadwanPortfolio/${language === 'ar' ? '?lang=ar' : ''}`;
  const canonicalLink = document.querySelector('link[rel="canonical"]');
  if (canonicalLink) canonicalLink.setAttribute('href', localizedUrl);
  setMeta('meta[property="og:url"]', localizedUrl);

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n;
    if (t[key] !== undefined) element.innerHTML = t[key];
  });
  document.querySelectorAll('[data-i18n-alt]').forEach((element) => {
    const key = element.dataset.i18nAlt;
    if (t[key] !== undefined) element.setAttribute('alt', t[key]);
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((element) => {
    const key = element.dataset.i18nAria;
    if (t[key] !== undefined) element.setAttribute('aria-label', t[key]);
  });

  document.querySelectorAll('.cv-link').forEach((link) => {
    link.innerHTML = `${t.downloadCV} <span aria-hidden="true">↓</span>`;
  });
  if (languageToggle) {
    languageToggle.textContent = language === 'en' ? 'العربية' : 'English';
    languageToggle.setAttribute('lang', language === 'en' ? 'ar' : 'en');
    languageToggle.setAttribute('aria-label', language === 'en' ? t.switchToArabic : t.switchToEnglish);
  }
  const menuButton = document.querySelector('.menu-toggle');
  if (menuButton) {
    menuButton.textContent = menuButton.getAttribute('aria-expanded') === 'true' ? t.close : t.menu;
  }
  if (portfolioData) renderPortfolio();
}

function updateLanguageUrl(language) {
  try {
    const url = new URL(window.location.href);
    url.searchParams.set('lang', language);
    window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
  } catch (error) { /* history unavailable */ }
}

if (languageToggle) {
  languageToggle.addEventListener('click', () => {
    const nextLanguage = currentLanguage === 'en' ? 'ar' : 'en';
    applyLanguage(nextLanguage);
    updateLanguageUrl(nextLanguage);
  });
}

/* Restore the language chosen on a previous visit */
let savedLanguage = null;
try { savedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY); } catch (error) { /* storage unavailable */ }
const requestedLanguage = new URLSearchParams(window.location.search).get('lang');
applyLanguage((requestedLanguage || savedLanguage) === 'ar' ? 'ar' : 'en');
document.documentElement.classList.remove('lang-pending');

/* MOBILE NAVIGATION */
const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
if (menuButton && navLinks) {
  menuButton.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.textContent = isOpen ? translations[currentLanguage].close : translations[currentLanguage].menu;
  });
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.textContent = translations[currentLanguage].menu;
    });
  });
}

/* PROJECT OVERVIEW TOGGLES */
function bindProjectToggles() {
  document.querySelectorAll('.project-details-toggle').forEach((button) => {
    button.addEventListener('click', () => {
      const panelId = button.getAttribute('aria-controls');
      const panel = document.getElementById(panelId);
      if (!panel) return;
      const isOpen = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!isOpen));
      panel.classList.toggle('is-open', !isOpen);
      if (isOpen) {
        openOverviewIds.delete(panelId);
      } else {
        openOverviewIds.add(panelId);
      }
    });
  });
}
bindProjectToggles();

/* ========================================
   DATA-DRIVEN PROJECTS & SKILLS (ADMIN EDITABLE)
   ======================================== */
function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[character]));
}

function formatText(value, language) {
  const text = String(value ?? '');
  if (language !== 'ar') return escapeHtml(text);
  const latinRun = /([A-Za-z][A-Za-z0-9+#./-]*(?:[ \u00A0]+[A-Za-z0-9+#./-]+)*)/g;
  return text.split(latinRun).map((part, index) => (
    index % 2 === 1 ? `<bdi lang="en">${escapeHtml(part)}</bdi>` : escapeHtml(part)
  )).join('');
}

function pickField(field, language) {
  if (field === undefined || field === null) return '';
  if (typeof field === 'string') return field;
  return field[language] || field.en || field.ar || '';
}

function safeId(value, fallback) {
  return String(value || fallback).replace(/[^a-zA-Z0-9_-]/g, '-');
}

function renderProjectCount(count, language) {
  const note = document.querySelector('#projects .section-note');
  if (!note) return;
  if (language === 'ar') {
    note.textContent = count === 0 ? 'لا مشاريع مميزة' : count === 1 ? 'مشروع مميز' : count === 2 ? 'مشروعان مميزان' : count >= 3 && count <= 10 ? `${count} مشاريع مميزة` : `${count} مشروعاً مميزاً`;
  } else {
    note.textContent = `${count} featured project${count === 1 ? '' : 's'}`;
  }
}

function safeUrl(value, fallback = '') {
  try {
    const url = new URL(String(value), window.location.href);
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : fallback;
  } catch (error) {
    return fallback;
  }
}

function renderLinks(links, language) {
  const t = translations[language];
  return (Array.isArray(links) ? links : [])
    .filter((link) => link && link.url)
    .map((link) => {
      const href = safeUrl(link.url);
      if (!href) return '';
      const isGithub = link.type === 'github';
      const label = isGithub ? t.githubLink : t.demoLink;
      return `<a class="web-project-link" href="${escapeHtml(href)}" rel="noopener noreferrer" target="_blank">${label}</a>`;
    }).join('');
}

function renderTags(tags, language) {
  const list = (Array.isArray(tags) ? tags : []).filter(Boolean);
  if (!list.length) return '';
  return `<div class="tag-list">${list.map((tag) => `<span>${formatText(pickField(tag, language), language)}</span>`).join('')}</div>`;
}

function renderEngineeringCard(project, language) {
  const t = translations[language];
  const panelId = `project-overview-${safeId(project.id, 'project')}`;
  const isOpen = openOverviewIds.has(panelId);
  const label = pickField(project.visualLabel, language);
  const meta = pickField(project.meta, language);
  const pill = pickField(project.pill, language);
  const title = pickField(project.title, language);
  const description = pickField(project.description, language);
  const image = safeUrl(project.image || 'assets/images/og-image.jpg', 'assets/images/og-image.jpg');
  const imageAlt = pickField(project.imageAlt, language) || title;
  const arch = project.arch && Array.isArray(project.arch.rows) ? project.arch.rows.filter((row) => Array.isArray(row) && row.length) : [];
  const archCaption = pickField(project.arch && project.arch.caption, language) || t.archCaption;
  const details = pickField(project.details, language);
  const links = renderLinks(project.links, language);
  const archHtml = arch.length ? `
        <figure class="arch">
          <figcaption>${formatText(archCaption, language)}</figcaption>
          ${arch.map((row) => `<div class="arch-row">${row.map((node) => {
            const nodeLabel = typeof node === 'string' ? node : pickField(node.label, language);
            const tone = node && (node.tone === 'vis' || node.tone === 'hw') ? ` ${node.tone}` : '';
            return `<span class="arch-node${tone}">${formatText(nodeLabel, language)}</span>`;
          }).join('<span aria-hidden="true" class="arch-arrow">→</span>')}</div>`).join('')}
        </figure>` : '';
  const detailsHtml = details ? `
        <div class="project-details">
          <button aria-controls="${panelId}" aria-expanded="${isOpen}" class="project-details-toggle" type="button">${t.projectOverview}</button>
          <div class="project-details-body${isOpen ? ' is-open' : ''}" id="${panelId}">
            <p>${formatText(details, language)}</p>
          </div>
        </div>` : '';
  const linksHtml = links ? `
        <div class="project-links">${links}</div>` : '';
  return `<article class="project-card">
        <div class="project-visual">
          <img alt="${escapeHtml(imageAlt)}" class="project-image" decoding="async" loading="lazy" src="${escapeHtml(image)}"/>
          ${label ? `<span class="visual-label">${formatText(label, language)}</span>` : ''}
        </div>
        <div class="project-body">
          <div class="project-meta">${meta ? `<span>${formatText(meta, language)}</span>` : '<span></span>'}${pill ? `<span class="pill">${formatText(pill, language)}</span>` : ''}</div>
          <h3>${formatText(title, language)}</h3>
          <p>${formatText(description, language)}</p>
          ${renderTags(project.tags, language)}${archHtml}${detailsHtml}${linksHtml}
        </div>
      </article>`;
}

function renderWebCard(project, language) {
  const t = translations[language];
  const title = pickField(project.title, language);
  const description = pickField(project.description, language);
  const badge = pickField(project.badge, language) || t.webOverlay;
  const category = pickField(project.category, language) || t.webCategory;
  const image = safeUrl(project.image || 'assets/images/og-image.jpg', 'assets/images/og-image.jpg');
  const imageAlt = pickField(project.imageAlt, language) || title;
  const links = Array.isArray(project.links) ? project.links.filter((link) => link && link.url && safeUrl(link.url)) : [];
  const github = links.find((link) => link.type === 'github');
  const imageInner = `<img alt="${escapeHtml(imageAlt)}" decoding="async" loading="lazy" src="${escapeHtml(image)}"/>${badge ? `<span class="web-project-overlay">${formatText(badge, language)}</span>` : ''}`;
  const githubHref = github ? safeUrl(github.url) : '';
  const visual = githubHref
    ? `<a aria-label="${escapeHtml(t.openRepoAria.replace('{title}', title))}" class="web-project-image" href="${escapeHtml(githubHref)}" rel="noopener noreferrer" target="_blank">${imageInner}</a>`
    : `<div class="web-project-image">${imageInner}</div>`;
  const tags = renderTags(project.tags, language).replace('tag-list', 'web-project-tags');
  const linksHtml = renderLinks(links, language);
  return `<article class="web-project-card">
        ${visual}
        <div class="web-project-content">
          ${category ? `<span class="web-project-category">${formatText(category, language)}</span>` : ''}
          <h3>${formatText(title, language)}</h3>
          <p>${formatText(description, language)}</p>
          ${tags}
          ${linksHtml ? `<div class="web-project-links">${linksHtml}</div>` : ''}
        </div>
      </article>`;
}

function renderSkillPanel(group, index, language) {
  const items = Array.isArray(group.items) ? group.items.filter(Boolean) : [];
  return `<div class="skill-panel"><span class="skill-number">${String(index + 1).padStart(2, '0')}</span>
        <h3>${formatText(pickField(group.title, language), language)}</h3>
        <div class="skill-items">${items.map((item) => `<span>${formatText(pickField(item, language), language)}</span>`).join('')}</div>
      </div>`;
}

function portfolioTypes() {
  const custom = Array.isArray(portfolioData && portfolioData.types)
    ? portfolioData.types.filter((type) => type && type.id)
    : [];
  const result = custom.length ? custom.slice() : DEFAULT_TYPES.slice();
  DEFAULT_TYPES.forEach((fallback) => {
    if (!result.some((type) => type.id === fallback.id || type.builtin === fallback.builtin)) {
      result.push(fallback);
    }
  });
  return result;
}

function renderCustomTypeSections(projects, types, language) {
  const container = document.querySelector('#custom-type-sections');
  if (!container) return;
  const custom = types.filter((type) => type.builtin !== 'projects' && type.builtin !== 'web');
  container.innerHTML = custom.map((type) => {
    const items = projects.filter((project) => project && project.kind === type.id);
    if (!items.length) return '';
    const layout = type.layout === 'web' ? 'web' : 'engineering';
    const eyebrow = pickField(type.eyebrow, language);
    const heading = pickField(type.heading, language) || pickField(type.label, language) || type.id;
    const description = pickField(type.description, language);
    const gridClass = layout === 'web' ? 'web-projects-grid' : 'project-grid';
    const cards = items.map((project) => (
      layout === 'web' ? renderWebCard(project, language) : renderEngineeringCard(project, language)
    )).join('');
    return `<section class="section container custom-type-section" id="type-${safeId(type.id, 'type')}" data-project-type="${escapeHtml(type.id)}">
      <div class="section-heading">
        ${eyebrow ? `<p class="eyebrow">${formatText(eyebrow, language)}</p>` : ''}
        <h2>${formatText(heading, language)}</h2>
        ${description ? `<p class="section-description">${formatText(description, language)}</p>` : ''}
      </div>
      <div class="${gridClass}">${cards}</div>
    </section>`;
  }).join('');
}

function buildHeadingHtml(field, language) {
  if (!field || typeof field !== 'object') return '';
  const main = pickField(field.main, language);
  const accent = pickField(field.accent, language);
  const mainHtml = main ? formatText(main, language) : '';
  const accentHtml = accent ? formatText(accent, language) : '';
  if (!mainHtml && !accentHtml) return '';
  if (!accentHtml) return mainHtml;
  if (!mainHtml) return `<span class="gradient-text">${accentHtml}</span>`;
  return `${mainHtml} <span class="gradient-text">${accentHtml}</span>`;
}

function applyBranding(content) {
  const branding = content && content.branding;
  if (!branding || typeof branding !== 'object') return;
  const clean = (value) => (typeof value === 'string' && value.trim() ? value.trim() : '');
  const logoPath = clean(branding.logo) || 'assets/images/ay-logo.svg';
  const faviconPath = clean(branding.favicon) || logoPath;
  document.querySelectorAll('img.brand-logo').forEach((image) => {
    if (image.getAttribute('src') !== logoPath) image.src = logoPath;
  });
  const faviconType = (path) => {
    if (/\.svg(\?.*)?$/i.test(path)) return 'image/svg+xml';
    if (/\.png(\?.*)?$/i.test(path)) return 'image/png';
    if (/\.ico(\?.*)?$/i.test(path)) return 'image/x-icon';
    if (/\.webp(\?.*)?$/i.test(path)) return 'image/webp';
    if (/\.gif(\?.*)?$/i.test(path)) return 'image/gif';
    return '';
  };
  const type = faviconType(faviconPath);
  document.querySelectorAll('link[rel~="icon"]').forEach((link) => {
    link.setAttribute('href', faviconPath);
    if (type) link.setAttribute('type', type);
    else link.removeAttribute('type');
  });
}

function applySiteContent(language) {
  const content = portfolioData && portfolioData.content;
  if (!content) return;
  applyBranding(content);
  const setHtml = (selector, value) => {
    const node = document.querySelector(selector);
    const text = pickField(value, language);
    if (!node || !text) return;
    node.innerHTML = formatText(text, language);
  };
  const setParagraph = (selector, value) => {
    const node = document.querySelector(selector);
    const text = pickField(value, language);
    if (!node || !text) return;
    node.innerHTML = formatText(text, language).replace(/\n/g, '<br/>');
  };
  const setHeading = (selector, field) => {
    const node = document.querySelector(selector);
    const html = buildHeadingHtml(field, language);
    if (node && html) node.innerHTML = html;
  };
  const meta = content.meta || {};
  const metaTitle = pickField(meta.title, language);
  const metaDescription = pickField(meta.description, language);
  if (metaTitle) document.title = metaTitle;
  if (metaDescription) {
    ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]'].forEach((selector) => {
      const node = document.querySelector(selector);
      if (node) node.setAttribute('content', metaDescription);
    });
  }
  if (metaTitle) {
    ['meta[property="og:title"]', 'meta[name="twitter:title"]'].forEach((selector) => {
      const node = document.querySelector(selector);
      if (node) node.setAttribute('content', metaTitle);
    });
  }

  const profile = content.profile || {};
  const heroName = document.querySelector('#home .hero-copy h1');
  const firstName = pickField(profile.firstName, language);
  const lastName = pickField(profile.lastName, language);
  if (heroName && (firstName || lastName)) {
    heroName.innerHTML = `${escapeHtml(firstName)}${lastName ? ` <span class="gradient-text">${escapeHtml(lastName)}</span>` : ''}`;
  }
  setHtml('[data-i18n="hello"]', profile.hello);
  setHtml('[data-i18n="heroRole"]', profile.role);
  const availability = pickField(profile.availability, language);
  const availabilityNode = document.querySelector('[data-i18n="openToWork"]');
  if (availabilityNode && availability) {
    availabilityNode.innerHTML = `<span class="status-dot"></span>${formatText(availability, language)}`;
  }
  const profilePicture = document.querySelector('.profile-picture');
  if (profilePicture && profile.image) profilePicture.src = profile.image;
  if (profilePicture) {
    const alt = pickField(profile.imageAlt, language);
    if (alt) profilePicture.alt = alt;
  }
  const profileStatus = document.querySelector('.profile-status');
  const statusText = pickField(profile.status, language);
  if (profileStatus && statusText) {
    profileStatus.innerHTML = `<span class="status-dot"></span>${formatText(statusText, language)}`;
  }
  const heroCardFooter = document.querySelector('.hero-card-footer');
  if (heroCardFooter) {
    const location = pickField(profile.location, language);
    const disciplines = pickField(profile.disciplines, language);
    if (location || disciplines) {
      heroCardFooter.innerHTML = `<span>${formatText(location, language)}</span><span>${formatText(disciplines, language)}</span>`;
    }
  }

  const social = document.querySelector('.social-links');
  if (social) {
    social.querySelectorAll('a').forEach((link) => {
      const label = link.getAttribute('aria-label') || '';
      const href = link.getAttribute('href') || '';
      if (label.startsWith('LinkedIn') && profile.linkedinUrl) link.href = safeUrl(profile.linkedinUrl, link.href);
      else if (label.startsWith('GitHub') && profile.githubUrl) link.href = safeUrl(profile.githubUrl, link.href);
      else if (href.startsWith('mailto:') && profile.email) link.href = `mailto:${profile.email}`;
    });
  }
  document.querySelectorAll('.cv-link').forEach((link) => {
    if (profile.cvUrl) link.href = profile.cvUrl;
  });

  const hero = content.hero || {};
  const tags = pickField(hero.tags, language);
  const tagsNode = document.querySelector('.hero-tags');
  if (tagsNode && tags) {
    const parts = String(tags).split('·').map((part) => part.trim()).filter(Boolean);
    tagsNode.innerHTML = parts.map((part) => formatText(part, language)).join(' <span aria-hidden="true">·</span> ');
  }
  setParagraph('[data-i18n="heroDescription"]', hero.description);
  setHtml('[data-i18n="signalCaption"]', hero.signalCaption);
  if (Array.isArray(hero.signal)) {
    document.querySelectorAll('.signal-path li').forEach((item, index) => {
      const value = hero.signal[index];
      const label = item.lastElementChild;
      const text = pickField(value, language);
      if (label && text) label.innerHTML = formatText(text, language);
    });
  }
  setHtml('.card-kicker', hero.focusKicker);
  setHtml('.hero-card-content h3', hero.focusHeading);
  if (Array.isArray(hero.focus)) {
    const firstRow = document.querySelector('.focus-row');
    if (firstRow) {
      const container = firstRow.parentElement;
      container.querySelectorAll('.focus-row').forEach((row) => row.remove());
      const footer = container.querySelector('.hero-card-footer');
      const rowsHtml = hero.focus.map((item, index) => {
        const text = pickField(item, language);
        if (!text) return '';
        return `<div class="focus-row"><span class="focus-icon">${String(index + 1).padStart(2, '0')}</span><span>${formatText(text, language)}</span></div>`;
      }).join('');
      if (rowsHtml) {
        if (footer) footer.insertAdjacentHTML('beforebegin', rowsHtml);
        else container.insertAdjacentHTML('beforeend', rowsHtml);
      }
    }
  }

  const stats = content.proof && content.proof.stats;
  const proofStrip = document.querySelector('.proof-strip');
  if (proofStrip && Array.isArray(stats)) {
    proofStrip.innerHTML = stats.map((stat) => {
      const label = formatText(pickField(stat.label, language), language).replace(/\n/g, '<br/>');
      return `<div><strong>${escapeHtml(stat.value)}</strong><span>${label}</span></div>`;
    }).join('');
  }

  const about = content.about || {};
  setHtml('[data-i18n="aboutEyebrow"]', about.eyebrow);
  setHeading('[data-i18n="aboutHeading"]', about.heading);
  setParagraph('[data-i18n="aboutLead"]', about.lead);
  setParagraph('[data-i18n="aboutDetail"]', about.detail);
  const aboutDetailNode = document.querySelector('.about-detail');
  if (aboutDetailNode && Array.isArray(about.education)) {
    aboutDetailNode.querySelectorAll('.education-card').forEach((card) => card.remove());
    const cardsHtml = about.education.map((card) => {
      const degree = pickField(card.degree, language);
      const major = pickField(card.major, language);
      const date = pickField(card.date, language);
      if (!degree && !major && !date) return '';
      const icon = card.icon === 'wordpress'
        ? '<span class="education-icon wordpress-icon"><img alt="WordPress" decoding="async" height="32" loading="lazy" src="assets/images/wordpress-logo.png" width="32"/></span>'
        : '<span class="education-icon">⌘</span>';
      return `<div class="education-card">${icon}<div><strong>${formatText(degree, language)}</strong>${major ? `<p>${formatText(major, language)}</p>` : ''}${date ? `<small>${formatText(date, language)}</small>` : ''}</div></div>`;
    }).join('');
    if (cardsHtml) aboutDetailNode.insertAdjacentHTML('beforeend', cardsHtml);
  }

  const journey = content.journey || {};
  setHtml('[data-i18n="journeyEyebrow"]', journey.eyebrow);
  setHeading('[data-i18n="journeyHeading"]', journey.heading);
  const journeyList = document.querySelector('.journey-list');
  if (journeyList && Array.isArray(journey.items)) {
    journeyList.innerHTML = journey.items.map((item) => {
      const date = pickField(item.date, language);
      const title = pickField(item.title, language);
      const detail = pickField(item.detail, language);
      if (!date && !title && !detail) return '';
      return `<li class="journey-item">${date ? `<span class="journey-date">${formatText(date, language)}</span>` : ''}${title ? `<h3>${formatText(title, language)}</h3>` : ''}${detail ? `<p>${formatText(detail, language)}</p>` : ''}</li>`;
    }).join('');
  }

  const sections = content.sections || {};
  const projectsSection = sections.projects || {};
  setHtml('[data-i18n="engineeringEyebrow"]', projectsSection.eyebrow);
  setHeading('[data-i18n="projectsHeading"]', projectsSection.heading);
  const webSection = sections.web || {};
  setHtml('[data-i18n="webEyebrow"]', webSection.eyebrow);
  setHeading('[data-i18n="webHeading"]', webSection.heading);
  setParagraph('[data-i18n="webDescription"]', webSection.description);
  const skillsSection = sections.skills || {};
  setHtml('[data-i18n="skillsEyebrow"]', skillsSection.eyebrow);
  setHeading('[data-i18n="skillsHeading"]', skillsSection.heading);

  const contact = content.contact || {};
  setHtml('[data-i18n="contactEyebrow"]', contact.eyebrow);
  setHeading('[data-i18n="contactHeading"]', contact.heading);
  setParagraph('[data-i18n="contactDescription"]', contact.description);
  if (profile.email) {
    const contactEmail = document.querySelector('#contact .contact-actions a[href^="mailto:"]');
    if (contactEmail) contactEmail.href = `mailto:${profile.email}`;
    const contactAddress = document.querySelector('#contact .contact-actions > span:not(#copy-status)');
    if (contactAddress) contactAddress.textContent = profile.email;
    const copyButton = document.querySelector('.copy-email');
    if (copyButton) copyButton.dataset.copy = profile.email;
  }
  const footer = content.footer || {};
  setHtml('[data-i18n="footerTagline"]', footer.tagline);
}

function renderPortfolio() {
  if (!portfolioData) return;
  const language = currentLanguage;
  applySiteContent(language);
  const projects = Array.isArray(portfolioData.projects) ? portfolioData.projects : [];
  const types = portfolioTypes();
  const engineeringType = types.find((type) => type.builtin === 'projects' || type.id === 'engineering') || DEFAULT_TYPES[0];
  const webType = types.find((type) => type.builtin === 'web' || type.id === 'web') || DEFAULT_TYPES[1];
  const engineering = projects.filter((project) => project && project.kind === engineeringType.id);
  const web = projects.filter((project) => project && project.kind === webType.id);
  const skills = Array.isArray(portfolioData.skills) ? portfolioData.skills : [];
  const engineeringGrid = document.querySelector('#engineering-grid');
  const webGrid = document.querySelector('#web-grid');
  const skillsGrid = document.querySelector('#skills-grid');
  if (engineeringGrid) engineeringGrid.innerHTML = engineering.map((project) => renderEngineeringCard(project, language)).join('');
  if (webGrid) webGrid.innerHTML = web.map((project) => renderWebCard(project, language)).join('');
  if (skillsGrid) skillsGrid.innerHTML = skills.map((group, index) => renderSkillPanel(group, index, language)).join('');
  renderCustomTypeSections(projects, types, language);
  renderProjectCount(engineering.length, language);
  bindProjectToggles();
}

async function loadPortfolioData() {
  try {
    const response = await fetch(DATA_URL, { cache: 'no-store' });
    if (!response.ok) return;
    const data = await response.json();
    if (!data || !Array.isArray(data.projects) || !Array.isArray(data.skills)) return;
    portfolioData = data;
    renderPortfolio();
  } catch (error) { /* keep static fallback content */ }
}
loadPortfolioData();

/* SCROLL REVEAL ANIMATIONS */
const sections = document.querySelectorAll('.section, .proof-strip, .contact-inner');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  sections.forEach((section) => {
    section.classList.add('reveal');
    observer.observe(section);
  });
}


/* COPY EMAIL BUTTON */
const copyButton = document.querySelector('.copy-email');
if (copyButton) {
  let copyResetTimer = null;
  copyButton.addEventListener('click', async () => {
    const email = copyButton.dataset.copy || '';
    const t = translations[currentLanguage];
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const field = document.createElement('textarea');
        field.value = email;
        field.setAttribute('readonly', '');
        field.style.position = 'fixed';
        field.style.opacity = '0';
        document.body.appendChild(field);
        field.select();
        document.execCommand('copy');
        field.remove();
      }
      copyButton.textContent = t.copied;
      const status = document.querySelector('#copy-status');
      if (status) status.textContent = t.copied;
      clearTimeout(copyResetTimer);
      copyResetTimer = setTimeout(() => {
        copyButton.textContent = t.copyEmail;
        if (status) status.textContent = '';
      }, 2200);
    } catch (error) { /* clipboard unavailable */ }
  });
}
