/* ========================================
   BILINGUAL PORTFOLIO â€” ENGLISH / ARABIC
   ======================================== */
const translations = {
  en: {
    metaTitle: 'Ahmad Yamen Radwan | Mechatronics & Robotics',
    metaDescription: 'Ahmad Yamen Radwan â€” Mechatronics Engineer focused on robotics, automation, embedded systems, and WordPress web development.',
    skip: 'Skip to content', navAbout: 'About', navProjects: 'Projects', navWeb: 'Web Development', navSkills: 'Skills', navContact: 'Contact',
    downloadCV: 'Download CV', emailSocial: 'Email â†—', accuracyPill: '92% accuracy', skillMicrocontrollers: 'Microcontrollers', skillSensors: 'Sensors &amp; Actuators', skillComputerVision: 'Computer Vision', skillHardwareTroubleshooting: 'Hardware troubleshooting', skillPLC: 'PLC Ladder Logic', skillFuzzyLogic: 'Fuzzy Logic', skillPID: 'PID Control', logoAlt: 'AY logo', menu: 'Menu', close: 'Close', openToWork: '<span class="status-dot"></span> Open to entry-level opportunities', hello: "Hello, I'm", heroRole: 'Mechatronics Engineer',
    heroTags: 'Robotics <span>Â·</span> Automation <span>Â·</span> Embedded Systems <span>Â·</span> Web Development',
    heroDescription: 'I build practical solutions at the intersection of hardware, software, and intelligent systems, from robotics projects to WordPress websites.',
    exploreProjects: 'Explore my projects <span aria-hidden="true">â†—</span>', profileStatus: '<span class="status-dot"></span> Mechatronics Engineer', currentFocus: 'CURRENT FOCUS', focusHeading: 'Turning ideas into working systems.',
    focusOne: '<span class="focus-icon">01</span><span>Robotics &amp; computer vision</span>', focusTwo: '<span class="focus-icon">02</span><span>Controls &amp; industrial automation</span>', focusThree: '<span class="focus-icon">03</span><span>Websites built with WordPress</span>',
    heroFooter: '<span>Latakia, Syria</span><span>Mechatronics Â· Web</span>', proofOne: 'Face recognition accuracy<br>in thesis project', proofTwo: 'Robotics projects<br>completed during studies', proofThree: 'Computers repaired<br>in hardware support role', proofFour: 'WordPress sites<br>delivered',
    aboutEyebrow: 'A LITTLE ABOUT ME', aboutHeading: 'Curious by nature.<br><span class="gradient-text">Practical by design.</span>', aboutLead: "I'm a Mechatronics Engineer, with hands-on experience in robotics, control systems, embedded development, and automation.",
    aboutDetail: 'My academic work brought together ESP32-CAM, computer vision, GPS, RFID, and control logic. Alongside engineering, I have experience with WordPress website development and enjoy making digital experiences clear and useful.',
    educationDegree: 'Bachelor in Electrical and Mechanical Engineering', educationMajor: 'Major in Mechatronics Engineering Â· Latakia University', educationDate: 'October 2021 - June 2026', wordpressDegree: 'WordPress Website Development', wordpressMajor: 'Dollani Bootcamp Â· WordPress, Elementor, WooCommerce, ACF and CSS', wordpressDate: 'September 2026 - December 2026',
    engineeringEyebrow: 'ENGINEERING WORK', projectsHeading: 'Projects that <span class="gradient-text">move ideas forward.</span>', projectsCount: '02 featured projects',
    attendanceLabel: 'ROBOTICS / COMPUTER VISION', attendanceMeta: '01 / THESIS PROJECT', attendanceTitle: 'Attendance Tracking Robot', attendanceDescription: 'An autonomous 4-wheeled robot that follows a line route between offices, stops at each one to scan faces with an ESP32-CAM + OpenFace pipeline, and logs attendance with timestamps.', attendanceDetails: 'Built on an Arduino Uno with an L298D motor shield, TCRT5000 line sensors and an HC-SR04 obstacle sensor. Faces are detected with SSD and converted to 128-D embeddings via OpenFace, then matched by cosine similarity against a JSON employee database. Navigation uses fuzzy logic and magnetic stop markers, and a Tkinter GUI lets admins manage profiles and review the attendance log. Tested to 92% recognition accuracy under normal office lighting.',
    deliveryLabel: 'AUTONOMY / NAVIGATION', deliveryMeta: '02 / ROBOTICS', deliveryTitle: 'StoreBot. Store Delivery Robot', deliveryDescription: 'A mall delivery robot that carries products from the store to the customer, coordinated by a web page and database, with GPS navigation, obstacle avoidance, and RFID access control.', deliveryDetails: 'An ESP32 handles connectivity and forwards client requests to an Arduino Mega, which drives the motors and reads ultrasonic, tilt, flame, and Ublox NEO GPS sensors. A web page and database assign an available robot or ask the client to wait 30 minutes, while an RFID + servo mechanism releases the purchase only for authorized cards. The project vision proposes upgrading to a Raspberry Pi with ROS, computer vision, and solar charging.',
    projectOverview1: 'Project overview <span class="project-details-icon" aria-hidden="true">ï¼‹</span>', projectOverview2: 'Project overview <span class="project-details-icon" aria-hidden="true">ï¼‹</span>',
    projectOverview: 'Project overview <span class="project-details-icon" aria-hidden="true">ï¼‹</span>',
    openRepoAria: 'Open the {title} repository on GitHub',
    webEyebrow: 'MY WEB DEVELOPMENT WORK', webHeading: 'Web <span class="gradient-text">Projects</span>', webDescription: 'Websites and digital experiences built with modern web technologies.', webOverlay: 'WordPress Project', webCategory: 'WEBSITE DEVELOPMENT',
    webRamitaTitle: 'Ramita Tour', webRamitaDescription: 'A tourism website developed with WordPress, featuring reusable content layouts and dynamic Courses and Testimonials sections.', webRamitaAlt: 'Ramita Tour website preview', webRamitaAria: 'Open the Ramita Tour repository on GitHub',
    webApolloTitle: 'Apollo Photography Academy', webApolloDescription: 'A platform for teaching photography fundamentals, essentials and how to become a master at photography. It supports requesting customized presets for your designs.', webApolloAlt: 'Apollo Photography Academy website preview', webApolloAria: 'Open the Apollo Photography Academy repository on GitHub',
    demoLink: 'View Demo <span aria-hidden="true">â†—</span>', githubLink: 'GitHub <span aria-hidden="true">â†—</span>', switchToArabic: 'Switch to Arabic', switchToEnglish: 'Switch to English',
    skillsEyebrow: 'TOOLKIT', skillsHeading: 'Skills I bring <span class="gradient-text">to the table.</span>', skillOne: 'Programming &amp; embedded', skillTwo: 'Robotics &amp; automation', skillThree: 'AI &amp; computer vision', skillFour: 'Web &amp; technical tools',
    contactEyebrow: 'HAVE A ROLE OR PROJECT IN MIND?', contactHeading: `Let's build something<br><span class="gradient-text">that works.</span>`, contactDescription: "I'm interested in entry-level opportunities in robotics, controls, and automation, as well as relevant web development projects.", emailMe: 'Email me <span aria-hidden="true">â†—</span>', footerTagline: 'Designed to connect engineering with the digital world.', backToTop: 'Back to top â†‘',
    signalCaption: 'HOW I BUILD', signalOne: 'Sensors &amp; microcontrollers', signalTwo: 'Vision &amp; control logic', signalThree: 'Interfaces &amp; web', signalPathAria: 'From sensors to interfaces',
    archCaption: 'System architecture',
    journeyEyebrow: 'BACKGROUND', journeyHeading: 'Education &amp; training <span class="gradient-text">at a glance.</span>', journeyOneDate: 'October 2021 - June 2026', journeyOneTitle: 'Bachelor in Electrical and Mechanical Engineering', journeyOneDetail: 'Major in Mechatronics Engineering Â· Latakia University', journeyTwoDate: 'During studies', journeyTwoTitle: 'Robotics projects', journeyTwoDetail: 'Attendance Tracking Robot (thesis) and StoreBot delivery robot', journeyThreeDate: 'September 2026 - December 2026', journeyThreeTitle: 'WordPress Website Development', journeyThreeDetail: 'Dollani Bootcamp Â· WordPress, Elementor, WooCommerce, ACF and CSS',
    copyEmail: 'Copy email', copied: 'Email copied âœ“',
    mainNavigation: 'Main navigation', brandHome: 'Ahmad Yamen Radwan home', professionalFocus: 'Professional focus', profileAlt: 'Ahmad Yamen Radwan', attendanceAlt: 'Attendance tracking robot project', deliveryAlt: 'StoreBot delivery robot project'
  },
  ar: {
    metaTitle: 'Ø£Ø­Ù…Ø¯ ÙŠØ§Ù…Ù† Ø±Ø¶ÙˆØ§Ù† | Ù…ÙŠÙƒØ§ØªØ±ÙˆÙ†ÙŠÙƒ ÙˆØ±ÙˆØ¨ÙˆØªØ§Øª',
    metaDescription: 'Ø£Ø­Ù…Ø¯ ÙŠØ§Ù…Ù† Ø±Ø¶ÙˆØ§Ù† â€” Ù…Ù‡Ù†Ø¯Ø³ Ù…ÙŠÙƒØ§ØªØ±ÙˆÙ†ÙŠÙƒ Ù…Ù‡ØªÙ… Ø¨Ø§Ù„Ø±ÙˆØ¨ÙˆØªØ§Øª ÙˆØ§Ù„Ø£ØªÙ…ØªØ© ÙˆØ§Ù„Ø£Ù†Ø¸Ù…Ø© Ø§Ù„Ù…Ø¶Ù…Ù†Ø© ÙˆØªØ·ÙˆÙŠØ± Ù…ÙˆØ§Ù‚Ø¹ ÙˆÙˆØ±Ø¯Ø¨Ø±ÙŠØ³.',
    skip: 'Ø§Ù†ØªÙ‚Ù„ Ø¥Ù„Ù‰ Ø§Ù„Ù…Ø­ØªÙˆÙ‰', navAbout: 'Ù†Ø¨Ø°Ø© Ø¹Ù†ÙŠ', navProjects: 'Ø§Ù„Ù…Ø´Ø§Ø±ÙŠØ¹', navWeb: 'ØªØ·ÙˆÙŠØ± Ø§Ù„ÙˆÙŠØ¨', navSkills: 'Ø§Ù„Ù…Ù‡Ø§Ø±Ø§Øª', navContact: 'ØªÙˆØ§ØµÙ„ Ù…Ø¹ÙŠ',
    downloadCV: 'ØªØ­Ù…ÙŠÙ„ Ø§Ù„Ø³ÙŠØ±Ø© Ø§Ù„Ø°Ø§ØªÙŠØ©', emailSocial: 'Ø§Ù„Ø¨Ø±ÙŠØ¯ Ø§Ù„Ø¥Ù„ÙƒØªØ±ÙˆÙ†ÙŠ â†—', accuracyPill: 'Ø¯Ù‚Ø© 92%', skillMicrocontrollers: 'Ø§Ù„Ù…ØªØ­ÙƒÙ…Ø§Øª Ø§Ù„Ø¯Ù‚ÙŠÙ‚Ø©', skillSensors: 'Ø§Ù„Ø­Ø³Ø§Ø³Ø§Øª ÙˆØ§Ù„Ù…Ø´ØºÙ‘Ù„Ø§Øª', skillComputerVision: 'Ø§Ù„Ø±Ø¤ÙŠØ© Ø§Ù„Ø­Ø§Ø³ÙˆØ¨ÙŠØ©', skillHardwareTroubleshooting: 'ØªØ´Ø®ÙŠØµ Ø£Ø¹Ø·Ø§Ù„ Ø§Ù„Ø£Ø¬Ù‡Ø²Ø©', skillPLC: 'Ø¨Ø±Ù…Ø¬Ø© Ø§Ù„Ù…ØªØ­ÙƒÙ…Ø§Øª Ø§Ù„Ù…Ù†Ø·Ù‚ÙŠØ© <bdi lang="en">PLC</bdi>', skillFuzzyLogic: 'Ø§Ù„Ù…Ù†Ø·Ù‚ Ø§Ù„Ø¶Ø¨Ø§Ø¨ÙŠ', skillPID: 'Ø§Ù„ØªØ­ÙƒÙ… <bdi lang="en">PID</bdi>', logoAlt: 'Ø´Ø¹Ø§Ø± AY', menu: 'Ø§Ù„Ù‚Ø§Ø¦Ù…Ø©', close: 'Ø¥ØºÙ„Ø§Ù‚', openToWork: '<span class="status-dot"></span> Ù…ØªØ§Ø­ Ù„Ù„ÙØ±Øµ Ø§Ù„ÙˆØ¸ÙŠÙÙŠØ© Ù„Ù„Ù…Ø¨ØªØ¯Ø¦ÙŠÙ†', hello: 'Ù…Ø±Ø­Ø¨Ø§Ù‹ØŒ Ø£Ù†Ø§', heroRole: 'Ø®Ø±ÙŠØ¬ Ù‡Ù†Ø¯Ø³Ø© Ø§Ù„Ù…ÙŠÙƒØ§ØªØ±ÙˆÙ†ÙŠÙƒ',
    heroTags: 'Ø§Ù„Ø±ÙˆØ¨ÙˆØªØ§Øª <span>Â·</span> Ø§Ù„Ø£ØªÙ…ØªØ© <span>Â·</span> Ø§Ù„Ø£Ù†Ø¸Ù…Ø© Ø§Ù„Ù…Ø¶Ù…Ù†Ø© <span>Â·</span> ØªØ·ÙˆÙŠØ± Ø§Ù„ÙˆÙŠØ¨',
    heroDescription: 'Ø£Ø·ÙˆÙ‘Ø± Ø­Ù„ÙˆÙ„Ø§Ù‹ Ø¹Ù…Ù„ÙŠØ© ØªØ¬Ù…Ø¹ Ø¨ÙŠÙ† Ø§Ù„Ø£Ø¬Ù‡Ø²Ø© ÙˆØ§Ù„Ø¨Ø±Ù…Ø¬ÙŠØ§Øª ÙˆØ§Ù„Ø£Ù†Ø¸Ù…Ø© Ø§Ù„Ø°ÙƒÙŠØ©ØŒ Ø¨Ø¯Ø¡Ø§Ù‹ Ù…Ù† Ù…Ø´Ø§Ø±ÙŠØ¹ Ø§Ù„Ø±ÙˆØ¨ÙˆØªØ§Øª ÙˆØµÙˆÙ„Ø§Ù‹ Ø¥Ù„Ù‰ Ù…ÙˆØ§Ù‚Ø¹ ÙˆÙˆØ±Ø¯Ø¨Ø±ÙŠØ³.',
    exploreProjects: 'Ø§Ø³ØªÙƒØ´Ù Ù…Ø´Ø§Ø±ÙŠØ¹ÙŠ <span aria-hidden="true">â†—</span>', profileStatus: '<span class="status-dot"></span> Ù…Ù‡Ù†Ø¯Ø³ Ù…ÙŠÙƒØ§ØªØ±ÙˆÙ†ÙŠÙƒ', currentFocus: 'Ù…Ø¬Ø§Ù„Ø§Øª Ø§Ù„ØªØ±ÙƒÙŠØ² Ø§Ù„Ø­Ø§Ù„ÙŠØ©', focusHeading: 'Ø£Ø­ÙˆÙ‘Ù„ Ø§Ù„Ø£ÙÙƒØ§Ø± Ø¥Ù„Ù‰ Ø£Ù†Ø¸Ù…Ø© Ø¹Ù…Ù„ÙŠØ©.',
    focusOne: '<span class="focus-icon">01</span><span>Ø§Ù„Ø±ÙˆØ¨ÙˆØªØ§Øª ÙˆØ§Ù„Ø±Ø¤ÙŠØ© Ø§Ù„Ø­Ø§Ø³ÙˆØ¨ÙŠØ©</span>', focusTwo: '<span class="focus-icon">02</span><span>Ø£Ù†Ø¸Ù…Ø© Ø§Ù„ØªØ­ÙƒÙ… ÙˆØ§Ù„Ø£ØªÙ…ØªØ© Ø§Ù„ØµÙ†Ø§Ø¹ÙŠØ©</span>', focusThree: '<span class="focus-icon">03</span><span>Ù…ÙˆØ§Ù‚Ø¹ Ù…Ø¨Ù†ÙŠØ© Ø¨Ø§Ø³ØªØ®Ø¯Ø§Ù… ÙˆÙˆØ±Ø¯Ø¨Ø±ÙŠØ³</span>',
    heroFooter: '<span>Ø§Ù„Ù„Ø§Ø°Ù‚ÙŠØ©ØŒ Ø³ÙˆØ±ÙŠØ§</span><span>Ø§Ù„Ù…ÙŠÙƒØ§ØªØ±ÙˆÙ†ÙŠÙƒ Â· Ø§Ù„ÙˆÙŠØ¨</span>', proofOne: 'Ø¯Ù‚Ø© Ø§Ù„ØªØ¹Ø±Ù‘Ù Ø¹Ù„Ù‰ Ø§Ù„ÙˆØ¬ÙˆÙ‡<br>ÙÙŠ Ù…Ø´Ø±ÙˆØ¹ Ø§Ù„ØªØ®Ø±Ø¬', proofTwo: 'Ù…Ø´Ø§Ø±ÙŠØ¹ Ø±ÙˆØ¨ÙˆØªØ§Øª<br>Ø£ÙÙ†Ø¬Ø²Øª Ø®Ù„Ø§Ù„ Ø§Ù„Ø¯Ø±Ø§Ø³Ø©', proofThree: 'Ø­Ø§Ø³ÙˆØ¨ ØªÙ… Ø¥ØµÙ„Ø§Ø­Ù‡<br>Ø¶Ù…Ù† Ø§Ù„Ø¯Ø¹Ù… Ø§Ù„ÙÙ†ÙŠ', proofFour: 'Ù…ÙˆÙ‚Ø¹Ø§ ÙˆÙˆØ±Ø¯Ø¨Ø±ÙŠØ³<br>ØªÙ… ØªØ³Ù„ÙŠÙ…Ù‡Ù…Ø§',
    aboutEyebrow: 'Ù†Ø¨Ø°Ø© Ù…Ø®ØªØµØ±Ø© Ø¹Ù†ÙŠ', aboutHeading: 'ÙØ¶ÙˆÙ„ÙŠ Ø¨Ø·Ø¨ÙŠØ¹ØªÙŠ.<br><span class="gradient-text">Ø¹Ù…Ù„ÙŠ ÙÙŠ ØªØµÙ…ÙŠÙ… Ø§Ù„Ø­Ù„ÙˆÙ„.</span>', aboutLead: 'Ø£Ù†Ø§ Ø®Ø±ÙŠØ¬ Ù‡Ù†Ø¯Ø³Ø© Ø§Ù„Ù…ÙŠÙƒØ§ØªØ±ÙˆÙ†ÙŠÙƒ Ù…Ù† Ø¬Ø§Ù…Ø¹Ø© Ø§Ù„Ù„Ø§Ø°Ù‚ÙŠØ©ØŒ ÙˆØ£Ù‡ØªÙ… Ø¨Ø§Ù„Ø±ÙˆØ¨ÙˆØªØ§Øª ÙˆØ£Ù†Ø¸Ù…Ø© Ø§Ù„ØªØ­ÙƒÙ… ÙˆØªØ·ÙˆÙŠØ± Ø§Ù„Ø£Ù†Ø¸Ù…Ø© Ø§Ù„Ù…Ø¶Ù…Ù†Ø© ÙˆØ§Ù„Ø£ØªÙ…ØªØ©.',
    aboutDetail: 'Ø¬Ù…Ø¹Øª Ù…Ø´Ø§Ø±ÙŠØ¹ÙŠ Ø§Ù„Ø£ÙƒØ§Ø¯ÙŠÙ…ÙŠØ© Ø¨ÙŠÙ† <bdi lang="en">ESP32-CAM</bdi> ÙˆØ§Ù„Ø±Ø¤ÙŠØ© Ø§Ù„Ø­Ø§Ø³ÙˆØ¨ÙŠØ© ÙˆÙ†Ø¸Ø§Ù… ØªØ­Ø¯ÙŠØ¯ Ø§Ù„Ù…ÙˆØ§Ù‚Ø¹ <bdi lang="en">GPS</bdi> ÙˆØªÙ‚Ù†ÙŠØ© <bdi lang="en">RFID</bdi> ÙˆÙ…Ù†Ø·Ù‚ Ø§Ù„ØªØ­ÙƒÙ…. ÙˆØ¥Ù„Ù‰ Ø¬Ø§Ù†Ø¨ Ø§Ù„Ù‡Ù†Ø¯Ø³Ø©ØŒ Ù„Ø¯ÙŠ Ø®Ø¨Ø±Ø© ÙÙŠ ØªØ·ÙˆÙŠØ± Ù…ÙˆØ§Ù‚Ø¹ ÙˆÙˆØ±Ø¯Ø¨Ø±ÙŠØ³ ÙˆØ£Ø³ØªÙ…ØªØ¹ Ø¨ØªØµÙ…ÙŠÙ… ØªØ¬Ø§Ø±Ø¨ Ø±Ù‚Ù…ÙŠØ© ÙˆØ§Ø¶Ø­Ø© ÙˆÙ…ÙÙŠØ¯Ø©.',
    educationDegree: 'Ø¨ÙƒØ§Ù„ÙˆØ±ÙŠÙˆØ³ ÙÙŠ Ø§Ù„Ù‡Ù†Ø¯Ø³Ø© Ø§Ù„ÙƒÙ‡Ø±Ø¨Ø§Ø¦ÙŠØ© ÙˆØ§Ù„Ù…ÙŠÙƒØ§Ù†ÙŠÙƒÙŠØ©', educationMajor: 'Ø§Ø®ØªØµØ§Øµ Ù‡Ù†Ø¯Ø³Ø© Ø§Ù„Ù…ÙŠÙƒØ§ØªØ±ÙˆÙ†ÙŠÙƒ Â· Ø¬Ø§Ù…Ø¹Ø© Ø§Ù„Ù„Ø§Ø°Ù‚ÙŠØ©', educationDate: 'Ø£ÙƒØªÙˆØ¨Ø± 2021 - ÙŠÙˆÙ†ÙŠÙˆ 2026', wordpressDegree: 'ØªØ·ÙˆÙŠØ± Ù…ÙˆØ§Ù‚Ø¹ ÙˆÙˆØ±Ø¯Ø¨Ø±ÙŠØ³', wordpressMajor: 'Ù…Ø¹Ø³ÙƒØ± Ø¯ÙˆÙ„Ø§Ù†ÙŠ Ø§Ù„ØªØ¯Ø±ÙŠØ¨ÙŠ Â· <bdi lang="en">WordPress</bdi>ØŒ <bdi lang="en">Elementor</bdi>ØŒ <bdi lang="en">WooCommerce</bdi>ØŒ <bdi lang="en">ACF</bdi>ØŒ <bdi lang="en">CSS</bdi>', wordpressDate: 'Ø³Ø¨ØªÙ…Ø¨Ø± 2026 - Ø¯ÙŠØ³Ù…Ø¨Ø± 2026',
    engineeringEyebrow: 'Ø§Ù„Ù…Ø´Ø§Ø±ÙŠØ¹ Ø§Ù„Ù‡Ù†Ø¯Ø³ÙŠØ©', projectsHeading: 'Ù…Ø´Ø§Ø±ÙŠØ¹ <span class="gradient-text">ØªØ­ÙˆÙ‘Ù„ Ø§Ù„Ø£ÙÙƒØ§Ø± Ø¥Ù„Ù‰ ÙˆØ§Ù‚Ø¹.</span>', projectsCount: 'Ù…Ø´Ø±ÙˆØ¹Ø§Ù† Ù…Ù…ÙŠØ²Ø§Ù†',
    attendanceLabel: 'Ø§Ù„Ø±ÙˆØ¨ÙˆØªØ§Øª / Ø§Ù„Ø±Ø¤ÙŠØ© Ø§Ù„Ø­Ø§Ø³ÙˆØ¨ÙŠØ©', attendanceMeta: '01 / Ù…Ø´Ø±ÙˆØ¹ Ø§Ù„ØªØ®Ø±Ø¬', attendanceTitle: 'Ø±ÙˆØ¨ÙˆØª ØªØªØ¨Ù‘Ø¹ Ø§Ù„Ø­Ø¶ÙˆØ±', attendanceDescription: 'Ø±ÙˆØ¨ÙˆØª Ø°Ø§ØªÙŠ Ø§Ù„Ø­Ø±ÙƒØ© Ø¨Ø£Ø±Ø¨Ø¹ Ø¹Ø¬Ù„Ø§Øª ÙŠØªØ¨Ø¹ Ù…Ø³Ø§Ø±Ø§Ù‹ Ù…Ø­Ø¯Ø¯Ø§Ù‹ Ø¨ÙŠÙ† Ø§Ù„Ù…ÙƒØ§ØªØ¨ØŒ ÙˆÙŠØªÙˆÙ‚Ù Ø¹Ù†Ø¯ ÙƒÙ„ Ù…ÙƒØªØ¨ Ù„Ù…Ø³Ø­ Ø§Ù„ÙˆØ¬ÙˆÙ‡ Ø¨Ø§Ø³ØªØ®Ø¯Ø§Ù… <bdi lang="en">ESP32-CAM</bdi> Ùˆ<bdi lang="en">OpenFace</bdi>ØŒ Ø«Ù… ÙŠØ³Ø¬Ù‘Ù„ Ø§Ù„Ø­Ø¶ÙˆØ± Ù…Ø¹ Ø§Ù„Ø·ÙˆØ§Ø¨Ø¹ Ø§Ù„Ø²Ù…Ù†ÙŠØ©.', attendanceDetails: 'ÙŠØ¹ØªÙ…Ø¯ Ø§Ù„Ù…Ø´Ø±ÙˆØ¹ Ø¹Ù„Ù‰ <bdi lang="en">Arduino Uno</bdi> Ù…Ø¹ Ø¯Ø±Ø¹ Ù‚ÙŠØ§Ø¯Ø© Ø§Ù„Ù…Ø­Ø±ÙƒØ§Øª <bdi lang="en">L298D</bdi> ÙˆØ­Ø³Ø§Ø³Ø§Øª ØªØªØ¨Ù‘Ø¹ Ø§Ù„Ø®Ø· <bdi lang="en">TCRT5000</bdi> ÙˆØ­Ø³Ø§Ø³ Ø§Ù„Ø¹ÙˆØ§Ø¦Ù‚ <bdi lang="en">HC-SR04</bdi>. ØªÙÙƒØªØ´Ù Ø§Ù„ÙˆØ¬ÙˆÙ‡ Ø¨Ø§Ø³ØªØ®Ø¯Ø§Ù… <bdi lang="en">SSD</bdi> ÙˆØªÙØ­ÙˆÙ‘Ù„ Ø¥Ù„Ù‰ Ù…ØªØ¬Ù‡Ø§Øª ØªÙ…Ø«ÙŠÙ„ Ø°Ø§Øª 128 Ø¨ÙØ¹Ø¯Ø§Ù‹ Ø¹Ø¨Ø± <bdi lang="en">OpenFace</bdi>ØŒ Ø«Ù… ØªÙØ·Ø§Ø¨Ù‚ Ø¨Ø§Ø³ØªØ®Ø¯Ø§Ù… Ø§Ù„ØªØ´Ø§Ø¨Ù‡ Ø§Ù„ÙƒÙˆÙ†ÙŠ Ù…Ø¹ Ù‚Ø§Ø¹Ø¯Ø© Ø¨ÙŠØ§Ù†Ø§Øª Ø§Ù„Ù…ÙˆØ¸ÙÙŠÙ† Ø¨ØµÙŠØºØ© <bdi lang="en">JSON</bdi>. ÙŠØ³ØªØ®Ø¯Ù… Ø§Ù„ØªÙ†Ù‚Ù‘Ù„ Ø§Ù„Ù…Ù†Ø·Ù‚ Ø§Ù„Ø¶Ø¨Ø§Ø¨ÙŠ ÙˆØ¹Ù„Ø§Ù…Ø§Øª ØªÙˆÙ‚Ù Ù…ØºÙ†Ø§Ø·ÙŠØ³ÙŠØ©ØŒ ÙˆØªØªÙŠØ­ ÙˆØ§Ø¬Ù‡Ø© <bdi lang="en">Tkinter</bdi> Ù„Ù„Ù…Ø³Ø¤ÙˆÙ„ÙŠÙ† Ø¥Ø¯Ø§Ø±Ø© Ø§Ù„Ù…Ù„ÙØ§Øª ÙˆÙ…Ø±Ø§Ø¬Ø¹Ø© Ø³Ø¬Ù„ Ø§Ù„Ø­Ø¶ÙˆØ±. Ø¨Ù„ØºØª Ø¯Ù‚Ø© Ø§Ù„ØªØ¹Ø±Ù‘Ù Ø§Ù„Ù…Ø®ØªØ¨Ø±Ø© 92% ÙÙŠ Ø¸Ø±ÙˆÙ Ø§Ù„Ø¥Ø¶Ø§Ø¡Ø© Ø§Ù„Ù…ÙƒØªØ¨ÙŠØ© Ø§Ù„Ù…Ø¹ØªØ§Ø¯Ø©.',
    deliveryLabel: 'Ø§Ù„Ø§Ø³ØªÙ‚Ù„Ø§Ù„ÙŠØ© / Ø§Ù„Ù…Ù„Ø§Ø­Ø©', deliveryMeta: '02 / Ø§Ù„Ø±ÙˆØ¨ÙˆØªØ§Øª', deliveryTitle: 'StoreBot â€” Ø±ÙˆØ¨ÙˆØª ØªÙˆØµÙŠÙ„ Ø¯Ø§Ø®Ù„ Ø§Ù„Ù…ØªØ§Ø¬Ø±', deliveryDescription: 'Ø±ÙˆØ¨ÙˆØª ØªÙˆØµÙŠÙ„ ÙÙŠ Ù…Ø±ÙƒØ² ØªØ¬Ø§Ø±ÙŠ ÙŠÙ†Ù‚Ù„ Ø§Ù„Ù…Ù†ØªØ¬Ø§Øª Ù…Ù† Ø§Ù„Ù…ØªØ¬Ø± Ø¥Ù„Ù‰ Ø§Ù„Ø¹Ù…ÙŠÙ„ØŒ ÙˆØªÙ†Ø³Ù‘Ù‚ Ø¹Ù…Ù„Ù‡ ØµÙØ­Ø© ÙˆÙŠØ¨ ÙˆÙ‚Ø§Ø¹Ø¯Ø© Ø¨ÙŠØ§Ù†Ø§ØªØŒ Ù…Ø¹ Ù…Ù„Ø§Ø­Ø© <bdi lang="en">GPS</bdi> ÙˆØªØ¬Ù†Ù‘Ø¨ Ù„Ù„Ø¹ÙˆØ§Ø¦Ù‚ ÙˆØ§Ù„ØªØ­ÙƒÙ… ÙÙŠ Ø§Ù„ÙˆØµÙˆÙ„ Ø¨Ø§Ø³ØªØ®Ø¯Ø§Ù… <bdi lang="en">RFID</bdi>.', deliveryDetails: 'ÙŠØªÙˆÙ„Ù‰ <bdi lang="en">ESP32</bdi> Ø§Ù„Ø§ØªØµØ§Ù„ ÙˆØ¥Ø±Ø³Ø§Ù„ Ø·Ù„Ø¨Ø§Øª Ø§Ù„Ø¹Ù…Ù„Ø§Ø¡ Ø¥Ù„Ù‰ <bdi lang="en">Arduino Mega</bdi>ØŒ Ø§Ù„Ø°ÙŠ ÙŠØªØ­ÙƒÙ… Ø¨Ø§Ù„Ù…Ø­Ø±ÙƒØ§Øª ÙˆÙŠÙ‚Ø±Ø£ Ø¨ÙŠØ§Ù†Ø§Øª Ø­Ø³Ø§Ø³Ø§Øª Ø§Ù„Ù…ÙˆØ¬Ø§Øª ÙÙˆÙ‚ Ø§Ù„ØµÙˆØªÙŠØ© ÙˆØ§Ù„Ù…ÙŠÙ„ ÙˆØ§Ù„Ù„Ù‡Ø¨ ÙˆÙ†Ø¸Ø§Ù… ØªØ­Ø¯ÙŠØ¯ Ø§Ù„Ù…ÙˆØ§Ù‚Ø¹ <bdi lang="en">Ublox NEO</bdi>. ØªÙØ¹ÙŠÙ‘Ù† ØµÙØ­Ø© ÙˆÙŠØ¨ ÙˆÙ‚Ø§Ø¹Ø¯Ø© Ø¨ÙŠØ§Ù†Ø§Øª Ø±ÙˆØ¨ÙˆØªØ§Ù‹ Ù…ØªØ§Ø­Ø§Ù‹ Ø£Ùˆ ØªØ·Ù„Ø¨ Ù…Ù† Ø§Ù„Ø¹Ù…ÙŠÙ„ Ø§Ù„Ø§Ù†ØªØ¸Ø§Ø± 30 Ø¯Ù‚ÙŠÙ‚Ø©ØŒ Ø¨ÙŠÙ†Ù…Ø§ ØªØªÙŠØ­ Ø¢Ù„ÙŠØ© <bdi lang="en">RFID</bdi> ÙˆÙ…Ø­Ø±Ùƒ Ù…Ø¤Ø§Ø²Ø± Ø§Ø³ØªÙ„Ø§Ù… Ø§Ù„Ù…Ø´ØªØ±ÙŠØ§Øª Ù„Ù„Ø¨Ø·Ø§Ù‚Ø§Øª Ø§Ù„Ù…ØµØ±Ù‘Ø­ Ø¨Ù‡Ø§ ÙÙ‚Ø·. ÙˆØªØªØ¶Ù…Ù† Ø§Ù„Ø±Ø¤ÙŠØ© Ø§Ù„Ù…Ø³ØªÙ‚Ø¨Ù„ÙŠØ© ØªØ·ÙˆÙŠØ± Ø§Ù„Ù…Ø´Ø±ÙˆØ¹ Ø¨Ø§Ø³ØªØ®Ø¯Ø§Ù… <bdi lang="en">Raspberry Pi</bdi> Ùˆ<bdi lang="en">ROS</bdi> ÙˆØ§Ù„Ø±Ø¤ÙŠØ© Ø§Ù„Ø­Ø§Ø³ÙˆØ¨ÙŠØ© ÙˆØ§Ù„Ø´Ø­Ù† Ø¨Ø§Ù„Ø·Ø§Ù‚Ø© Ø§Ù„Ø´Ù…Ø³ÙŠØ©.',
    projectOverview1: 'Ù†Ø¸Ø±Ø© Ø¹Ø§Ù…Ø© Ø¹Ù„Ù‰ Ø§Ù„Ù…Ø´Ø±ÙˆØ¹ <span class="project-details-icon" aria-hidden="true">ï¼‹</span>', projectOverview2: 'Ù†Ø¸Ø±Ø© Ø¹Ø§Ù…Ø© Ø¹Ù„Ù‰ Ø§Ù„Ù…Ø´Ø±ÙˆØ¹ <span class="project-details-icon" aria-hidden="true">ï¼‹</span>',
    projectOverview: 'Ù†Ø¸Ø±Ø© Ø¹Ø§Ù…Ø© Ø¹Ù„Ù‰ Ø§Ù„Ù…Ø´Ø±ÙˆØ¹ <span class="project-details-icon" aria-hidden="true">ï¼‹</span>',
    openRepoAria: 'ÙØªØ­ Ù…Ø³ØªÙˆØ¯Ø¹ {title} Ø¹Ù„Ù‰ GitHub',
    webEyebrow: 'Ø£Ø¹Ù…Ø§Ù„ÙŠ ÙÙŠ ØªØ·ÙˆÙŠØ± Ø§Ù„ÙˆÙŠØ¨', webHeading: 'Ù…Ø´Ø§Ø±ÙŠØ¹ <span class="gradient-text">Ø§Ù„ÙˆÙŠØ¨</span>', webDescription: 'Ù…ÙˆØ§Ù‚Ø¹ ÙˆØªØ¬Ø§Ø±Ø¨ Ø±Ù‚Ù…ÙŠØ© Ø·ÙÙˆÙ‘Ø±Øª Ø¨Ø§Ø³ØªØ®Ø¯Ø§Ù… ØªÙ‚Ù†ÙŠØ§Øª ÙˆÙŠØ¨ Ø­Ø¯ÙŠØ«Ø©.', webOverlay: 'Ù…Ø´Ø±ÙˆØ¹ ÙˆÙˆØ±Ø¯Ø¨Ø±ÙŠØ³', webCategory: 'ØªØ·ÙˆÙŠØ± Ø§Ù„Ù…ÙˆØ§Ù‚Ø¹',
    webRamitaTitle: 'Ø±Ø§Ù…ÙŠØªØ§ ØªÙˆØ±', webRamitaDescription: 'Ù…ÙˆÙ‚Ø¹ Ø³ÙŠØ§Ø­ÙŠ Ø·ÙÙˆÙ‘Ø± Ø¨Ø§Ø³ØªØ®Ø¯Ø§Ù… ÙˆÙˆØ±Ø¯Ø¨Ø±ÙŠØ³ØŒ ÙˆÙŠØ¶Ù… Ù‚ÙˆØ§Ù„Ø¨ Ù…Ø­ØªÙˆÙ‰ Ù‚Ø§Ø¨Ù„Ø© Ù„Ø¥Ø¹Ø§Ø¯Ø© Ø§Ù„Ø§Ø³ØªØ®Ø¯Ø§Ù… ÙˆØ£Ù‚Ø³Ø§Ù…Ø§Ù‹ Ø¯ÙŠÙ†Ø§Ù…ÙŠÙƒÙŠØ© Ù„Ù„Ø¯ÙˆØ±Ø§Øª ÙˆØ¢Ø±Ø§Ø¡ Ø§Ù„Ø¹Ù…Ù„Ø§Ø¡.', webRamitaAlt: 'Ù…Ø¹Ø§ÙŠÙ†Ø© Ù…ÙˆÙ‚Ø¹ Ø±Ø§Ù…ÙŠØªØ§ ØªÙˆØ±', webRamitaAria: 'ÙØªØ­ Ù…Ø³ØªÙˆØ¯Ø¹ Ø±Ø§Ù…ÙŠØªØ§ ØªÙˆØ± Ø¹Ù„Ù‰ GitHub',
    webApolloTitle: 'Ø£ÙƒØ§Ø¯ÙŠÙ…ÙŠØ© Ø£Ø¨ÙˆÙ„Ùˆ Ù„Ù„ØªØµÙˆÙŠØ± Ø§Ù„ÙÙˆØªÙˆØºØ±Ø§ÙÙŠ', webApolloDescription: 'Ù…Ù†ØµØ© Ù„ØªØ¹Ù„ÙŠÙ… Ø£Ø³Ø§Ø³ÙŠØ§Øª Ø§Ù„ØªØµÙˆÙŠØ± Ø§Ù„ÙÙˆØªÙˆØºØ±Ø§ÙÙŠ ÙˆØ£Ù‡Ù… Ø£Ø¯ÙˆØ§ØªÙ‡ØŒ ÙˆÙƒÙŠÙÙŠØ© Ø¥ØªÙ‚Ø§Ù†Ù‡ Ù„Ù„ÙˆØµÙˆÙ„ Ø¥Ù„Ù‰ Ù…Ø³ØªÙˆÙ‰ Ø§Ù„Ø§Ø­ØªØ±Ø§ÙØŒ ÙˆØªØªÙŠØ­ Ø£ÙŠØ¶Ø§Ù‹ Ø·Ù„Ø¨ Ø¥Ø¹Ø¯Ø§Ø¯Ø§Øª Ù…Ø³Ø¨Ù‚Ø© (<bdi lang="en">Presets</bdi>) Ù…Ø®ØµØµØ© Ù„ØªØµØ§Ù…ÙŠÙ…Ùƒ.', webApolloAlt: 'Ù…Ø¹Ø§ÙŠÙ†Ø© Ù…ÙˆÙ‚Ø¹ Ø£ÙƒØ§Ø¯ÙŠÙ…ÙŠØ© Ø£Ø¨ÙˆÙ„Ùˆ Ù„Ù„ØªØµÙˆÙŠØ± Ø§Ù„ÙÙˆØªÙˆØºØ±Ø§ÙÙŠ', webApolloAria: 'ÙØªØ­ Ù…Ø³ØªÙˆØ¯Ø¹ Ø£ÙƒØ§Ø¯ÙŠÙ…ÙŠØ© Ø£Ø¨ÙˆÙ„Ùˆ Ù„Ù„ØªØµÙˆÙŠØ± Ø§Ù„ÙÙˆØªÙˆØºØ±Ø§ÙÙŠ Ø¹Ù„Ù‰ GitHub',
    demoLink: 'Ø¹Ø±Ø¶ Ø§Ù„Ø¹Ø±Ø¶ Ø§Ù„ØªØ¬Ø±ÙŠØ¨ÙŠ <span aria-hidden="true">â†—</span>', githubLink: '<bdi lang="en">GitHub</bdi> <span aria-hidden="true">â†—</span>', switchToArabic: 'Ø§Ù„ØªØ¨Ø¯ÙŠÙ„ Ø¥Ù„Ù‰ Ø§Ù„Ø¹Ø±Ø¨ÙŠØ©', switchToEnglish: 'Ø§Ù„ØªØ¨Ø¯ÙŠÙ„ Ø¥Ù„Ù‰ Ø§Ù„Ø¥Ù†Ø¬Ù„ÙŠØ²ÙŠØ©',
    skillsEyebrow: 'Ù…Ø¬Ù…ÙˆØ¹Ø© Ø§Ù„Ø£Ø¯ÙˆØ§Øª', skillsHeading: 'Ø§Ù„Ù…Ù‡Ø§Ø±Ø§Øª Ø§Ù„ØªÙŠ <span class="gradient-text">Ø£Ù‚Ø¯Ù‘Ù…Ù‡Ø§.</span>', skillOne: 'Ø§Ù„Ø¨Ø±Ù…Ø¬Ø© ÙˆØ§Ù„Ø£Ù†Ø¸Ù…Ø© Ø§Ù„Ù…Ø¶Ù…Ù†Ø©', skillTwo: 'Ø§Ù„Ø±ÙˆØ¨ÙˆØªØ§Øª ÙˆØ§Ù„Ø£ØªÙ…ØªØ©', skillThree: 'Ø§Ù„Ø°ÙƒØ§Ø¡ Ø§Ù„Ø§ØµØ·Ù†Ø§Ø¹ÙŠ ÙˆØ§Ù„Ø±Ø¤ÙŠØ© Ø§Ù„Ø­Ø§Ø³ÙˆØ¨ÙŠØ©', skillFour: 'Ø§Ù„ÙˆÙŠØ¨ ÙˆØ§Ù„Ø£Ø¯ÙˆØ§Øª Ø§Ù„ØªÙ‚Ù†ÙŠØ©',
    contactEyebrow: 'Ù‡Ù„ Ù„Ø¯ÙŠÙƒ ÙØ±ØµØ© Ø¹Ù…Ù„ Ø£Ùˆ Ù…Ø´Ø±ÙˆØ¹ØŸ', contactHeading: 'Ù„Ù†Ø¨Ù†Ù Ø´ÙŠØ¦Ø§Ù‹<br><span class="gradient-text">ÙŠØ¹Ù…Ù„ Ø¨ÙƒÙØ§Ø¡Ø©.</span>', contactDescription: 'Ø£Ù‡ØªÙ… Ø¨Ø§Ù„ÙØ±Øµ Ø§Ù„ÙˆØ¸ÙŠÙÙŠØ© Ù„Ù„Ù…Ø¨ØªØ¯Ø¦ÙŠÙ† ÙÙŠ Ø§Ù„Ø±ÙˆØ¨ÙˆØªØ§Øª ÙˆØ£Ù†Ø¸Ù…Ø© Ø§Ù„ØªØ­ÙƒÙ… ÙˆØ§Ù„Ø£ØªÙ…ØªØ©ØŒ Ø¥Ø¶Ø§ÙØ© Ø¥Ù„Ù‰ Ù…Ø´Ø§Ø±ÙŠØ¹ ØªØ·ÙˆÙŠØ± Ø§Ù„ÙˆÙŠØ¨ Ø°Ø§Øª Ø§Ù„ØµÙ„Ø©.', emailMe: 'Ø±Ø§Ø³Ù„Ù†ÙŠ Ø¹Ø¨Ø± Ø§Ù„Ø¨Ø±ÙŠØ¯ <span aria-hidden="true">â†—</span>', footerTagline: 'ØªØµÙ…ÙŠÙ… ÙŠØ±Ø¨Ø· Ø§Ù„Ù‡Ù†Ø¯Ø³Ø© Ø¨Ø§Ù„Ø¹Ø§Ù„Ù… Ø§Ù„Ø±Ù‚Ù…ÙŠ.', backToTop: 'Ø§Ù„Ø¹ÙˆØ¯Ø© Ø¥Ù„Ù‰ Ø§Ù„Ø£Ø¹Ù„Ù‰ â†‘',
    signalCaption: 'ÙƒÙŠÙ Ø£Ø¨Ù†ÙŠ Ø£Ø¹Ù…Ø§Ù„ÙŠ', signalOne: 'Ø§Ù„Ø­Ø³Ø§Ø³Ø§Øª ÙˆØ§Ù„Ù…ØªØ­ÙƒÙ…Ø§Øª Ø§Ù„Ø¯Ù‚ÙŠÙ‚Ø©', signalTwo: 'Ø§Ù„Ø±Ø¤ÙŠØ© ÙˆÙ…Ù†Ø·Ù‚ Ø§Ù„ØªØ­ÙƒÙ…', signalThree: 'Ø§Ù„ÙˆØ§Ø¬Ù‡Ø§Øª ÙˆØ§Ù„ÙˆÙŠØ¨', signalPathAria: 'Ù…Ù† Ø§Ù„Ø­Ø³Ø§Ø³Ø§Øª Ø¥Ù„Ù‰ Ø§Ù„ÙˆØ§Ø¬Ù‡Ø§Øª',
    archCaption: 'Ø¨Ù†ÙŠØ© Ø§Ù„Ù†Ø¸Ø§Ù…',
    journeyEyebrow: 'Ø§Ù„Ø®Ù„ÙÙŠØ©', journeyHeading: 'Ø§Ù„ØªØ¹Ù„ÙŠÙ… ÙˆØ§Ù„ØªØ¯Ø±ÙŠØ¨ <span class="gradient-text">ÙÙŠ Ù„Ù…Ø­Ø©.</span>', journeyOneDate: 'Ø£ÙƒØªÙˆØ¨Ø± 2021 - ÙŠÙˆÙ†ÙŠÙˆ 2026', journeyOneTitle: 'Ø¨ÙƒØ§Ù„ÙˆØ±ÙŠÙˆØ³ ÙÙŠ Ø§Ù„Ù‡Ù†Ø¯Ø³Ø© Ø§Ù„ÙƒÙ‡Ø±Ø¨Ø§Ø¦ÙŠØ© ÙˆØ§Ù„Ù…ÙŠÙƒØ§Ù†ÙŠÙƒÙŠØ©', journeyOneDetail: 'Ø§Ø®ØªØµØ§Øµ Ù‡Ù†Ø¯Ø³Ø© Ø§Ù„Ù…ÙŠÙƒØ§ØªØ±ÙˆÙ†ÙŠÙƒ Â· Ø¬Ø§Ù…Ø¹Ø© Ø§Ù„Ù„Ø§Ø°Ù‚ÙŠØ©', journeyTwoDate: 'Ø®Ù„Ø§Ù„ Ø§Ù„Ø¯Ø±Ø§Ø³Ø©', journeyTwoTitle: 'Ù…Ø´Ø§Ø±ÙŠØ¹ Ø§Ù„Ø±ÙˆØ¨ÙˆØªØ§Øª', journeyTwoDetail: 'Ø±ÙˆØ¨ÙˆØª ØªØªØ¨Ù‘Ø¹ Ø§Ù„Ø­Ø¶ÙˆØ± (Ù…Ø´Ø±ÙˆØ¹ Ø§Ù„ØªØ®Ø±Ø¬) ÙˆØ±ÙˆØ¨ÙˆØª Ø§Ù„ØªÙˆØµÙŠÙ„ <bdi lang="en">StoreBot</bdi>', journeyThreeDate: 'Ø³Ø¨ØªÙ…Ø¨Ø± 2026 - Ø¯ÙŠØ³Ù…Ø¨Ø± 2026', journeyThreeTitle: 'ØªØ·ÙˆÙŠØ± Ù…ÙˆØ§Ù‚Ø¹ ÙˆÙˆØ±Ø¯Ø¨Ø±ÙŠØ³', journeyThreeDetail: 'Ù…Ø¹Ø³ÙƒØ± Ø¯ÙˆÙ„Ø§Ù†ÙŠ Ø§Ù„ØªØ¯Ø±ÙŠØ¨ÙŠ Â· <bdi lang="en">WordPress</bdi>ØŒ <bdi lang="en">Elementor</bdi>ØŒ <bdi lang="en">WooCommerce</bdi>ØŒ <bdi lang="en">ACF</bdi>ØŒ <bdi lang="en">CSS</bdi>',
    copyEmail: 'Ù†Ø³Ø® Ø§Ù„Ø¨Ø±ÙŠØ¯ Ø§Ù„Ø¥Ù„ÙƒØªØ±ÙˆÙ†ÙŠ', copied: 'ØªÙ… Ù†Ø³Ø® Ø§Ù„Ø¨Ø±ÙŠØ¯ Ø§Ù„Ø¥Ù„ÙƒØªØ±ÙˆÙ†ÙŠ âœ“',
    mainNavigation: 'Ø§Ù„ØªÙ†Ù‚Ù‘Ù„ Ø§Ù„Ø±Ø¦ÙŠØ³ÙŠ', brandHome: 'Ø§Ù„ØµÙØ­Ø© Ø§Ù„Ø±Ø¦ÙŠØ³ÙŠØ© Ù„Ø£Ø­Ù…Ø¯ ÙŠØ§Ù…Ù† Ø±Ø¶ÙˆØ§Ù†', professionalFocus: 'Ù…Ø¬Ø§Ù„Ø§Øª Ø§Ù„ØªØ±ÙƒÙŠØ² Ø§Ù„Ù…Ù‡Ù†ÙŠ', profileAlt: 'Ø£Ø­Ù…Ø¯ ÙŠØ§Ù…Ù† Ø±Ø¶ÙˆØ§Ù†', attendanceAlt: 'Ù…Ø´Ø±ÙˆØ¹ Ø±ÙˆØ¨ÙˆØª ØªØªØ¨Ù‘Ø¹ Ø§Ù„Ø­Ø¶ÙˆØ±', deliveryAlt: 'Ù…Ø´Ø±ÙˆØ¹ Ø±ÙˆØ¨ÙˆØª Ø§Ù„ØªÙˆØµÙŠÙ„ StoreBot'
  }
};

const languageToggle = document.querySelector('#language-toggle');
const LANGUAGE_STORAGE_KEY = 'portfolio-language';
let currentLanguage = 'en';
let portfolioData = null;
const openOverviewIds = new Set();
const DATA_URL = 'data/portfolio.json';
const DEFAULT_TYPES = [
  { id: 'engineering', label: { en: 'Engineering', ar: 'Ù‡Ù†Ø¯Ø³Ø©' }, layout: 'engineering', builtin: 'projects' },
  { id: 'web', label: { en: 'Web', ar: 'ÙˆÙŠØ¨' }, layout: 'web', builtin: 'web' }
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
  document.title = t.metaTitle;
  setMeta('meta[name="description"]', t.metaDescription);
  setMeta('meta[property="og:title"]', t.metaTitle);
  setMeta('meta[property="og:description"]', t.metaDescription);
  setMeta('meta[name="twitter:title"]', t.metaTitle);
  setMeta('meta[name="twitter:description"]', t.metaDescription);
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
    link.innerHTML = `${t.downloadCV} <span aria-hidden="true">â†“</span>`;
  });
  if (languageToggle) {
    languageToggle.textContent = language === 'en' ? 'Ø§Ù„Ø¹Ø±Ø¨ÙŠØ©' : 'English';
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
    note.textContent = count === 0 ? 'Ù„Ø§ Ù…Ø´Ø§Ø±ÙŠØ¹ Ù…Ù…ÙŠØ²Ø©' : count === 1 ? 'Ù…Ø´Ø±ÙˆØ¹ Ù…Ù…ÙŠØ²' : count === 2 ? 'Ù…Ø´Ø±ÙˆØ¹Ø§Ù† Ù…Ù…ÙŠØ²Ø§Ù†' : count >= 3 && count <= 10 ? `${count} Ù…Ø´Ø§Ø±ÙŠØ¹ Ù…Ù…ÙŠØ²Ø©` : `${count} Ù…Ø´Ø±ÙˆØ¹Ø§Ù‹ Ù…Ù…ÙŠØ²Ø§Ù‹`;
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
          }).join('<span aria-hidden="t­r‡^ÑÉÕ”ˆ±…ÍÌô‰…É µ…ÉÉ½ÜˆûŠHğ½ÍÁ…¸øœ¥ôğ½‘¥Øù€¤¹©½¥¸ œœ¥ô(€€€€€€€€ğ½™¥ÕÉ”ù€€è€œœì(€½¹ÍĞ‘•Ñ…¥±Í!Ñµ°€ô‘•Ñ…¥±Ì€ü€(€€€€€€€€ñ‘¥Ø±…ÍÌô‰ÁÉ½©•Ğµ‘•Ñ…¥±Ìˆø(€€€€€€€€€€ñ‰ÕÑÑ½¸…É¥„µ½¹ÑÉ½±Ìôˆ‘íÁ…¹•±%‘ôˆ…É¥„µ•áÁ…¹‘•ôˆ‘í¥Í=Á•¹ôˆ±…ÍÌô‰ÁÉ½©•Ğµ‘•Ñ…¥±ÌµÑ½±”ˆÑåÁ”ô‰‰ÕÑÑ½¸ˆø‘íĞ¹ÁÉ½©•Ñ=Ù•ÉÙ¥•İôğ½‰ÕÑÑ½¸ø(€€€€€€€€€€ñ‘¥Ø±…ÍÌô‰ÁÉ½©•Ğµ‘•Ñ…¥±Ìµ‰½‘ä‘í¥Í=Á•¸€ü€œ¥Ìµ½Á•¸œ€è€œôˆ¥ôˆ‘íÁ…¹•±%‘ôˆø(€€€€€€€€€€€€ñÀø‘í™½Éµ…ÑQ•áĞ¡‘•Ñ…¥±Ì°±…¹Õ…”¥ôğ½Àø(€€€€€€€€€€ğ½‘¥Øø(€€€€€€€€ğ½‘¥Øù€€è€œœì(€½¹ÍĞ±¥¹­Í!Ñµ°€ô±¥¹­Ì€ü€(€€€€€€€€ñ‘¥Ø±…ÍÌô‰ÁÉ½©•Ğµ±¥¹­Ìˆø‘í±¥¹­Íôğ½‘¥Øù€€è€œœì(€É•ÑÕÉ¸€ñ…ÉÑ¥±”±…ÍÌô‰ÁÉ½©•Ğµ…Éˆø(€€€€€€€€ñ‘¥Ø±…ÍÌô‰ÁÉ½©•ĞµÙ¥ÍÕ…°ˆø(€€€€€€€€€€ñ¥µœ…±Ğôˆ‘í•Í…Á•!Ñµ°¡¥µ…•±Ğ¥ôˆ±…ÍÌô‰ÁÉ½©•Ğµ¥µ…”ˆ‘•½‘¥¹œô‰…Íå¹Œˆ±½…‘¥¹œô‰±…éäˆÍÉŒôˆ‘í•Í…Á•!Ñµ°¡¥µ…”¥ôˆ¼ø(€€€€€€€€€€‘í±…‰•°€ü€ñÍÁ…¸±…ÍÌô‰Ù¥ÍÕ…°µ±…‰•°ˆø‘í™½Éµ…ÑQ•áĞ¡±…‰•°°±…¹Õ…”¥ôğ½ÍÁ…¸ù€€è€œô(€€€€€€€€ğ½‘¥Øø(€€€€€€€€ñ‘¥Ø±…ÍÌô‰ÁÉ½©•Ğµ‰½‘äˆø(€€€€€€€€€€ñ‘¥Ø±…ÍÌô‰ÁÉ½©•Ğµµ•Ñ„ˆø‘íµ•Ñ„€ü€ñÍÁ…¸ø‘í™½Éµ…ÑQ•áĞ¡µ•Ñ„°±…¹Õ…”¥ôğ½ÍÁ…¸ù€€è€œñÍÁ…¸øğ½ÍÁ…¸øô‘íÁ¥±°€ü€ñÍÁ…¸±…ÍÌô‰Á¥±°ˆø‘í™½Éµ…ÑQ•áĞ¡Á¥±°°±…¹Õ…”¥ôğ½ÍÁ…¸ù€€è€œôğ½‘¥Øø(€€€€€€€€€€ñ Ìø‘í™½Éµ…ÑQ•áĞ¡Ñ¥Ñ±”°±…¹Õ…”¥ôğ½ Ìø(€€€€€€€€€€ñÀø‘í™½Éµ…ÑQ•áĞ¡‘•ÍÉ¥ÁÑ¥½¸°±…¹Õ…”¥ôğ½Àø(€€€€€€€€€€‘íÉ•¹‘•ÉQ…Ì¡ÁÉ½©•Ğ¹Ñ…Ì°±…¹Õ…”¥ô‘í…É¡!Ñµ±ô‘í‘•Ñ…¥±Í!Ñµ±ô‘í±¥¹­Í!Ñµ±ô(€€€€€€€€ğ½‘¥Øø(€€€€€€ğ½…ÉÑ¥±”ù€ì)ô()™Õ¹Ñ¥½¸É•¹‘•É]•‰…É¡ÁÉ½©•Ğ°±…¹Õ…”¤ì(€½¹ÍĞĞ€ôÑÉ…¹Í±…Ñ¥½¹Ím±…¹Õ…•tì(€½¹ÍĞÑ¥Ñ±”€ôÁ¥­¥•±¡ÁÉ½©•Ğ¹Ñ¥Ñ±”°±…¹Õ…”¤ì(€½¹ÍĞ‘•ÍÉ¥ÁÑ¥½¸€ôÁ¥­¥•±¡ÁÉ½©•Ğ¹‘•ÍÉ¥ÁÑ¥½¸°±…¹Õ…”¤ì(€½¹ÍĞ‰…‘”€ôÁ¥­¥•±¡ÁÉ½©•Ğ¹‰…‘”°±…¹Õ…”¤ñğĞ¹İ•‰=Ù•É±…äì(€½¹ÍĞ…Ñ•½Éä€ôÁ¥­¥•±¡ÁÉ½©•Ğ¹…Ñ•½Éä°±…¹Õ…”¤ñğĞ¹İ•‰…Ñ•½Éäì(€½¹ÍĞ¥µ…”€ôÍ…™•UÉ°¡ÁÉ½©•Ğ¹¥µ…”ñğ€…ÍÍ•ÑÌ½¥µ…•Ì½½œµ¥µ…”¹©Áœœ°€…ÍÍ•ÑÌ½¥µ…•Ì½½œµ¥µ…”¹©Áœœ¤ì(€½¹ÍĞ¥µ…•±Ğ€ôÁ¥­¥•±¡ÁÉ½©•Ğ¹¥µ…•±Ğ°±…¹Õ…”¤ñğÑ¥Ñ±”ì(€½¹ÍĞ±¥¹­Ì€ôÉÉ…ä¹¥ÍÉÉ…ä¡ÁÉ½©•Ğ¹±¥¹­Ì¤€üÁÉ½©•Ğ¹±¥¹­Ì¹™¥±Ñ•È ¡±¥¹¬¤€ôø±¥¹¬€˜˜±¥¹¬¹ÕÉ°€˜˜Í…™•UÉ°¡±¥¹¬¹ÕÉ°¤¤€èmtì(€½¹ÍĞ¥Ñ¡Õˆ€ô±¥¹­Ì¹™¥¹ ¡±¥¹¬¤€ôø±¥¹¬¹ÑåÁ”€ôôô€¥Ñ¡Õˆœ¤ì(€½¹ÍĞ¥µ…•%¹¹•È€ô€ñ¥µœ…±Ğôˆ‘í•Í…Á•!Ñµ°¡¥µ…•±Ğ¥ôˆ‘•½‘¥¹œô‰…Íå¹Œˆ±½…‘¥¹œô‰±…éäˆÍÉŒôˆ‘í•Í…Á•!Ñµ°¡¥µ…”¥ôˆ¼ø‘í‰…‘”€ü€ñÍÁ…¸±…ÍÌô‰İ•ˆµÁÉ½©•Ğµ½Ù•É±…äˆø‘í™½Éµ…ÑQ•áĞ¡‰…‘”°±…¹Õ…”¥ôğ½ÍÁ…¸ù€€è€œõ€ì(€½¹ÍĞ¥Ñ¡Õ‰!É•˜€ô¥Ñ¡Õˆ€üÍ…™•UÉ°¡¥Ñ¡Õˆ¹ÕÉ°¤€è€œœì(€½¹ÍĞÙ¥ÍÕ…°€ô¥Ñ¡Õ‰!É•˜(€€€€ü€ñ„…É¥„µ±…‰•°ôˆ‘í•Í…Á•!Ñµ°¡Ğ¹½Á•¹I•Á½É¥„¹É•Á±…” íÑ¥Ñ±•ôœ°Ñ¥Ñ±”¤¥ôˆ±…ÍÌô‰İ•ˆµÁÉ½©•Ğµ¥µ…”ˆ¡É•˜ôˆ‘í•Í…Á•!Ñµ°¡¥Ñ¡Õ‰!É•˜¥ôˆÉ•°ô‰¹½½Á•¹•È¹½É•™•ÉÉ•ÈˆÑ…É•Ğô‰}‰±…¹¬ˆø‘í¥µ…•%¹¹•Éôğ½„ù€(€€€€è€ñ‘¥Ø±…ÍÌô‰İ•ˆµÁÉ½©•Ğµ¥µ…”ˆø‘í¥µ…•%¹¹•Éôğ½‘¥Øù€ì(€½¹ÍĞÑ…Ì€ôÉ•¹‘•ÉQ…Ì¡ÁÉ½©•Ğ¹Ñ…Ì°±…¹Õ…”¤¹É•Á±…” Ñ…œµ±¥ÍĞœ°€İ•ˆµÁÉ½©•ĞµÑ…Ìœ¤ì(€½¹ÍĞ±¥¹­Í!Ñµ°€ôÉ•¹‘•É1¥¹­Ì¡±¥¹­Ì°±…¹Õ…”¤ì(€É•ÑÕÉ¸€ñ…ÉÑ¥±”±…ÍÌô‰İ•ˆµÁÉ½©•Ğµ…Éˆø(€€€€€€€€‘íÙ¥ÍÕ…±ô(€€€€€€€€ñ‘¥Ø±…ÍÌô‰İ•ˆµÁÉ½©•Ğµ½¹Ñ•¹Ğˆø(€€€€€€€€€€‘í…Ñ•½Éä€ü€ñÍÁ…¸±…ÍÌô‰İ•ˆµÁÉ½©•Ğµ…Ñ•½Éäˆø‘í™½Éµ…ÑQ•áĞ¡…Ñ•½Éä°±…¹Õ…”¥ôğ½ÍÁ…¸ù€€è€œô(€€€€€€€€€€ñ Ìø‘í™½Éµ…ÑQ•áĞ¡Ñ¥Ñ±”°±…¹Õ…”¥ôğ½ Ìø(€€€€€€€€€€ñÀø‘í™½Éµ…ÑQ•áĞ¡‘•ÍÉ¥ÁÑ¥½¸°±…¹Õ…”¥ôğ½Àø(€€€€€€€€€€‘íÑ…Íô(€€€€€€€€€€‘í±¥¹­Í!Ñµ°€ü€ñ‘¥Ø±…ÍÌô‰İ•ˆµÁÉ½©•Ğµ±¥¹­Ìˆø‘í±¥¹­Í!Ñµ±ôğ½‘¥Øù€€è€œô(€€€€€€€€ğ½‘¥Øø(€€€€€€ğ½…ÉÑ¥±”ù€ì)ô()™Õ¹Ñ¥½¸É•¹‘•ÉM­¥±±A…¹•°¡É½ÕÀ°¥¹‘•à°±…¹Õ…”¤ì(€½¹ÍĞ¥Ñ•µÌ€ôÉÉ…ä¹¥ÍÉÉ…ä¡É½ÕÀ¹¥Ñ•µÌ¤€üÉ½ÕÀ¹¥Ñ•µÌ¹™¥±Ñ•È¡	½½±•…¸¤€èmtì(€É•ÑÕÉ¸€ñ‘¥Ø±…ÍÌô‰Í­¥±°µÁ…¹•°ˆøñÍÁ…¸±…ÍÌô‰Í­¥±°µ¹Õµ‰•Èˆø‘íMÑÉ¥¹œ¡¥¹‘•à€¬€Ä¤¹Á…‘MÑ…ÉĞ È°€œÀœ¥ôğ½ÍÁ…¸ø(€€€€€€€€ñ Ìø‘í™½Éµ…ÑQ•áĞ¡Á¥­¥•±¡É½ÕÀ¹Ñ¥Ñ±”°±…¹Õ…”¤°±…¹Õ…”¥ôğ½ Ìø(€€€€€€€€ñ‘¥Ø±…ÍÌô‰Í­¥±°µ¥Ñ•µÌˆø‘í¥Ñ•µÌ¹µ…À ¡¥Ñ•´¤€ôø€ñÍÁ…¸ø‘í™½Éµ…ÑQ•áĞ¡Á¥­¥•±¡¥Ñ•´°±…¹Õ…”¤°±…¹Õ…”¥ôğ½ÍÁ…¸ù€¤¹©½¥¸ œœ¥ôğ½‘¥Øø(€€€€€€ğ½‘¥Øù€ì)ô()™Õ¹Ñ¥½¸Á½ÉÑ™½±¥½QåÁ•Ì ¤ì(€½¹ÍĞÕÍÑ½´€ôÉÉ…ä¹¥ÍÉÉ…ä¡Á½ÉÑ™½±¥½…Ñ„€˜˜Á½ÉÑ™½±¥½…Ñ„¹ÑåÁ•Ì¤(€€€€üÁ½ÉÑ™½±¥½…Ñ„¹ÑåÁ•Ì¹™¥±Ñ•È ¡ÑåÁ”¤€ôøÑåÁ”€˜˜ÑåÁ”¹¥¤(€€€€èmtì(€½¹ÍĞÉ•ÍÕ±Ğ€ôÕÍÑ½´¹±•¹Ñ €üÕÍÑ½´¹Í±¥” ¤€èU1Q}QeAL¹Í±¥” ¤ì(€U1Q}QeAL¹™½É…  ¡™…±±‰…¬¤€ôøì(€€€¥˜€ …É•ÍÕ±Ğ¹Í½µ” ¡ÑåÁ”¤€ôøÑåÁ”¹¥€ôôô™…±±‰…¬¹¥ñğÑåÁ”¹‰Õ¥±Ñ¥¸€ôôô™…±±‰…¬¹‰Õ¥±Ñ¥¸¤¤ì(€€€€€É•ÍÕ±Ğ¹ÁÕÍ ¡™…±±‰…¬¤ì(€€€ô(€ô¤ì(€É•ÑÕÉ¸É•ÍÕ±Ğì)ô()™Õ¹Ñ¥½¸É•¹‘•ÉÕÍÑ½µQåÁ•M•Ñ¥½¹Ì¡ÁÉ½©•ÑÌ°ÑåÁ•Ì°±…¹Õ…”¤ì(€½¹ÍĞ½¹Ñ…¥¹•È€ô‘½Õµ•¹Ğ¹ÅÕ•ÉåM•±•Ñ½È œÕÍÑ½´µÑåÁ”µÍ•Ñ¥½¹Ìœ¤ì(€¥˜€ …½¹Ñ…¥¹•È¤É•ÑÕÉ¸ì(€½¹ÍĞÕÍÑ½´€ôÑåÁ•Ì¹™¥±Ñ•È ¡ÑåÁ”¤€ôøÑåÁ”¹‰Õ¥±Ñ¥¸€„ôô€ÁÉ½©•ÑÌœ€˜˜ÑåÁ”¹‰Õ¥±Ñ¥¸€„ôô€İ•ˆœ¤ì(€½¹Ñ…¥¹•È¹¥¹¹•É!Q50€ôÕÍÑ½´¹µ…À ¡ÑåÁ”¤€ôøì(€€€½¹ÍĞ¥Ñ•µÌ€ôÁÉ½©•ÑÌ¹™¥±Ñ•È ¡ÁÉ½©•Ğ¤€ôøÁÉ½©•Ğ€˜˜ÁÉ½©•Ğ¹­¥¹€ôôôÑåÁ”¹¥¤ì(€€€¥˜€ …¥Ñ•µÌ¹±•¹Ñ ¤É•ÑÕÉ¸€œœì(€€€½¹ÍĞ±…å½ÕĞ€ôÑåÁ”¹±…å½ÕĞ€ôôô€İ•ˆœ€ü€İ•ˆœ€è€•¹¥¹••É¥¹œœì(€€€½¹ÍĞ•å•‰É½Ü€ôÁ¥­¥•±¡ÑåÁ”¹•å•‰É½Ü°±…¹Õ…”¤ì(€€€½¹ÍĞ¡•…‘¥¹œ€ôÁ¥­¥•±¡ÑåÁ”¹¡•…‘¥¹œ°±…¹Õ…”¤ñğÁ¥­¥•±¡ÑåÁ”¹±…‰•°°±…¹Õ…”¤ñğÑåÁ”¹¥ì(€€€½¹ÍĞ‘•ÍÉ¥ÁÑ¥½¸€ôÁ¥­¥•±¡ÑåÁ”¹‘•ÍÉ¥ÁÑ¥½¸°±…¹Õ…”¤ì(€€€½¹ÍĞÉ¥‘±…ÍÌ€ô±…å½ÕĞ€ôôô€İ•ˆœ€ü€İ•ˆµÁÉ½©•ÑÌµÉ¥œ€è€ÁÉ½©•ĞµÉ¥œì(€€€½¹ÍĞ…É‘Ì€ô¥Ñ•µÌ¹µ…À ¡ÁÉ½©•Ğ¤€ôø€ (€€€€€±…å½ÕĞ€ôôô€İ•ˆœ€üÉ•¹‘•É]•‰…É¡ÁÉ½©•Ğ°±…¹Õ…”¤€èÉ•¹‘•É¹¥¹••É¥¹…É¡ÁÉ½©•Ğ°±…¹Õ…”¤(€€€€¤¤¹©½¥¸ œœ¤ì(€€€É•ÑÕÉ¸€ñÍ•Ñ¥½¸±…ÍÌô‰Í•Ñ¥½¸½¹Ñ…¥¹•ÈÕÍÑ½´µÑåÁ”µÍ•Ñ¥½¸ˆ¥ô‰ÑåÁ”´‘íÍ…™•%¡ÑåÁ”¹¥°€ÑåÁ”œ¥ôˆ‘…Ñ„µÁÉ½©•ĞµÑåÁ”ôˆ‘í•Í…Á•!Ñµ°¡ÑåÁ”¹¥¥ôˆø(€€€€€€ñ‘¥Ø±…ÍÌô‰Í•Ñ¥½¸µ¡•…‘¥¹œˆø(€€€€€€€€‘í•å•‰É½Ü€ü€ñÀ±…ÍÌô‰•å•‰É½Üˆø‘í™½Éµ…ÑQ•áĞ¡•å•‰É½Ü°±…¹Õ…”¥ôğ½Àù€€è€œô(€€€€€€€€ñ Èø‘í™½Éµ…ÑQ•áĞ¡¡•…‘¥¹œ°±…¹Õ…”¥ôğ½ Èø(€€€€€€€€‘í‘•ÍÉ¥ÁÑ¥½¸€ü€ñÀ±…ÍÌô‰Í•Ñ¥½¸µ‘•ÍÉ¥ÁÑ¥½¸ˆø‘í™½Éµ…ÑQ•áĞ¡‘•ÍÉ¥ÁÑ¥½¸°±…¹Õ…”¥ôğ½Àù€€è€œô(€€€€€€ğ½‘¥Øø(€€€€€€ñ‘¥Ø±…ÍÌôˆ‘íÉ¥‘±…ÍÍôˆø‘í…É‘Íôğ½‘¥Øø(€€€€ğ½Í•Ñ¥½¸ù€ì(€ô¤¹©½¥¸ œœ¤ì)ô()™Õ¹Ñ¥½¸É•¹‘•ÉA½ÉÑ™½±¥¼ ¤ì(€¥˜€ …Á½ÉÑ™½±¥½…Ñ„¤É•ÑÕÉ¸ì(€½¹ÍĞ±…¹Õ…”€ôÕÉÉ•¹Ñ1…¹Õ…”ì(€½¹ÍĞÁÉ½©•ÑÌ€ôÉÉ…ä¹¥ÍÉÉ…ä¡Á½ÉÑ™½±¥½…Ñ„¹ÁÉ½©•ÑÌ¤€üÁ½ÉÑ™½±¥½…Ñ„¹ÁÉ½©•ÑÌ€èmtì(€½¹ÍĞÑåÁ•Ì€ôÁ½ÉÑ™½±¥½QåÁ•Ì ¤ì(€½¹ÍĞ•¹¥¹••É¥¹QåÁ”€ôÑåÁ•Ì¹™¥¹ ¡ÑåÁ”¤€ôøÑåÁ”¹‰Õ¥±Ñ¥¸€ôôô€ÁÉ½©•ÑÌœñğÑåÁ”¹¥€ôôô€•¹¥¹••É¥¹œœ¤ñğU1Q}QeAMlÁtì(€½¹ÍĞİ•‰QåÁ”€ôÑåÁ•Ì¹™¥¹ ¡ÑåÁ”¤€ôøÑåÁ”¹‰Õ¥±Ñ¥¸€ôôô€İ•ˆœñğÑåÁ”¹¥€ôôô€İ•ˆœ¤ñğU1Q}QeAMlÅtì(€½¹ÍĞ•¹¥¹••É¥¹œ€ôÁÉ½©•ÑÌ¹™¥±Ñ•È ¡ÁÉ½©•Ğ¤€ôøÁÉ½©•Ğ€˜˜ÁÉ½©•Ğ¹­¥¹€ôôô•¹¥¹••É¥¹QåÁ”¹¥¤ì(€½¹ÍĞİ•ˆ€ôÁÉ½©•ÑÌ¹™¥±Ñ•È ¡ÁÉ½©•Ğ¤€ôøÁÉ½©•Ğ€˜˜ÁÉ½©•Ğ¹­¥¹€ôôôİ•‰QåÁ”¹¥¤ì(€½¹ÍĞÍ­¥±±Ì€ôÉÉ…ä¹¥ÍÉÉ…ä¡Á½ÉÑ™½±¥½…Ñ„¹Í­¥±±Ì¤€üÁ½ÉÑ™½±¥½…Ñ„¹Í­¥±±Ì€èmtì(€½¹ÍĞ•¹¥¹••É¥¹É¥€ô‘½Õµ•¹Ğ¹ÅÕ•ÉåM•±•Ñ½È œ•¹¥¹••É¥¹œµÉ¥œ¤ì(€½¹ÍĞİ•‰É¥€ô‘½Õµ•¹Ğ¹ÅÕ•ÉåM•±•Ñ½È œİ•ˆµÉ¥œ¤ì(€½¹ÍĞÍ­¥±±ÍÉ¥€ô‘½Õµ•¹Ğ¹ÅÕ•ÉåM•±•Ñ½È œÍ­¥±±ÌµÉ¥œ¤ì(€¥˜€¡•¹¥¹••É¥¹É¥¤•¹¥¹••É¥¹É¥¹¥¹¹•É!Q50€ô•¹¥¹••É¥¹œ¹µ…À ¡ÁÉ½©•Ğ¤€ôøÉ•¹‘•É¹¥¹••É¥¹…É¡ÁÉ½©•Ğ°±…¹Õ…”¤¤¹©½¥¸ œœ¤ì(€¥˜€¡İ•‰É¥¤İ•‰É¥¹¥¹¹•É!Q50€ôİ•ˆ¹µ…À ¡ÁÉ½©•Ğ¤€ôøÉ•¹‘•É]•‰…É¡ÁÉ½©•Ğ°±…¹Õ…”¤¤¹©½¥¸ œœ¤ì(€¥˜€¡Í­¥±±ÍÉ¥¤Í­¥±±ÍÉ¥¹¥¹¹•É!Q50€ôÍ­¥±±Ì¹µ…À ¡É½ÕÀ°¥¹‘•à¤€ôøÉ•¹‘•ÉM­¥±±A…¹•°¡É½ÕÀ°¥¹‘•à°±…¹Õ…”¤¤¹©½¥¸ œœ¤ì(€É•¹‘•ÉÕÍÑ½µQåÁ•M•Ñ¥½¹Ì¡ÁÉ½©•ÑÌ°ÑåÁ•Ì°±…¹Õ…”¤ì(€É•¹‘•ÉAÉ½©•Ñ½Õ¹Ğ¡•¹¥¹••É¥¹œ¹±•¹Ñ °±…¹Õ…”¤ì(€‰¥¹‘AÉ½©•ÑQ½±•Ì ¤ì)ô()…Íå¹Œ™Õ¹Ñ¥½¸±½…‘A½ÉÑ™½±¥½…Ñ„ ¤ì(€ÑÉäì(€€€½¹ÍĞÉ•ÍÁ½¹Í”€ô…İ…¥Ğ™•Ñ ¡Q}UI0°ì…¡”è€¹¼µÍÑ½É”œô¤ì(€€€¥˜€ …É•ÍÁ½¹Í”¹½¬¤É•ÑÕÉ¸ì(€€€½¹ÍĞ‘…Ñ„€ô…İ…¥ĞÉ•ÍÁ½¹Í”¹©Í½¸ ¤ì(€€€¥˜€ …‘…Ñ„ñğ€…ÉÉ…ä¹¥ÍÉÉ…ä¡‘…Ñ„¹ÁÉ½©•ÑÌ¤ñğ€…ÉÉ…ä¹¥ÍÉÉ…ä¡‘…Ñ„¹Í­¥±±Ì¤¤É•ÑÕÉ¸ì(€€€Á½ÉÑ™½±¥½…Ñ„€ô‘…Ñ„ì(€€€É•¹‘•ÉA½ÉÑ™½±¥¼ ¤ì(€ô…Ñ €¡•ÉÉ½È¤ì€¼¨­••ÀÍÑ…Ñ¥Œ™…±±‰…¬½¹Ñ•¹Ğ€¨¼ô)ô)±½…‘A½ÉÑ™½±¥½…Ñ„ ¤ì((¼¨MI=10IY09%5Q%=9L€¨¼)½¹ÍĞÍ•Ñ¥½¹Ì€ô‘½Õµ•¹Ğ¹ÅÕ•ÉåM•±•Ñ½É±° œ¹Í•Ñ¥½¸°€¹ÁÉ½½˜µÍÑÉ¥À°€¹½¹Ñ…Ğµ¥¹¹•Èœ¤ì)¥˜€ %¹Ñ•ÉÍ•Ñ¥½¹=‰Í•ÉÙ•Èœ¥¸İ¥¹‘½Ü€˜˜€…İ¥¹‘½Ü¹µ…Ñ¡5•‘¥„ œ¡ÁÉ•™•ÉÌµÉ•‘Õ•µµ½Ñ¥½¸èÉ•‘Õ”¤œ¤¹µ…Ñ¡•Ì¤ì(€½¹ÍĞ½‰Í•ÉÙ•È€ô¹•Ü%¹Ñ•ÉÍ•Ñ¥½¹=‰Í•ÉÙ•È ¡•¹ÑÉ¥•Ì¤€ôøì(€€€•¹ÑÉ¥•Ì¹™½É…  ¡•¹ÑÉä¤€ôøì(€€€€€¥˜€¡•¹ÑÉä¹¥Í%¹Ñ•ÉÍ•Ñ¥¹œ¤ì(€€€€€€€•¹ÑÉä¹Ñ…É•Ğ¹±…ÍÍ1¥ÍĞ¹…‘ ¥ÌµÙ¥Í¥‰±”œ¤ì(€€€€€€€½‰Í•ÉÙ•È¹Õ¹½‰Í•ÉÙ”¡•¹ÑÉä¹Ñ…É•Ğ¤ì(€€€€€ô(€€€ô¤ì(€ô°ìÑ¡É•Í¡½±è€À¸Ààô¤ì(€Í•Ñ¥½¹Ì¹™½É…  ¡Í•Ñ¥½¸¤€ôøì(€€€Í•Ñ¥½¸¹±…ÍÍ1¥ÍĞ¹…‘ É•Ù•…°œ¤ì(€€€½‰Í•ÉÙ•È¹½‰Í•ÉÙ”¡Í•Ñ¥½¸¤ì(€ô¤ì)ô(((¼¨=Ad5%0	UQQ=8€¨¼)½¹ÍĞ½Áå	ÕÑÑ½¸€ô‘½Õµ•¹Ğ¹ÅÕ•ÉåM•±•Ñ½È œ¹½Áäµ•µ…¥°œ¤ì)¥˜€¡½Áå	ÕÑÑ½¸¤ì(€±•Ğ½ÁåI•Í•ÑQ¥µ•È€ô¹Õ±°ì(€½Áå	ÕÑÑ½¸¹…‘‘Ù•¹Ñ1¥ÍÑ•¹•È ±¥¬œ°…Íå¹Œ€ ¤€ôøì(€€€½¹ÍĞ•µ…¥°€ô½Áå	ÕÑÑ½¸¹‘…Ñ…Í•Ğ¹½Áäñğ€œœì(€€€½¹ÍĞĞ€ôÑÉ…¹Í±…Ñ¥½¹ÍmÕÉÉ•¹Ñ1…¹Õ…•tì(€€€ÑÉäì(€€€€€¥˜€¡¹…Ù¥…Ñ½È¹±¥Á‰½…É€˜˜İ¥¹‘½Ü¹¥ÍM•ÕÉ•½¹Ñ•áĞ¤ì(€€€€€€€…İ…¥Ğ¹…Ù¥…Ñ½È¹±¥Á‰½…É¹İÉ¥Ñ•Q•áĞ¡•µ…¥°¤ì(€€€€€ô•±Í”ì(€€€€€€€½¹ÍĞ™¥•±€ô‘½Õµ•¹Ğ¹É•…Ñ•±•µ•¹Ğ Ñ•áÑ…É•„œ¤ì(€€€€€€€™¥•±¹Ù…±Õ”€ô•µ…¥°ì(€€€€€€€™¥•±¹Í•ÑÑÑÉ¥‰ÕÑ” É•…‘½¹±äœ°€œœ¤ì(€€€€€€€™¥•±¹ÍÑå±”¹Á½Í¥Ñ¥½¸€ô€™¥á•œì(€€€€€€€™¥•±¹ÍÑå±”¹½Á…¥Ñä€ô€œÀœì(€€€€€€€‘½Õµ•¹Ğ¹‰½‘ä¹…ÁÁ•¹‘¡¥±¡™¥•±¤ì(€€€€€€€™¥•±¹Í•±•Ğ ¤ì(€€€€€€€‘½Õµ•¹Ğ¹•á•½µµ…¹ ½Áäœ¤ì(€€€€€€€™¥•±¹É•µ½Ù” ¤ì(€€€€€ô(€€€€€½Áå	ÕÑÑ½¸¹Ñ•áÑ½¹Ñ•¹Ğ€ôĞ¹½Á¥•ì(€€€€€½¹ÍĞÍÑ…ÑÕÌ€ô‘½Õµ•¹Ğ¹ÅÕ•ÉåM•±•Ñ½È œ½ÁäµÍÑ…ÑÕÌœ¤ì(€€€€€¥˜€¡ÍÑ…ÑÕÌ¤ÍÑ…ÑÕÌ¹Ñ•áÑ½¹Ñ•¹Ğ€ôĞ¹½Á¥•ì(€€€€€±•…ÉQ¥µ•½ÕĞ¡½ÁåI•Í•ÑQ¥µ•È¤ì(€€€€€½ÁåI•Í•ÑQ¥µ•È€ôÍ•ÑQ¥µ•½ÕĞ  ¤€ôøì(€€€€€€€½Áå	ÕÑÑ½¸¹Ñ•áÑ½¹Ñ•¹Ğ€ôĞ¹½Áåµ…¥°ì(€€€€€€€¥˜€¡ÍÑ…ÑÕÌ¤ÍÑ…ÑÕÌ¹Ñ•áÑ½¹Ñ•¹Ğ€ô€œœì(€€€€€ô°€ÈÈÀÀ¤ì(€€€ô…Ñ €¡•ÉÉ½È¤ì€¼¨±¥Á‰½…ÉÕ¹…Ù…¥±…‰±”€¨¼ô(€ô¤ì)ô(LbµÊ{