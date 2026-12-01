(() => {
  'use strict';

  const APP_VERSION_CODE = 8;
  const APP_VERSION_NAME = '7.1.0';

  // =========================================================================
  // 1. I18N & EXPANDED MULTI-PART DATASETS (45 PC + 36 MC + 100 BOOK + 100 FINAL)
  // =========================================================================
  const I18N = {
    th: {
      setSound: 'เสียงและเพลง',
      soundOff: 'OFF',
      soundOn: 'ON',
      setVol: 'ความดัง',
      setAutoSpeed: 'ความเร็ว Auto',
      setLang: 'ภาษา',
      setPerf: 'กราฟิก',
      checkNow: 'เช็กอัปเดต',
      rtNewBuild: 'พบอัปเดตใหม่',
      rtApply: 'อัปเดตทันที',
      duoHeroSub: 'บางเฉียบ 4 หน้าจอ OLED เชื่อมต่อไร้ดีเลย์ พร้อมคีย์บอร์ดแม่เหล็ก',
      duoXrayTitle: 'สถาปัตยกรรม 4 จอไร้ดีเลย์',
      duoBentoTitle: 'กางเต็มตา พับเก็บในวินาทีเดียว',
      bento1Title: 'ปีกจอคู่ + จอหลัก + ทัชเด็ค',
      bento1Desc: 'ขยายพื้นที่ทำงาน 4 หน้าจอพร้อมกันและพับซ้อนได้บางเฉียบ',
      bento2Title: 'Optical Link 80 Gbps',
      bento2Desc: 'แสดงผลประสานทุกจอเรียบเนียน ไร้ความหน่วง',
      bento3Title: 'Graphene Battery + Vapor Cool',
      bento3Desc: 'ใช้งานต่อเนื่องยาวนาน เย็นเงียบ 32°C',
      bento4Title: 'คีย์บอร์ดแม่เหล็ก + AES-256',
      bento4Desc: 'ถอดคีย์บอร์ดแยกพร้อมไฟ Backlight และความปลอดภัยระดับฮาร์ดแวร์',
      warpTop: 'กลับขึ้นด้านบน',
      mcDiscTitle: 'หมายเหตุ:',
      mcDiscBody: 'ผลงานนี้เป็นเว็บโต้ตอบแนวแฟนเมด ไม่มีส่วนเกี่ยวข้องกับ Mojang Studios, Microsoft, ผู้สร้าง Minecraft หรือผู้พัฒนา Create Mod',
      mcLessonHdr: 'MINECRAFT สอนอะไรเรา',
      mcLessonsTitle: 'บทเรียนชีวิตจากการผจญภัยและสร้างกลไกใน Minecraft',
      mcLessonsSub: 'บทเรียนทั้งหมดตลอด 3 ภาค',
      mcDiscFooter: 'ข้อจำกัดความรับผิดชอบ: ผลงานนี้เป็นสื่อโต้ตอบแฟนเมดเพื่อการศึกษาและความคิดสร้างสรรค์เท่านั้น ไม่มีส่วนเกี่ยวข้องหรือได้รับการรับรองจาก Mojang AB, Mojang Studios, Microsoft Corporation หรือทีมผู้สร้าง Create Mod แต่อย่างใด',
      rcWarn: 'ห้ามคลิกขวา กดค้าง หรือคัดลอกโครงสร้างหน้าเว็บในทุกหน้า',
      extTitle: 'ตรวจพบ Chrome Extension ที่ปรับแต่งหน้าเว็บ',
      extDesc: 'กรุณาปิด Extension ที่สร้างเองหรือ Extension ปลดล็อกคลิกขวาในหน้า chrome://extensions แล้วโหลดหน้านี้อีกครั้ง',
      extCopy: 'คัดลอก chrome://extensions',
      extGuide: 'ดูวิธีปิด Extension',
      extDismiss: 'รับทราบ'
    },
    en: {
      setSound: 'Music & SFX',
      soundOff: 'OFF',
      soundOn: 'ON',
      setVol: 'Volume',
      setAutoSpeed: 'Auto Speed',
      setLang: 'Language',
      setPerf: 'Graphics',
      checkNow: 'Check Update',
      rtNewBuild: 'New update ready',
      rtApply: 'Update Now',
      duoHeroSub: 'Four titanium OLED displays connected zero-lag with detachable backlit MagKeys.',
      duoXrayTitle: 'Zero-Lag 4-Display Silicon Architecture',
      duoBentoTitle: 'Expand four OLED displays. Fold flat in one second.',
      bento1Title: '4-Screen Origami Matrix',
      bento1Desc: 'Dual hinged wing OLEDs seamlessly synchronized with the Touch Deck.',
      bento2Title: 'Optical Link 80 Gbps',
      bento2Desc: 'Ultra-low latency 0.08ms synchronization across all panels.',
      bento3Title: 'Graphene Battery + Vapor Cool',
      bento3Desc: '48-hour endurance held cool at a whisper-quiet 32°C.',
      bento4Title: 'Backlit MagKeys + AES-256',
      bento4Desc: 'Full 64-key scissor keyboard with hardware encryption.',
      warpTop: 'Back to Top',
      mcDiscTitle: 'Disclaimer:',
      mcDiscBody: 'Unofficial fan tribute. Not affiliated with Mojang Studios, Microsoft, Minecraft creators, or Create mod authors.',
      mcLessonHdr: 'What Minecraft Teaches Us',
      mcLessonsTitle: '36 Life Lessons Across All 3 Adventure Chapters',
      mcLessonsSub: 'Complete lessons across Parts 1 to 3.',
      mcDiscFooter: 'Disclaimer: Independent creative tribute not affiliated with or endorsed by Mojang AB, Mojang Studios, Microsoft, or Create Mod authors.',
      rcWarn: 'Right-click, long-press, and copying are disabled across all pages.',
      extTitle: 'Browser Extension Modification Detected',
      extDesc: 'Please disable custom or right-click override extensions in chrome://extensions and reload.',
      extCopy: 'Copy chrome://extensions',
      extGuide: 'View Extension Guide',
      extDismiss: 'Dismiss'
    }
  };

  // 3 Parts x 15 Pages = 45 Crisp Apple-Ad Stages (/pc1, /pc2, /pc3)
  const DUO_PARTS = {
    1: {
      route: '/pc1',
      offset: 0,
      heroTag: 'AETHER QUAD X · PART 1 / 3',
      heroTitle: 'พับ 4 จอ. กางเป็นสตูดิโอ.',
      heroSub: {
        th: 'บางเฉียบ 4 หน้าจอ OLED เชื่อมต่อไร้ดีเลย์ พร้อมคีย์บอร์ดแม่เหล็ก',
        en: 'Four brushed-titanium OLED displays with backlit detachable keyboard.'
      },
      xrayTag: 'PART 1 · 2nm NEURAL SILICON',
      bentoTag: 'SPECIFICATIONS · 01–15',
      stages: [
        { title: 'เปิดฝาไทเทเนียมอย่างนุ่มนวล', desc: 'ตัวถังเกรด 5 แข็งแกร่งแต่น้ำหนักเบา ปลุกหน้าจอทันทีที่เปิด' },
        { title: 'กางปีกจอคู่ 180 องศา', desc: 'ขยายพื้นที่จากจอเดียวเป็น 4 จอไร้รอยต่อในจังหวะเดียว' },
        { title: 'ซิงค์บัสแสง 80 Gbps', desc: 'ส่งภาพความละเอียดสูงครบทุกจอด้วยความหน่วงเพียง 0.08ms' },
        { title: 'ถอดรหัส Zero-Trust อัตโนมัติ', desc: 'ยืนยันคีย์ AES-256 ระดับฮาร์ดแวร์ในเสี้ยววินาที' },
        { title: 'พลัง AI ชิป 2 นาโนเมตร', desc: 'เปิดโปรเจกต์ 3D, โค้ด และตัดต่อวิดีโอพร้อมกันได้ลื่นไหล' },
        { title: 'คีย์บอร์ด QWERTY ถอดแยกอิสระ', desc: 'กดพิมพ์สนุก 64 ปุ่มไฟ Backlight พร้อมลำโพงอะลูมิเนียมคู่' },
        { title: 'สลับโหมด Touch Studio Deck', desc: 'ปลดคีย์บอร์ดเพื่อใช้หน้าจอล่างคุมไทม์ไลน์และมิกเซอร์สัมผัส' },
        { title: 'ความเย็นห้องไอ 32°C', desc: 'ทำงานหนักต่อเนื่องโดยไร้เสียงพัดลมรบกวน' },
        { title: 'กระจกคริสตัลลดแสงสะท้อน', desc: 'มองเห็นสีตรงเป๊ะ 1,600 นิตแม้นั่งทำงานกลางแจ้ง' },
        { title: 'พับเก็บซ้อนทับกันใน 2 วินาที', desc: 'ดูดล็อกแม่เหล็กไทเทเนียมแน่นหนาพร้อมพกไปได้ทุกที่' },
        { title: 'แบตเตอรี่กราฟีนใช้ได้ 48 ชั่วโมง', desc: 'ชาร์จไว 80% ใน 18 นาที ทำงานนอกสถานที่ทั้งวันไม่ต้องง้อปลั๊ก' },
        { title: 'พร้อมไปต่อ /pc2 — เจาะลึกซิลิคอน', desc: 'คลิกพิมพ์บนคีย์บอร์ดหรือเลื่อนลงต่อเพื่อชมวิศวกรรมภายใน' }
      ]
    },
    2: {
      route: '/pc2',
      offset: 15,
      heroTag: 'SILICON & OPTICS · PART 2 / 3',
      heroTitle: '2nm. แรงขึ้น เย็นขึ้น.',
      heroSub: {
        th: 'เจาะลึกสถาปัตยกรรมบานพับใยแก้วนำแสงและระบบระบายความร้อนห้องไอ',
        en: 'Optical fiber hinge precision paired with dual vapor chamber cooling.'
      },
      xrayTag: 'PART 2 · THERMAL & OPTICAL MATRIX',
      bentoTag: 'ENGINEERING · 16–30',
      stages: [
        { title: 'สถาปัตยกรรม Neural Engine 16 คอร์', desc: 'ประมวลผล 40 ล้านล้านคำสั่งต่อวินาทีแบบไร้เสียง' },
        { title: 'ความสว่างพีค XDR 1,600 นิต', desc: 'ขอบเขตสี DCI-P3 100% คาลิเบรตตรงจากโรงงาน' },
        { title: 'ใยแก้วนำแสงผ่านแกนบานพับกลาง', desc: 'พับเปิด-ปิดกว่า 500,000 ครั้งโดยสัญญาณภาพไม่เคยตก' },
        { title: 'Dual Vapor Chamber รุ่นใหม่', desc: 'กระจายความร้อนทั่วตัวถังไทเทเนียม รักษาอุณหภูมิ 32.8°C' },
        { title: 'รีเฟรชเรตอัจฉริยะ 1–240Hz LTPO', desc: 'ปรับความเร็วเฟรมตามนิ้วสัมผัส ลดการใช้พลังงานอัตโนมัติ' },
        { title: 'หน่วยความจำรวมความเร็วสูง 128GB', desc: 'แบนด์วิดท์ 820 GB/s แบ่งปันข้อมูลทันทีระหว่าง CPU และ GPU' },
        { title: 'ลำโพง 6 ตัวตัดแรงสั่นสะเทือน', desc: 'ออกแบบช่องเสียงเลเซอร์เจาะละเอียดซ้าย-ขวาข้างแป้นพิมพ์' },
        { title: 'Force-Touch Trackpad ขนาดใหญ่', desc: 'รับแรงกดสม่ำเสมอทุกมุมแผ่นกระจกฝ้าเรียบเนียน' },
        { title: 'แป้นพิมพ์กลไกบางเฉียบ 1.0mm', desc: 'ปรับไฟ Backlight ได้ทั้งสีขาว Starlight และ Aurora RGB' },
        { title: 'ไทเทเนียมรีไซเคิล 100% ขึ้นรูป CNC', desc: 'ขอบโค้งมนกระชับมือและทนรอยขีดข่วนตลอดอายุการใช้งาน' },
        { title: 'จัดตำแหน่งแม่เหล็ก 12 จุดรอบกรอบ', desc: 'กางปีกซ้าย-ขวาได้ระนาบตรงเป๊ะไม่มีโยกคลอน' },
        { title: 'พร้อมไปต่อ /pc3 — โหมดสตูดิโอมืออาชีพ', desc: 'สำรวจการใช้งานจริง 4 หน้าจอพร้อมกันในภาคสุดท้าย' }
      ]
    },
    3: {
      route: '/pc3',
      offset: 30,
      heroTag: 'PRO WORKFLOWS · PART 3 / 3',
      heroTitle: 'สตูดิโอ 4 จอในกระเป๋าใบเดียว.',
      heroSub: {
        th: 'แต่งสี 8K พัฒนา AI ตัดต่อเสียง และพรีเซนต์งานได้ทุกมุมโลก',
        en: '8K color grading, AI development, and spatial mastering anywhere.'
      },
      xrayTag: 'PART 3 · COMPLETE WORKFLOW SUITE',
      bentoTag: 'WORKFLOWS · 31–45',
      stages: [
        { title: 'แต่งสีภาพยนตร์ 8K บนจอหลัก HDR', desc: 'ปรับโหนดสีจอซ้ายและดูกราฟสีสดจอขวาพร้อมกัน' },
        { title: 'ห้องควบคุมนักพัฒนา AI เต็มรูปแบบ', desc: 'เขียนโค้ด รันเทอร์มินัล และพรีวิวผลลัพธ์พร้อมกัน 4 จอ' },
        { title: 'สตูดิโอมิกซ์เสียง 128 แทร็ก', desc: 'จอล่างคุมเฟดเดอร์สัมผัส ขณะจอข้างแสดงปลั๊กอินเรียลไทม์' },
        { title: 'ออกแบบ CAD 3D Raytracing', desc: 'หมุนตรวจโครงสร้างละเอียดลื่น 60 FPS หน้าไซต์งาน' },
        { title: 'วาดภาพสไตลัส 4,096 ระดับแรงกด', desc: 'จอล่างเอียงรับข้อมือเป็นธรรมชาติเหมือนกระดานวาดภาพจริง' },
        { title: 'Wi-Fi 7 + 5G เชื่อมต่อไร้พรมแดน', desc: 'ซิงค์ไฟล์กับมือถือและเดสก์ท็อปใน LAN ทันที' },
        { title: 'แชร์จอกางแบน 180° ประชุมทีม', desc: 'ทุกคนรอบโต๊ะมองเห็นรายละเอียดภาพคมชัดทุกมุม' },
        { title: 'Key-Light RGB ตอบสนองทุกปุ่มกด', desc: 'ลองกดปุ่ม Spacebar หรือพิมพ์ตัวอักษรบนแป้นได้เลย' },
        { title: 'ถอดสลับใช้งานได้คล่องตัว', desc: 'ยกคีย์บอร์ดแม่เหล็กออกมาวางในตำแหน่งที่ถนัดที่สุด' },
        { title: 'ผ่านมาตรฐานทนทานระดับสนาม', desc: 'มั่นใจทุกการเดินทางทั้งบนเครื่องบินและนอกสถานที่' },
        { title: 'พับเก็บใส่ซองบางภายใน 1 วินาที', desc: 'จากสตูดิโอเต็มรูปแบบกลับเป็นคอมพิวเตอร์ขนาดกะทัดรัด' },
        { title: 'พร้อมเข้าสู่โลก MINECRAFT 3 ภาค!', desc: 'เลื่อนต่อหรือเลือกแท็บถัดไปเพื่อสัมผัสแอนิเมชันและเสียงชิวๆ' }
      ]
    }
  };

  // 3 Parts x 12 Chapters = 36 Concise Lessons (NO 'ในฉากนี้' anywhere!)
  const MC_PARTS = {
    1: {
      route: '/minecraft1',
      offset: 0,
      chapters: [
        { img: 0, day: 'DAY 01', su: '0 SU', title: 'รุ่งอรุณแรก — ก้าวสู่โลกแห่งบล็อก', desc: 'เริ่มต้นจากมือเปล่าท่ามกลางธรรมชาติ เพื่อเรียนรู้การพึ่งพาตัวเอง', lesTitle: '1. กล้าเริ่มต้นจากศูนย์', lesDesc: 'ทุกคนล้วนเริ่มจากมือเปล่า ความสำเร็จเริ่มจากการลงมือก้าวแรก' },
        { img: 1, day: 'DAY 02', su: '16 SU', title: 'ค่ำคืนแรก — จุดคบเพลิงสร้างที่พัก', desc: 'สร้างบ้านไม้หลังเล็กและจุดไฟป้องกันภัยก่อนพระอาทิตย์ลับขอบฟ้า', lesTitle: '2. วางแผนรับมือล่วงหน้า', lesDesc: 'เตรียมพร้อมก่อนปัญหาจะมาถึง คือกุญแจสำคัญของการอยู่รอด' },
        { img: 2, day: 'DAY 14', su: '128 SU', title: 'ถ้ำลึก — ขุดค้นเพชรเม็ดแรก', desc: 'ขุดผ่านชั้นหินลึกอย่างระมัดระวังเพื่อค้นพบแร่เพชรสีฟ้า', lesTitle: '3. ความอดทนรอคอยจังหวะ', lesDesc: 'สิ่งที่ล้ำค่าต้องอาศัยความเพียรและความรอบคอบเสมอ' },
        { img: 3, day: 'DAY 28', su: '512 SU', title: 'กังหันน้ำและชุดเฟือง Create', desc: 'ใช้กระแสน้ำหมุนกังหันไม้ ส่งแรงบิดเข้าสู่โรงสีอัตโนมัติ', lesTitle: '4. ใช้พลังธรรมชาติอย่างสร้างสรรค์', lesDesc: 'เปลี่ยนแรงไหลของน้ำให้เป็นพลังงานสะอาดด้วยการออกแบบที่ชาญฉลาด' },
        { img: 4, day: 'DAY 42', su: '2,048 SU', title: 'กังหันลมยักษ์ — พลังเหนือทุ่งทอง', desc: 'สร้างใบพัดลมสูงเสียดฟ้าส่งพลังงานกลเลี้ยงทั้งหมู่บ้าน', lesTitle: '5. มองภาพใหญ่และต่อยอดระบบ', lesDesc: 'เมื่อระบบย่อยทำงานได้ดี การขยายสเกลช่วยผ่อนแรงทุกคนในทีม' },
        { img: 5, day: 'DAY 56', su: '8,192 SU', title: 'โรงงานทองเหลืองและแขนกลอัตโนมัติ', desc: 'เชื่อมสายพานและแขนกลผลิตชิ้นส่วนระดับสูงอย่างเป็นระบบ', lesTitle: '6. แก้ปัญหาอย่างเป็นระบบ', lesDesc: 'งานซับซ้อนจะสำเร็จได้เมื่อแบ่งเป็นขั้นตอนแล้วเชื่อมต่อแต่ละฟันเฟือง' },
        { img: 6, day: 'DAY 68', su: '16,384 SU', title: 'รถไฟไอน้ำ — ข้ามสะพานหินสู่แดนไกล', desc: 'วางรางรถไฟบนสะพานโค้งเหนือหุบเขา พาทรัพยากรข้ามภูมิประเทศ', lesTitle: '7. สร้างสะพานเชื่อมโอกาสใหม่', lesDesc: 'อย่าให้ความระยะไกลเป็นอุปสรรค เส้นทางเชื่อมโยงเปิดโลกไม่รู้จบ' },
        { img: 7, day: 'DAY 75', su: '24,576 SU', title: 'ประตูมิติเพลิง — เตรียมกุญแจสู่ The End', desc: 'รวบรวม Blaze Rod อย่างสุขุมด้วยเกราะและแผนสำรองครบมือ', lesTitle: '8. ความกล้าเผชิญความเสี่ยงที่คำนวณแล้ว', lesDesc: 'หากเตรียมความพร้อมและแผนสำรองไว้ดี เราย่อมผ่านภารกิจยากได้' },
        { img: 8, day: 'DAY 84', su: '32,768 SU', title: 'ปราการโบราณ — เปิดประตูมิติ End', desc: 'วางดวงตาทั้ง 12 ดวงเข้ากรอบประตูหินอย่างครบถ้วนสมบูรณ์', lesTitle: '9. ความละเอียดรอบคอบก่อนศึกใหญ่', lesDesc: 'รายละเอียดเล็กๆ ทุกชิ้นสำคัญ ขาดไปเพียงชิ้นเดียวประตูยังไม่เปิด' },
        { img: 9, day: 'DAY 92', su: '65,536 SU', title: 'ศึกตัดสิน — ทำลายคริสตัลปราบมังกร', desc: 'ทำลายเสาฟื้นพลังก่อนเผชิญหน้ากับ Ender Dragon บนเกาะลอยฟ้า', lesTitle: '10. จัดการต้นตอของปัญหา', lesDesc: 'แก้จุดที่สร้างปัญหาซ้ำซากก่อน แล้วเป้าหมายใหญ่จะสำเร็จได้จริง' },
        { img: 10, day: 'DAY 98', su: '81,920 SU', title: 'ชัยชนะ — แสงบีคอนแห่งรุ่งอรุณ', desc: 'แสงชัยชนะสาดส่องปราสาทหินพร้อมน้ำพุคริสตัล', lesTitle: '11. ฉลองชัยชนะอย่างถ่อมตน', lesDesc: 'ทุกความเพียรเปลี่ยนเป็นประสบการณ์ล้ำค่าตลอดชีวิต' },
        { img: 11, day: 'DAY 100', su: '131,072 SU', title: 'โลกใหม่ลอยฟ้า — สร้างสรรค์ไร้ขีดจำกัด', desc: 'ผสานจินตนาการกับเรือเหาะทองเหลืองเหนือหมู่เมฆ', lesTitle: '12. จุดจบคือจุดเริ่มต้นของการสร้างสรรค์', lesDesc: 'การพิชิตเป้าหมายแรกคือประตูสู่การสร้างโลกในฝันด้วยตัวเอง' }
      ]
    },
    2: {
      route: '/minecraft2',
      offset: 12,
      chapters: [
        { img: 3, day: 'DAY 110', su: '1,024 SU', title: 'เขื่อนพลังน้ำ — ระบบไหลเวียนสะอาด', desc: 'คำนวณความสูงและจังหวะการไหลเพื่อดึงพลังงานน้ำสูงสุด', lesTitle: '13. เข้าใจธรรมชาติก่อนปรับใช้', lesDesc: 'เมื่อเข้าใจกฎธรรมชาติ เราก็สร้างพลังสะอาดได้โดยไม่ทำลายสิ่งแวดล้อม' },
        { img: 4, day: 'DAY 125', su: '4,096 SU', title: 'หมู่บ้านใบพัด — แบ่งปันพลังงาน', desc: 'เชื่อมเพลาหมุนไปยังบ้านและฟาร์มทุกหลังในชุมชน', lesTitle: '14. แบ่งปันความก้าวหน้าให้ชุมชน', lesDesc: 'นวัตกรรมที่ดีจริงคือสิ่งที่ช่วยยกระดับชีวิตคนรอบข้างด้วย' },
        { img: 5, day: 'DAY 140', su: '12,288 SU', title: 'สายพานคัดแยก — ลดความผิดพลาดเป็นศูนย์', desc: 'ตั้งตัวกรองทองเหลืองแยกแร่เหล็ก ทอง และเพชรอัตโนมัติ', lesTitle: '15. จัดระเบียบข้อมูลและเวลา', lesDesc: 'การจัดหมวดหมู่ที่ดีตั้งแต่ต้นช่วยประหยัดเวลาในระยะยาว' },
        { img: 2, day: 'DAY 155', su: '20,480 SU', title: 'ขบวนรถขุดเจาะอุโมงค์อัตโนมัติ', desc: 'ประกอบรถขุดติดสว่านและวางรางอัตโนมัติใต้ภูเขา', lesTitle: '16. สร้างเครื่องมือช่วยทุ่นแรง', lesDesc: 'ใช้ปัญญาออกแบบเครื่องทุ่นแรงแทนการฝืนทำซ้ำด้วยมือ' },
        { img: 6, day: 'DAY 170', su: '36,864 SU', title: 'สถานีรถไฟไอน้ำ — ตารางเดินรถแม่นยำ', desc: 'เชื่อมสัญญาณ Redstone ควบคุมขบวนรถไฟหลายสายให้สอดประสาน', lesTitle: '17. วินัยและจังหวะเวลาคือหัวใจของทีม', lesDesc: 'งานหลายสายจะเดินหน้าพร้อมกันได้เมื่อมีสัญญาณสื่อสารชัดเจน' },
        { img: 0, day: 'DAY 182', su: '40,960 SU', title: 'ปลูกป่าทดแทน — เกษตรยั่งยืน', desc: 'ใช้แขนกลปลูกต้นอ่อนทดแทนทุกต้นที่นำมาใช้งาน', lesTitle: '18. ใช้ทรัพยากรแล้วต้องสร้างคืน', lesDesc: 'ความสำเร็จที่ยั่งยืนเกิดจากการคืนสมดุลให้ธรรมชาติเสมอ' },
        { img: 1, day: 'DAY 195', su: '49,152 SU', title: 'โคมไฟจัตุรัสเมือง — แสงสว่างให้ทุกคน', desc: 'สร้างพื้นที่ปลอดภัยด้วยโคมทองเหลืองอบอุ่นทั่วอาณาจักร', lesTitle: '19. สร้างพื้นที่ปลอดภัยทางความคิด', lesDesc: 'บรรยากาศที่สดใสช่วยให้เกิดไอเดียใหม่ๆ ได้ไม่รู้จบ' },
        { img: 5, day: 'DAY 208', su: '98,304 SU', title: 'หม้อต้มไอน้ำสมดุลเต็มกำลัง', desc: 'ประสานแรงดันไอน้ำ ความร้อน และน้ำให้ระบบเดินเสถียร', lesTitle: '20. รู้จักสมดุลระหว่างแรงผลักดันกับความพอดี', lesDesc: 'ปรับระบบให้สมดุลเครื่องจึงเดินได้เต็มประสิทธิภาพโดยไม่ล่ม' },
        { img: 6, day: 'DAY 220', su: '114,688 SU', title: 'สะพานลอยฟ้า — รถไฟแล่นเหนือเมฆ', desc: 'ต่อรางรถไฟสู่ยอดเขาหิมะด้วยสะพานหินแกรนิตงามสง่า', lesTitle: '21. กล้าคิดนอกกรอบที่จำกัด', lesDesc: 'เมื่อพื้นดินเต็ม ลองเงยหน้าขึ้นฟ้าแล้วสร้างเส้นทางสายใหม่' },
        { img: 10, day: 'DAY 235', su: '122,880 SU', title: 'หอดูดาวและนาฬิกากลไกยักษ์', desc: 'สร้างหอนาฬิกาหมุนบอกเวลาและรอบดวงจันทร์กลางนครสว่างไสว', lesTitle: '22. มองคุณค่าของเวลาทุกนาที', lesDesc: 'ใช้แต่ละวินาทีเพื่อเรียนรู้และสร้างสิ่งที่มีความหมาย' },
        { img: 11, day: 'DAY 250', su: '147,456 SU', title: 'ท่าเรือเหาะเชื่อมทุกเกาะลอยฟ้า', desc: 'เรือเหาะพลังงานกลบินรับส่งของระหว่างหมู่บ้านอย่างราบรื่น', lesTitle: '23. มิตรภาพทำให้โลกกว้างใหญ่ขึ้น', lesDesc: 'การเดินทางที่ดีที่สุดคือการเชื่อมต่อผู้คนและไอเดียเข้าหากัน' },
        { img: 10, day: 'DAY 265', su: '163,840 SU', title: 'รุ่งอรุณแห่งความภูมิใจ', desc: 'มองย้อนกลับไปเห็นการเติบโตจากวันแรกที่เป็นเพียงบ้านไม้หลังเดียว', lesTitle: '24. แข่งขันกับตัวเองเมื่อวาน', lesDesc: 'ความสุขแท้จริงคือการเห็นว่าเราเติบโตจากวันเริ่มต้นมากเพียงใด' }
      ]
    },
    3: {
      route: '/minecraft3',
      offset: 24,
      chapters: [
        { img: 7, day: 'DAY 280', su: '180,224 SU', title: 'สูบพลังงานความร้อนใต้พิภพ', desc: 'เปลี่ยนความร้อนสุดขั้วของ Nether เป็นแหล่งพลังงานสะอาด', lesTitle: '25. เปลี่ยนอุปสรรคเป็นแรงผลักดัน', lesDesc: 'สิ่งที่ดูน่ากลัวหากรู้จักวิธีควบคุมก็กลายเป็นพลังบวกได้' },
        { img: 8, day: 'DAY 295', su: '196,608 SU', title: 'บูรณะห้องสมุดโบราณ Stronghold', desc: 'อนุรักษ์โบราณสถานใต้ดินด้วยแสงโคมไฟนวลตา', lesTitle: '26. เรียนรู้และต่อยอดจากอดีต', lesDesc: 'ความรู้ดั้งเดิมคือรากฐานสำคัญของนวัตกรรมยุคใหม่' },
        { img: 2, day: 'DAY 310', su: '212,992 SU', title: 'ถ้ำผลึกอเมทิสต์ส่องประกาย', desc: 'ค้นพบความงามสีม่วงธรรมชาติแล้วนำมาประดิษฐ์กล้องส่องทางไกล', lesTitle: '27. สังเกตความงามในสิ่งเล็กน้อย', lesDesc: 'ความสุขซ่อนอยู่ในรายละเอียดสวยงามระหว่างทางเสมอ' },
        { img: 3, day: 'DAY 325', su: '229,376 SU', title: 'ระบบน้ำพุและสวนลอยฟ้ากลางเมือง', desc: 'ส่งน้ำสะอาดขึ้นยอดวิหารสร้างความชุ่มชื้นและชีวิตชีวา', lesTitle: '28. พัฒนาจิตใจคู่กับเทคโนโลยี', lesDesc: 'เครื่องจักรช่วยให้เร็วขึ้น ส่วนศิลปะและธรรมชาติเติมเต็มหัวใจ' },
        { img: 4, day: 'DAY 340', su: '245,760 SU', title: 'ทุ่งรวงข้าวทองคำอัตโนมัติ', desc: 'ผลิตอาหารอุดมสมบูรณ์แจกจ่ายให้ทุกคนในอาณาจักร', lesTitle: '29. การให้สร้างความมั่งคั่งทางใจ', lesDesc: 'ยิ่งแบ่งปันผลผลิตและความรู้ สังคมของเราก็ยิ่งแข็งแรง' },
        { img: 9, day: 'DAY 355', su: '262,144 SU', title: 'เยือนมิติ End ด้วยสะพานคริสตัล', desc: 'สร้างสะพานเชื่อมเกาะต่างๆ ให้กลายเป็นเส้นทางท่องเที่ยวสวยงาม', lesTitle: '30. เอาชนะความกลัวเดิมๆ ด้วยทักษะ', lesDesc: 'สิ่งที่เคยท้าทายจะกลายเป็นพื้นที่ที่เราควบคุมได้เมื่อฝึกฝน' },
        { img: 10, day: 'DAY 370', su: '278,528 SU', title: 'มหาวิหารบีคอนเจ็ดสีแห่งความหวัง', desc: 'ตั้งลำแสงบีคอนส่องฟ้าเป็นสัญญาณนำทางกลับบ้าน', lesTitle: '31. มีเป้าหมายเป็นแสงนำทาง', lesDesc: 'เป้าหมายที่ชัดเจนช่วยให้ไม่หลงทางแม้ในวันที่ฟ้ามืด' },
        { img: 6, day: 'DAY 385', su: '294,912 SU', title: 'รถไฟด่วนข้ามมิติ Create', desc: 'เชื่อมรางรถไฟผ่านประตูมิติส่งของอัตโนมัติไร้รอยต่อ', lesTitle: '32. กล้าผสานศาสตร์หลายแขนง', lesDesc: 'ไอเดียใหม่เกิดจากการนำสองศาสตร์มาผสมผสานอย่างลงตัว' },
        { img: 5, day: 'DAY 400', su: '311,296 SU', title: 'โรงงาน Zero-Waste ไร้ของเสีย', desc: 'รีไซเคิลวัสดุเหลือใช้กลับมาสร้างเป็นบล็อกประดับสวยงาม', lesTitle: '33. ไม่มีสิ่งใดไร้ค่าหากรู้จักดัดแปลง', lesDesc: 'ของเหลือใช้สามารถแปรรูปเป็นผลงานชิ้นเอกได้เสมอ' },
        { img: 11, day: 'DAY 420', su: '344,064 SU', title: 'ยอดปราการลอยฟ้า — สัญลักษณ์แห่งปัญญา', desc: 'หอคอยคริสตัลและกังหันทองเหลืองหมุนสอดประสานงดงาม', lesTitle: '34. ความเพียรสะสมสร้างปาฏิหาริย์', lesDesc: 'ทีละบล็อก ทีละฟันเฟือง สะสมทุกวันจนเป็นผลงานยิ่งใหญ่' },
        { img: 0, day: 'DAY 450', su: '393,216 SU', title: 'โรงเรียนสอนสร้างกลไกให้รุ่นน้อง', desc: 'ถ่ายทอดเคล็ดลับการต่อวงจรและการออกแบบแก่ผู้เริ่มต้น', lesTitle: '35. ความรู้จะทรงพลังเมื่อส่งต่อ', lesDesc: 'การสอนคนอื่นทำให้เราเข้าใจลึกซึ้งขึ้นและจุดประกายผู้สร้างรุ่นใหม่' },
        { img: 11, day: 'DAY 500', su: '524,288 SU', title: 'นิรันดร์กาลแห่งจินตนาการ', desc: 'บันทึกครบ 36 บทเรียน พร้อมเปิดหน้าเรื่องราวใน BOOK ต่อทันที', lesTitle: '36. จินตนาการไม่มีวันหมดอายุ', lesDesc: 'ตราบใดที่เรายังไม่หยุดตั้งคำถามและลงมือทำ โลกใหม่ก็เกิดขึ้นได้เสมอ' }
      ]
    }
  };

  // Bright, serene & inspiring BOOK chapters matching chill morning audio + full-bleed battle film
  const ROMAN_10 = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
  const BOOK_VOLS_TH = [
    { title: 'รุ่งอรุณแห่งหอคอยคริสตัล', verbs: ['แสงทองแรกสาดส่องเหนือยอดหอคอยใสกังวาน', 'อัศวินแสงชูดาบคริสตัลรับสายลมอุ่นยามเช้า', 'เข็มนาฬิกาทองเหลืองขยับเปิดศักราชใหม่', 'ละอองแสงสีฟ้าหมุนวนรอบสะพานลอยฟ้า'] },
    { title: 'การประลองเหนือสะพานเมฆ', verbs: ['ประกายแสงทองและไพลินปะทะกันเป็นสายรุ้ง', 'จังหวะดาบพริ้วไหวดั่งสายน้ำกลางเวหา', 'สายลมหอบละอองแสงตัดผ่านม่านเมฆ', 'ทุกการเคลื่อนไหวเต็มไปด้วยพลังและท่วงท่าสง่างาม'] },
    { title: 'ท่วงทำนองแห่งขุนเขาสีคราม', verbs: ['คลื่นเสียงกังวานไกลไปทั่วหุบเขาเขียวขจี', 'โล่คริสตัลสะท้อนแสงอาทิตย์เจิดจ้าดุจเพชร', 'กองเรือแสงเคลื่อนขบวนผ่านทุ่งดอกไม้เรืองแสง', 'จังหวะเรื่องราวค่อยๆ ทวีความเข้มข้นอย่างนุ่มนวล'] },
    { title: 'เกราะไพลินพิทักษ์นครฟ้า', verbs: ['ลำแสงสีทองประสานม่านพลังสีครามอย่างงดงาม', 'พลังแห่งมิตรภาพแผ่ขยายครอบคลุมทั้งแนวรบ', 'เมฆหมอกเปิดออกเผยเส้นขอบฟ้าสีทองคำ', 'เส้นแสงแห่งความหวังพุ่งทะยานสู่ยอดปราสาท'] },
    { title: 'พายุแสงรุ้งเบิกทางชัยชนะ', verbs: ['ความเร็วระดับแสงตัดผ่านอากาศอย่างนุ่มเนียน', 'คลื่นแสงสีขาว-ทองกระจายความสดใสไปทั่วทิศ', 'นักรบทั้งสองผสานพลังเปิดเส้นทางสู่มหาวิหาร', 'ยอดหอคอยส่องประกายรับแสงตะวันเที่ยงวัน'] },
    { title: 'ลำแสงคู่เบิกฟ้ามหานครดารา', verbs: ['ลำแสงสีทองและครามรวมเป็นหนึ่งเดียวกลางฟ้า', 'เสียงดนตรีโหมขึ้นอย่างอบอุ่นและมีพลัง', 'ประตูคริสตัลเปิดออกเผยทางสู่ห้องโถงแห่งแสง', 'ความมุ่งมั่นนำพาทุกคนก้าวข้ามทุกขีดจำกัด'] },
    { title: 'วงแหวนสุริยันส่องสว่างนิรันดร์', verbs: ['วงแหวนทองคำส่องประกายเหนือยอดวิหารสีขาว', 'แสงบริสุทธิ์ชำระล้างม่านหมอกจนฟ้าใสกระจ่าง', 'ท่วงทำนองแห่งชัยชนะดังกังวานทั่วท้องฟ้า', 'ปราการแสงสะท้อนเฉดทองและฟ้าอย่างกลมกลืน'] },
    { title: 'ปลดปล่อยผนึกดาวตกคริสตัล', verbs: ['ผลึกคริสตัลแตกออกเป็นละอองดาวหลากสีสัน', 'คลื่นแสงอบอุ่นแผ่คลุมเหนือขุนเขาและทะเลเมฆ', 'สายรุ้งคู่พาดผ่านเหนือนครที่กลับมาสงบสุข', 'ความสดใสครองพื้นที่เต็มหน้าเรื่องราว'] },
    { title: 'เช้าวันใหม่เหนือสะพานหินอ่อน', verbs: ['เรือเหาะสีขาวล่องลอยกลับสู่ท่าเรืออย่างสงบ', 'สะพานหินอ่อนประดับดอกไม้แสงตลอดแนว', 'สายลมเย็นพัดผ่านยอดหอคอยยามรุ่งเช้า', 'ก้าวต่อสู่องก์สุดท้ายในแท็บ FINAL อย่างยิ่งใหญ่'] },
    { title: 'ปิดเล่มตำนาน 100 หน้าด้วยแสงสว่าง', verbs: ['ทุกเรื่องราวถูกจารึกด้วยรอยยิ้มและแรงบันดาลใจ', 'แสงอาทิตย์เจิดจ้าสาดส่องทั่วปฐพีนิรันดร์', 'ท่วงทำนองสุดท้ายคลี่คลายลงอย่างสงบงดงาม', 'เดินทางต่อสู่บทสรุป 100 ฉากใน FINAL!'] }
  ];

  // Clean poetic lines (ZERO dry bracket filler) for Tab 4 FINAL
  const FINAL_ACTS_TH = [
    { title: 'ศึกนภาเปิดฉากเหนือนครแสงอรุณ', lines: ['มหาวิหารคริสตัลจุดประกายพลังฟ้ารุ่ง', 'แนวป้องกันพลังงานกางออกรอบหอคอยหลวง', 'ลำแสงทอง-ครามสาดส่องทะเลเมฆยามเช้าสดใส', 'เสียงแตรออร์เคสตราขานรับบทสรุปอันยิ่งใหญ่'] },
    { title: 'กองเรือเหาะทะยานผ่านทะเลเมฆทอง', lines: ['เรือธงสีขาว-ทองเร่งเครื่องยนต์แสงขึ้นสู่ฟากฟ้า', 'ลำแสงพลาสมาพุ่งตัดผ่านแนวเมฆทองคำ', 'คลื่นช็อกเวฟกลางเวหาจุดประกายสายฟ้าสีทอง', 'ฝูงเรือรบแปรขบวนประสานกันอย่างสง่างาม'] },
    { title: 'ทลายม่านหมอกเปิดสู่ฟ้ากว้าง', lines: ['ลำแสงคู่ประสานเจาะผ่านม่านพลังให้คลี่คลาย', 'ผลึกแสงแตกกระจายดุจฝนดาวตกยามรุ่งสาง', 'กองเรือมุ่งหน้าเข้าสู่ใจกลางมหาอาณาจักร', 'แสงอาทิตย์สาดทะลุเข้ามาทั่วทุกมุมของท้องฟ้า'] },
    { title: 'ขบวนเรือแห่งความหวังมุ่งไปข้างหน้า', lines: ['ธงชัยสีฟ้า-ทองโบกสะบัดท่ามกลางสายลม', 'หอคอยสัญญาณรูนส่องแสงนำทางเต็มกำลัง', 'ประกายไฟสีทองวาดเส้นโค้งงดงามกลางอากาศ', 'จังหวะ Heroic Age เร่งพลังสู่มหาชัยชนะ'] },
    { title: 'ผู้พิทักษ์แห่งแสงเหินฟ้าประสานพลัง', lines: ['เกราะเงิน-ทองเปล่งประกายเจิดจ้ากลางนภา', 'คลื่นพลังสีครามกวาดล้างพายุจนฟ้าเปิดโล่ง', 'แนวหินลอยฟ้าส่องสว่างด้วยวงจรคริสตัลโบราณ', 'ทุกชีวิตในอาณาจักรเงยหน้าชมปาฏิหาริย์เบื้องบน'] },
    { title: 'ระบำสายฟ้าความเร็วแสง', lines: ['ทุกจังหวะการเคลื่อนไหววาดสายฟ้าสีฟ้าสดใส', 'วงคลื่นพลังงานซ้อนกันเป็นรัศมีสีรุ้งงดงาม', 'ประกายแสงทองคำสว่างไสวเต็มขอบเฟรม', 'พลังแห่งจินตนาการก้าวข้ามทุกข้อจำกัดได้สำเร็จ'] },
    { title: 'ซูเปอร์โนวาแสงทองเบิกฟ้าสู่อนาคต', lines: ['มวลพลังงานบริสุทธิ์รวมตัวที่ยอดปราสาทสูงสุด', 'ระเบิดลำแสงแห่งรุ่งอรุณสว่างทั่วจักรวาล', 'ยอดเขาหิมะเบื้องล่างทอแสงประกายดุจเพชร', 'ท้องฟ้าเปิดโล่งกลายเป็นสีครามสดใสสะอาดตา'] },
    { title: 'ม่านเมฆสลายสู่ท้องฟ้าครามอันสงบ', lines: ['แสงแดดยามเช้าสาดส่องอบอุ่นไปทั่วทุกทวีป', 'สายลมอ่อนพัดพากลีบแสงลอยเหนือหุบเขา', 'สายรุ้งกว้างพาดผ่านระหว่างหอคอยคริสตัล', 'กองเรือเหาะลดระดับลงอย่างนุ่มนวลและสง่างาม'] },
    { title: 'ปีกแสงทองสยายเหนือมหาวิหารน้ำตก', lines: ['แสงออโรราสีมรกตและฟ้าครามเต้นรำบนท้องฟ้า', 'น้ำตกคริสตัลและสะพานหินอ่อนเปล่งประกายระยิบระยับ', 'ธงชัยโบกไสวตลอดแนวกำแพงเมืองหลวงแห่งใหม่', 'ความสงบสุขและแรงบันดาลใจแผ่ซ่านไปทุกหัวใจ'] },
    { title: 'ขอบฟ้านิรันดร์ — บทสรุปอันยิ่งใหญ่', lines: ['นครลอยฟ้าตื่นขึ้นอย่างสมบูรณ์ใต้แสงแรกแห่งวัน', 'ทุกบทเรื่องราวหลอมรวมเป็นตำนานแห่งความสำเร็จ', 'ท่วงทำนอง Heroic Age บรรเลงปิดฉากอย่างสมศักดิ์ศรี', 'พร้อมวนกลับสู่จุดเริ่มต้นใหม่อย่างไม่มีที่สิ้นสุด'] }
  ];

  // =========================================================================
  // 2. STATE & DOM REFERENCES
  // =========================================================================
  const AUTO_SPEED_STD = { 0.5: 45, 1: 82, 2: 165 };   // DUO QUAD & MINECRAFT (~2.8-3.4s per stage/chapter)
  const AUTO_SPEED_LONG = { 0.5: 75, 1: 135, 2: 270 }; // BOOK & FINAL (~1.65s per scene / ~16.5s per Act)
  const MAX_USER_SCROLL_SPEED = 1400;
  const KB_THEMES = ['white', 'cyan', 'emerald', 'rgb'];

  const state = {
    tab: 'duo',
    duoPart: 1,
    mcPart: 1,
    bookPage: 1,
    finalScene: 1,
    lang: 'th',
    soundEnabled: true,
    audioUnlocked: false,
    volume: 0.84,
    autoScroll: false,
    autoSpeed: 1,
    ecoMode: false,
    isTransitioning: false,
    scrollY: 0,
    smoothScrollY: 0,
    targetUserY: 0,
    userScrollActive: false,
    pointerTiltX: 0,
    pointerTiltY: 0,
    hwOverride: { detached: false, folded: false, kbThemeIdx: 0, filmMode: false },
    typedText: '$ aether build --quad-oled --ready_',
    mcPrevChap: -1,
    lastRouteStr: '',
    lastDuoStageKey: '',
    lastMcChapKey: '',
    lastBookVolKey: '',
    lastFinalActKey: '',
    extNotified: false,
    pendingServerReload: false
  };

  const dom = {
    body: document.body,
    scrollProgress: document.getElementById('scroll-progress'),
    fadeCurtain: document.getElementById('page-fade-curtain'),
    audioUnlockPill: document.getElementById('audio-unlock-pill'),
    rtBanner: document.getElementById('rt-update-banner'),
    rtMsg: document.getElementById('rt-update-msg'),
    btnRtApply: document.getElementById('btn-rt-apply'),
    btnRtClose: document.getElementById('btn-rt-close'),

    tabs: document.querySelectorAll('.nav-tab[data-tab-target]'),
    panels: {
      duo: document.getElementById('panel-duo'),
      mc: document.getElementById('panel-mc'),
      book: document.getElementById('panel-book'),
      final: document.getElementById('panel-final')
    },

    btnAutoScroll: document.getElementById('btn-auto-scroll'),
    btnTopSound: document.getElementById('btn-top-sound'),
    topSoundIcon: document.getElementById('top-sound-icon'),
    topSoundLabel: document.getElementById('top-sound-label'),
    btnSettings: document.getElementById('btn-settings'),
    settingsPopover: document.getElementById('settings-popover'),
    btnSound: document.getElementById('btn-sound'),
    sliderVolume: document.getElementById('slider-volume'),
    btnLangTh: document.getElementById('btn-lang-th'),
    btnLangEn: document.getElementById('btn-lang-en'),
    btnPerf60: document.getElementById('btn-perf-60'),
    btnPerfEco: document.getElementById('btn-perf-eco'),
    offlineBadge: document.getElementById('offline-badge'),
    versionBadge: document.getElementById('version-badge'),
    inputLanUrl: document.getElementById('input-lan-url'),
    btnCheckRt: document.getElementById('btn-check-rt'),
    syncStatusLine: document.getElementById('sync-status-line'),

    audioDuo: document.getElementById('audio-duo'),
    audioMc: document.getElementById('audio-mc'),
    audioBook: document.getElementById('audio-book'),
    audioFinal: document.getElementById('audio-final'),

    // Tab 1: Duo Quad
    duoPartBtns: document.querySelectorAll('[data-duo-part]'),
    duoRoutePill: document.getElementById('duo-route-pill'),
    duoBgVideo: document.getElementById('duo-bg-video'),
    duoFoldVideo: document.getElementById('duo-fold-video'),
    duoXrayVideo: document.getElementById('duo-xray-video'),
    duoHeroAct: document.getElementById('duo-act-hero'),
    duoHeroCopy: document.getElementById('duo-hero-copy'),
    duoHeroTag: document.getElementById('duo-hero-tag'),
    duoHeroTitle: document.getElementById('duo-hero-title'),
    duoHeroSub: document.getElementById('duo-hero-sub'),
    duoScrollCue: document.getElementById('duo-scroll-cue'),
    duoFoldAct: document.getElementById('duo-act-fold'),
    duoStageArea: document.getElementById('duo-stage-area'),
    duoQuadRig: document.getElementById('duo-quad-rig'),
    duoLid: document.getElementById('duo-lid'),
    duoWingLeft: document.getElementById('duo-wing-left'),
    duoWingRight: document.getElementById('duo-wing-right'),
    wingLEra: document.getElementById('wing-l-era'),
    wingRSec: document.getElementById('wing-r-sec'),
    upperScreen: document.getElementById('upper-screen'),
    osBootLayer: document.getElementById('os-boot-layer'),
    osDesktopLayer: document.getElementById('os-desktop-layer'),
    osActiveAppName: document.getElementById('os-active-app-name'),
    osApps: document.querySelectorAll('.os-app'),
    liveTypedLine: document.getElementById('live-typed-line'),
    authRing: document.getElementById('auth-ring'),
    authIcon: document.getElementById('auth-icon'),
    authStatus: document.getElementById('auth-status'),
    authBarFill: document.getElementById('auth-bar-fill'),
    duoKeyboard: document.getElementById('duo-keyboard'),
    kbdEls: document.querySelectorAll('#duo-keyboard kbd'),
    hwBtns: document.querySelectorAll('.hw-btn[data-hw-action]'),
    duoPageVal: document.getElementById('duo-page-val'),
    duoFoldCaption: document.getElementById('duo-fold-caption'),
    duoStageTitle: document.getElementById('duo-stage-title'),
    duoStageDesc: document.getElementById('duo-stage-desc'),
    duoXrayAct: document.getElementById('duo-act-xray'),
    duoXrayCopy: document.getElementById('duo-xray-copy'),
    duoXrayTag: document.getElementById('duo-xray-tag'),
    duoBentoTag: document.getElementById('duo-bento-tag'),
    btnDuoNextPart: document.getElementById('btn-duo-next-part'),

    // Tab 2: Minecraft
    mcPartBtns: document.querySelectorAll('[data-mc-part]'),
    mcRoutePill: document.getElementById('mc-route-pill'),
    mcJourney: document.getElementById('mc-journey'),
    mcBgVideo: document.getElementById('mc-bg-video'),
    btnMcPlay: document.getElementById('btn-mc-play'),
    btnMcPace: document.getElementById('btn-mc-pace'),
    mcCanvas: document.getElementById('mc-fx-canvas'),
    mcDayLabel: document.getElementById('mc-day-label'),
    mcSuVal: document.getElementById('mc-su-val'),
    mcXpLvl: document.getElementById('mc-xp-lvl'),
    mcXpFill: document.getElementById('mc-xp-fill'),
    mcBossWrap: document.getElementById('mc-boss-wrap'),
    mcBossName: document.getElementById('mc-boss-name'),
    mcBossPct: document.getElementById('mc-boss-pct'),
    mcBossFill: document.getElementById('mc-boss-fill'),
    mcJumpDots: document.getElementById('mc-jump-dots'),
    mcStoryCard: document.getElementById('mc-story-card'),
    mcStoryStep: document.getElementById('mc-story-step'),
    mcStoryTitle: document.getElementById('mc-story-title'),
    mcStoryDesc: document.getElementById('mc-story-desc'),
    mcLessonCard: document.getElementById('mc-lesson-card'),
    mcLessonTitle: document.getElementById('mc-lesson-title'),
    mcLessonDesc: document.getElementById('mc-lesson-desc'),
    mcLessonsSummary: document.getElementById('mc-lessons-summary'),
    btnMcNextPart: document.getElementById('btn-mc-next-part'),

    // Tab 3: Book
    bookJourney: document.getElementById('book-journey'),
    bookBattleVideo: document.getElementById('book-battle-video'),
    bookSpecCanvas: document.getElementById('book-spec-canvas'),
    bookTimeVal: document.getElementById('book-time-val'),
    btnBookPlay: document.getElementById('btn-book-play'),
    btnBookPace: document.getElementById('btn-book-pace'),
    bookChTag: document.getElementById('book-ch-tag'),
    bookChTitle: document.getElementById('book-ch-title'),
    bookChText: document.getElementById('book-ch-text'),
    bookIntensityFill: document.getElementById('book-intensity-fill'),
    bookVolBtns: document.querySelectorAll('[data-book-vol]'),

    // Tab 4: Final
    finalJourney: document.getElementById('final-journey'),
    finalBattleVideo: document.getElementById('final-battle-video'),
    finalCanvas: document.getElementById('final-fx-canvas'),
    finalTimeVal: document.getElementById('final-time-val'),
    btnFinalPlay: document.getElementById('btn-final-play'),
    btnFinalPace: document.getElementById('btn-final-pace'),
    finalStoryOverlay: document.getElementById('final-story-overlay'),
    finalEyebrow: document.getElementById('final-eyebrow'),
    finalTitle: document.getElementById('final-title'),
    finalDesc: document.getElementById('final-desc'),
    finalActBtns: document.querySelectorAll('[data-final-act]'),

    toastWarning: document.getElementById('toast-warning'),
    extModal: document.getElementById('ext-warning-modal'),
    btnExtCopy: document.getElementById('btn-ext-copy'),
    btnExtDismiss: document.getElementById('btn-ext-dismiss')
  };

  function triggerKinetic(el) {
    if (!el) return;
    el.classList.remove('is-kinetic-enter');
    void el.offsetWidth;
    el.classList.add('is-kinetic-enter');
  }

  // =========================================================================
  // 3. AUDIBLE CHILL & ORCHESTRAL AUDIO ENGINE (NATIVE HTML5 MP3 + SOFT SFX)
  // =========================================================================
  class AetherAudioEngine {
    constructor() {
      this.ctx = null;
      this.master = null;
    }

    ensure() {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      if (!this.ctx) {
        this.ctx = new AC();
        this.master = this.ctx.createGain();
        this.master.gain.value = state.soundEnabled ? state.volume * 0.42 : 0.0001;
        this.master.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return true;
    }

    getActiveAudioEl() {
      if (state.tab === 'duo') return dom.audioDuo;
      if (state.tab === 'mc') return dom.audioMc;
      if (state.tab === 'book') return dom.audioBook;
      return dom.audioFinal;
    }

    allTracks() {
      return [dom.audioDuo, dom.audioMc, dom.audioBook, dom.audioFinal].filter(Boolean);
    }

    syncVolume() {
      const v = state.soundEnabled ? state.volume : 0;
      if (this.ctx && this.master) {
        this.master.gain.setTargetAtTime(Math.max(0.0001, v * 0.42), this.ctx.currentTime, 0.04);
      }
      for (const el of this.allTracks()) {
        el.muted = !state.soundEnabled;
        el.volume = v;
      }
    }

    updateUnlockPill() {
      if (!dom.audioUnlockPill) return;
      const active = this.getActiveAudioEl();
      const playing = Boolean(active && !active.paused);
      if (playing) state.audioUnlocked = true;
      dom.audioUnlockPill.classList.toggle('is-hidden', !state.soundEnabled || state.audioUnlocked || playing);
    }

    syncTabAudio() {
      const active = this.getActiveAudioEl();
      for (const el of this.allTracks()) {
        if (el !== active) el.pause();
      }
      this.syncVolume();
      if (!state.soundEnabled || !active) {
        this.updateTrackButtons();
        this.updateUnlockPill();
        return;
      }
      const p = active.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          state.audioUnlocked = true;
          this.updateTrackButtons();
          this.updateUnlockPill();
        }).catch(() => {
          this.updateTrackButtons();
          this.updateUnlockPill();
        });
      }
      this.updateTrackButtons();
    }

    updateTrackButtons() {
      if (dom.btnBookPlay && dom.audioBook) {
        dom.btnBookPlay.textContent = !dom.audioBook.paused ? '❚❚' : '▶';
      }
      if (dom.btnFinalPlay && dom.audioFinal) {
        dom.btnFinalPlay.textContent = !dom.audioFinal.paused ? '❚❚' : '▶';
      }
    }

    note(freq, dur, vol = 0.07, type = 'sine', cutoff = 2400) {
      if (!state.soundEnabled || !state.audioUnlocked || !this.ensure()) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const flt = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      flt.type = 'lowpass';
      flt.frequency.setValueAtTime(cutoff, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(flt); flt.connect(g); g.connect(this.master);
      osc.start(t); osc.stop(t + dur + 0.03);
    }

    sfxUiClick() { this.note(784, 0.07, 0.05, 'sine', 2600); }
    sfxKeyTap() { this.note(520 + Math.random() * 140, 0.045, 0.045, 'triangle', 1900); }
    sfxXpVictory() { [523.25, 659.25, 783.99].forEach((f, i) => setTimeout(() => this.note(f, 0.36, 0.07, 'sine', 2600), i * 70)); }
  }

  const audio = new AetherAudioEngine();

  function setSoundEnabled(on) {
    state.soundEnabled = Boolean(on);
    if (state.soundEnabled) audio.ensure();
    audio.syncTabAudio();

    dom.btnTopSound.classList.toggle('is-active', state.soundEnabled);
    dom.btnTopSound.setAttribute('aria-pressed', String(state.soundEnabled));
    dom.topSoundIcon.textContent = state.soundEnabled ? '🔊' : '🔇';
    dom.topSoundLabel.textContent = state.soundEnabled ? 'ON' : 'OFF';

    dom.btnSound.classList.toggle('is-active', state.soundEnabled);
    dom.btnSound.setAttribute('aria-pressed', String(state.soundEnabled));
    dom.btnSound.textContent = state.soundEnabled ? I18N[state.lang].soundOn : I18N[state.lang].soundOff;
  }

  function unlockAudioOnGesture() {
    if (!state.soundEnabled) return;
    audio.ensure();
    const active = audio.getActiveAudioEl();
    if (active && active.paused) audio.syncTabAudio();
    else if (active && !active.paused) {
      state.audioUnlocked = true;
      audio.updateUnlockPill();
    }
  }

  ['pointerdown', 'click', 'touchstart', 'keydown'].forEach((evt) => {
    window.addEventListener(evt, unlockAudioOnGesture, { capture: true, passive: true });
  });

  if (dom.audioUnlockPill) {
    dom.audioUnlockPill.addEventListener('click', (e) => {
      e.stopPropagation();
      state.audioUnlocked = true;
      setSoundEnabled(true);
      audio.sfxUiClick();
    });
  }

  // =========================================================================
  // 4. INTERACTIVE LIGHT-SPARK PARTICLE SYSTEM (REFINED MICRO-FX)
  // =========================================================================
  const sparks = [];
  function spawnSparks(x, y, color = '#7dd3fc', count = 12) {
    if (state.ecoMode) count = Math.min(5, count);
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 1.2 + Math.random() * 3.4;
      sparks.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 0.6,
        life: 1,
        r: 1.5 + Math.random() * 2.2,
        color
      });
    }
  }

  function setupCanvas(canvas, w, h) {
    const dpr = Math.min(window.devicePixelRatio || 1, state.ecoMode ? 1 : 2);
    const pw = Math.round(w * dpr);
    const ph = Math.round(h * dpr);
    if (canvas.width !== pw || canvas.height !== ph) { canvas.width = pw; canvas.height = ph; }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  }

  function drawParticleField(canvas, t, paletteA, paletteB) {
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 10) return;
    const ctx = setupCanvas(canvas, rect.width, rect.height);
    const w = rect.width;
    const h = rect.height;
    ctx.clearRect(0, 0, w, h);

    // Subtle drifting light motes
    const motes = state.ecoMode ? 10 : 20;
    for (let i = 0; i < motes; i++) {
      const mx = ((i * 117 + Math.sin(t * 0.6 + i) * 32 + t * 14) % w + w) % w;
      const my = h - ((i * 67 + t * (18 + (i % 4) * 6)) % h);
      ctx.fillStyle = i % 2 === 0 ? paletteA : paletteB;
      ctx.globalAlpha = 0.22 + 0.28 * Math.sin(t * 2.1 + i);
      ctx.beginPath();
      ctx.arc(mx, my, 1.6, 0, Math.PI * 2);
      ctx.fill();
    }

    // Interactive click/tap bursts
    for (let i = sparks.length - 1; i >= 0; i--) {
      const p = sparks[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.05;
      p.life -= 0.032;
      if (p.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  // Click/Tap anywhere on scene stage triggers refined spark burst + parallax
  window.addEventListener('pointermove', (e) => {
    const nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
    const ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    state.pointerTiltX = clamp(nx * 8, -8, 8);
    state.pointerTiltY = clamp(-ny * 4, -4, 4);
  }, { passive: true });

  window.addEventListener('pointerdown', (e) => {
    if (isInteractiveCtrl(e.target)) return;
    if (state.tab === 'mc' || state.tab === 'book' || state.tab === 'final') {
      const col = state.tab === 'mc' ? '#4ade80' : state.tab === 'book' ? '#7dd3fc' : '#fef08a';
      spawnSparks(e.clientX, e.clientY, col, 14);
      audio.sfxUiClick();
    }
  }, { passive: true });

  // =========================================================================
  // 5. FAST GOVERNED SCROLL, DYNAMIC ROUTING & FADE-TO-BLACK TRANSITIONS
  // =========================================================================
  const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothstep = (e0, e1, x) => {
    const t = clamp((x - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  };

  function jumpScrollImmediate(y) {
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const clamped = clamp(y, 0, maxScroll);
    state.userScrollActive = false;
    state.targetUserY = clamped;
    state.scrollY = clamped;
    state.smoothScrollY = clamped;
    window.scrollTo(0, clamped);
  }
  window.__aetherSetScroll = jumpScrollImmediate;

  function setAutoScroll(on) {
    state.autoScroll = Boolean(on);
    if (state.autoScroll) {
      state.userScrollActive = false;
      state.targetUserY = window.scrollY || 0;
    }
    dom.btnAutoScroll.classList.toggle('is-active', state.autoScroll);
    dom.btnAutoScroll.setAttribute('aria-pressed', String(state.autoScroll));
  }

  function isInteractiveCtrl(target) {
    return Boolean(target && target.closest && target.closest('header, aside, button, a, input, [role="dialog"], .part-switcher-bar, .inline-part-pills, .hw-control-bar, .mc-jump-dots, #duo-keyboard kbd'));
  }

  function syncUrl(pathname, push = false) {
    if (!location.protocol.startsWith('http')) return;
    if (pathname === state.lastRouteStr) return;
    state.lastRouteStr = pathname;
    try {
      if (push) history.pushState({ route: pathname }, '', pathname);
      else history.replaceState({ route: pathname }, '', pathname);
    } catch {}
  }

  function applyDuoPartMeta() {
    const p = DUO_PARTS[state.duoPart];
    const startP = p.offset + 1;
    const endP = p.offset + 15;
    if (dom.duoHeroTag) dom.duoHeroTag.textContent = p.heroTag;
    if (dom.duoHeroTitle) dom.duoHeroTitle.textContent = p.heroTitle;
    if (dom.duoHeroSub) dom.duoHeroSub.textContent = p.heroSub[state.lang] || p.heroSub.th;
    if (dom.duoXrayTag) dom.duoXrayTag.textContent = p.xrayTag;
    if (dom.duoBentoTag) dom.duoBentoTag.textContent = p.bentoTag;
    if (dom.duoRoutePill) dom.duoRoutePill.textContent = `${p.route} · ${String(startP).padStart(2, '0')}–${String(endP).padStart(2, '0')}`;
    dom.duoPartBtns.forEach((b) => b.classList.toggle('is-active', Number(b.getAttribute('data-duo-part')) === state.duoPart));
    if (dom.btnDuoNextPart) {
      dom.btnDuoNextPart.textContent = state.duoPart < 3
        ? (state.lang === 'en' ? `Continue to /pc${state.duoPart + 1} →` : `ไปต่อ PC ${state.duoPart + 1} (/pc${state.duoPart + 1}) →`)
        : (state.lang === 'en' ? 'Continue to MINECRAFT (/minecraft1) →' : 'ไปต่อ MINECRAFT (/minecraft1) →');
    }
  }

  function buildMcJumpDots() {
    if (!dom.mcJumpDots) return;
    dom.mcJumpDots.innerHTML = '';
    for (let i = 0; i < 12; i++) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'mc-dot-btn' + (i === 0 ? ' is-active' : '');
      b.setAttribute('aria-label', `Chapter ${i + 1}`);
      b.addEventListener('click', () => {
        if (!dom.mcJourney) return;
        const top = dom.mcJourney.offsetTop;
        const span = Math.max(1, dom.mcJourney.offsetHeight - window.innerHeight);
        jumpScrollImmediate(Math.round(top + span * ((i + 0.35) / 12)));
        const ch = MC_PARTS[state.mcPart].chapters[i];
        if (dom.mcBgVideo && ch && dom.mcBgVideo.duration) {
          dom.mcBgVideo.currentTime = clamp((ch.img / 12) * dom.mcBgVideo.duration, 0, dom.mcBgVideo.duration - 0.5);
        }
        audio.sfxUiClick();
      });
      dom.mcJumpDots.appendChild(b);
    }
  }

  function applyMcPartMeta() {
    if (dom.mcRoutePill) dom.mcRoutePill.textContent = MC_PARTS[state.mcPart].route;
    dom.mcPartBtns.forEach((b) => b.classList.toggle('is-active', Number(b.getAttribute('data-mc-part')) === state.mcPart));
    if (dom.btnMcNextPart) {
      dom.btnMcNextPart.textContent = state.mcPart < 3
        ? (state.lang === 'en' ? `Continue to /minecraft${state.mcPart + 1} →` : `ไปต่อ MC ภาค ${state.mcPart + 1} (/minecraft${state.mcPart + 1}) →`)
        : (state.lang === 'en' ? 'Continue to BOOK (/book1) →' : 'ไปต่อ BOOK (/book1) →');
    }
    renderMcLessonsSummary(state.lang);
  }

  function commitViewState({ tab, part, page = 1, pushUrl = true }) {
    state.tab = tab;
    if (tab === 'duo' && part) state.duoPart = clamp(part, 1, 3);
    if (tab === 'mc' && part) state.mcPart = clamp(part, 1, 3);

    dom.body.setAttribute('data-tab', tab);
    dom.tabs.forEach((btn) => {
      const active = btn.getAttribute('data-tab-target') === tab;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    Object.entries(dom.panels).forEach(([k, panel]) => {
      const show = k === tab;
      panel.hidden = !show;
      panel.classList.toggle('is-active', show);
    });

    applyDuoPartMeta();
    applyMcPartMeta();

    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if ((tab === 'book' || tab === 'final') && page > 1) {
      jumpScrollImmediate(Math.round(maxScroll * ((clamp(page, 1, 100) - 0.5) / 100)));
    } else {
      jumpScrollImmediate(0);
    }

    const targetRoute = tab === 'duo'
      ? `/pc${state.duoPart}`
      : tab === 'mc'
      ? `/minecraft${state.mcPart}`
      : tab === 'book'
      ? `/book${clamp(page, 1, 100)}`
      : `/final${clamp(page, 1, 100)}`;
    syncUrl(targetRoute, pushUrl);

    [dom.duoBgVideo, dom.duoFoldVideo, dom.duoXrayVideo].forEach((vid) => {
      if (!vid) return;
      if (tab === 'duo') requestAnimationFrame(() => vid.play().catch(() => {}));
      else vid.pause();
    });

    if (dom.mcBgVideo) {
      if (tab === 'mc') {
        requestAnimationFrame(() => {
          dom.mcBgVideo.muted = true;
          dom.mcBgVideo.play().catch(() => {});
        });
      } else {
        dom.mcBgVideo.pause();
      }
    }
    if (dom.bookBattleVideo) {
      if (tab === 'book') dom.bookBattleVideo.play().catch(() => {});
      else dom.bookBattleVideo.pause();
    }
    if (dom.finalBattleVideo) {
      if (tab === 'final') dom.finalBattleVideo.play().catch(() => {});
      else dom.finalBattleVideo.pause();
    }

    audio.syncTabAudio();
    triggerKinetic(dom.duoHeroCopy);
  }

  function transitionTo({ tab, part, page = 1, pushUrl = true, instant = false }) {
    if (!dom.panels[tab]) return;
    if (instant || !dom.fadeCurtain) {
      commitViewState({ tab, part, page, pushUrl });
      return;
    }
    if (state.isTransitioning) return;
    state.isTransitioning = true;

    dom.fadeCurtain.classList.add('is-black');
    window.setTimeout(() => {
      commitViewState({ tab, part, page, pushUrl });
      requestAnimationFrame(() => {
        dom.fadeCurtain.classList.remove('is-black');
        window.setTimeout(() => { state.isTransitioning = false; }, 280);
      });
    }, 260);
  }

  function parseRoutePath(pathname) {
    const m = /^\/(pc|minecraft|book|final)(\d+)\/?$/i.exec(pathname || '');
    if (!m) return { tab: 'duo', part: 1, page: 1 };
    const kind = m[1].toLowerCase();
    const num = Number(m[2]) || 1;
    if (kind === 'pc') return { tab: 'duo', part: clamp(num, 1, 3), page: 1 };
    if (kind === 'minecraft') return { tab: 'mc', part: clamp(num, 1, 3), page: 1 };
    if (kind === 'book') return { tab: 'book', part: 1, page: clamp(num, 1, 100) };
    return { tab: 'final', part: 1, page: clamp(num, 1, 100) };
  }

  window.addEventListener('popstate', () => {
    const target = parseRoutePath(location.pathname);
    transitionTo({ ...target, pushUrl: false });
  });

  // 3x Faster Wheel & Touch Controlled Scroll Governor
  window.addEventListener('wheel', (e) => {
    if (isInteractiveCtrl(e.target)) return;
    e.preventDefault();
    if (state.autoScroll) setAutoScroll(false);
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const cappedDelta = clamp(e.deltaY * 1.35, -360, 360);
    if (!state.userScrollActive) state.targetUserY = window.scrollY || 0;
    state.targetUserY = clamp(state.targetUserY + cappedDelta, 0, maxScroll);
    state.userScrollActive = true;
  }, { passive: false });

  let touchStartY = 0;
  let touchLastY = 0;
  let longPressTimer = null;
  window.addEventListener('touchstart', (e) => {
    if (isInteractiveCtrl(e.target) || e.touches.length !== 1) return;
    touchStartY = e.touches[0].clientY;
    touchLastY = touchStartY;
    if (state.autoScroll) setAutoScroll(false);
    clearTimeout(longPressTimer);
    longPressTimer = window.setTimeout(() => showWarningToast(), 480);
  }, { passive: true });

  window.addEventListener('touchmove', (e) => {
    clearTimeout(longPressTimer);
    if (isInteractiveCtrl(e.target) || e.touches.length !== 1) return;
    e.preventDefault();
    const curY = e.touches[0].clientY;
    const rawDelta = touchLastY - curY;
    touchLastY = curY;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const capped = clamp(rawDelta * 2.0, -300, 300);
    if (!state.userScrollActive) state.targetUserY = window.scrollY || 0;
    state.targetUserY = clamp(state.targetUserY + capped, 0, maxScroll);
    state.userScrollActive = true;
  }, { passive: false });

  window.addEventListener('touchend', () => clearTimeout(longPressTimer), { passive: true });
  window.addEventListener('touchcancel', () => clearTimeout(longPressTimer), { passive: true });

  function getSectionProgress(el) {
    if (!el) return 0;
    const r = el.getBoundingClientRect();
    const span = Math.max(1, r.height - window.innerHeight);
    return clamp(-r.top / span, 0, 1);
  }

  // Navigation Events (Tabs + Parts + Hardware Controls + Interactive QWERTY Keys)
  dom.tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab-target');
      audio.sfxUiClick();
      if (targetTab === state.tab) {
        if (targetTab === 'duo') transitionTo({ tab: 'duo', part: (state.duoPart % 3) + 1 });
        else if (targetTab === 'mc') transitionTo({ tab: 'mc', part: (state.mcPart % 3) + 1 });
      } else {
        transitionTo({
          tab: targetTab,
          part: targetTab === 'duo' ? state.duoPart : targetTab === 'mc' ? state.mcPart : 1
        });
      }
    });
  });

  dom.duoPartBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = Number(btn.getAttribute('data-duo-part')) || 1;
      audio.sfxUiClick();
      transitionTo({ tab: 'duo', part: p });
    });
  });

  dom.mcPartBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = Number(btn.getAttribute('data-mc-part')) || 1;
      audio.sfxUiClick();
      transitionTo({ tab: 'mc', part: p });
    });
  });

  if (dom.btnDuoNextPart) {
    dom.btnDuoNextPart.addEventListener('click', () => {
      audio.sfxUiClick();
      if (state.duoPart < 3) transitionTo({ tab: 'duo', part: state.duoPart + 1 });
      else transitionTo({ tab: 'mc', part: 1 });
    });
  }

  if (dom.btnMcNextPart) {
    dom.btnMcNextPart.addEventListener('click', () => {
      audio.sfxUiClick();
      if (state.mcPart < 3) transitionTo({ tab: 'mc', part: state.mcPart + 1 });
      else transitionTo({ tab: 'book', part: 1 });
    });
  }

  // Interactive Hardware Quick Action Bar (DUO QUAD)
  function syncHwButtons() {
    dom.hwBtns.forEach((b) => {
      const a = b.getAttribute('data-hw-action');
      if (a === 'quad') b.classList.toggle('is-active', !state.hwOverride.folded && !state.hwOverride.filmMode);
      else if (a === 'detach') b.classList.toggle('is-active', state.hwOverride.detached && !state.hwOverride.filmMode);
      else if (a === 'fold') b.classList.toggle('is-active', state.hwOverride.folded && !state.hwOverride.filmMode);
      else if (a === 'film') b.classList.toggle('is-active', state.hwOverride.filmMode);
    });
    if (dom.duoStageArea) {
      dom.duoStageArea.classList.toggle('is-film-mode', state.hwOverride.filmMode);
    }
  }

  dom.hwBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const action = btn.getAttribute('data-hw-action');
      audio.sfxUiClick();
      if (action === 'quad') {
        state.hwOverride.filmMode = false;
        state.hwOverride.folded = false;
        state.hwOverride.detached = false;
      } else if (action === 'detach') {
        state.hwOverride.filmMode = false;
        state.hwOverride.folded = false;
        state.hwOverride.detached = !state.hwOverride.detached;
      } else if (action === 'fold') {
        state.hwOverride.filmMode = false;
        state.hwOverride.folded = !state.hwOverride.folded;
      } else if (action === 'film') {
        state.hwOverride.filmMode = !state.hwOverride.filmMode;
      } else if (action === 'backlight') {
        state.hwOverride.kbThemeIdx = (state.hwOverride.kbThemeIdx + 1) % KB_THEMES.length;
        if (dom.duoKeyboard) {
          dom.duoKeyboard.setAttribute('data-kb-theme', KB_THEMES[state.hwOverride.kbThemeIdx]);
        }
      }
      syncHwButtons();
    });
  });

  // Real Interactive 64-Key Backlit QWERTY Typing (On-Screen Click OR Physical Keyboard!)
  function handleVirtualKeyInput(keyLabel) {
    const up = (keyLabel || '').toUpperCase();
    audio.sfxKeyTap();

    // Light up matching keycap(s) briefly
    dom.kbdEls.forEach((kEl) => {
      const attr = (kEl.getAttribute('data-key') || '').toUpperCase();
      if (attr === up || (up === ' ' && attr === ' ')) {
        kEl.classList.add('is-lit');
        window.setTimeout(() => kEl.classList.remove('is-lit'), 180);
      }
    });

    // Ensure 4-screen laptop wakes up cleanly to display typed input
    if (state.hwOverride.folded) {
      state.hwOverride.folded = false;
      syncHwButtons();
    }

    if (up === 'BACKSPACE') {
      const raw = state.typedText.replace(/_$/, '');
      state.typedText = (raw.length > 2 ? raw.slice(0, -1) : '$ ') + '_';
    } else if (up === 'ENTER') {
      state.typedText = '$ quad-sync --verified [OK] _';
    } else if (up === 'ESCAPE' || up === 'DELETE') {
      state.typedText = '$ aether ready_';
    } else if (up.length === 1) {
      const raw = state.typedText.replace(/_$/, '');
      const appended = raw.length >= 34 ? `$ ${up}` : `${raw}${up.toLowerCase()}`;
      state.typedText = `${appended}_`;
    }
    if (dom.liveTypedLine) dom.liveTypedLine.textContent = state.typedText;
  }

  dom.kbdEls.forEach((kEl) => {
    kEl.addEventListener('click', (e) => {
      e.stopPropagation();
      handleVirtualKeyInput(kEl.getAttribute('data-key') || kEl.textContent);
    });
  });

  dom.bookVolBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const volIdx = Number(btn.getAttribute('data-book-vol')) || 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      jumpScrollImmediate(Math.round(maxScroll * ((volIdx * 10 + 0.5) / 100)));
      audio.sfxUiClick();
    });
  });

  dom.finalActBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const actIdx = Number(btn.getAttribute('data-final-act')) || 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      jumpScrollImmediate(Math.round(maxScroll * ((actIdx * 10 + 0.5) / 100)));
      audio.sfxUiClick();
    });
  });

  if (dom.btnMcPlay && dom.mcBgVideo) {
    dom.btnMcPlay.addEventListener('click', () => {
      if (dom.mcBgVideo.paused) {
        dom.mcBgVideo.play().catch(() => {});
        dom.btnMcPlay.textContent = '❚❚';
        dom.btnMcPlay.classList.add('is-active');
      } else {
        dom.mcBgVideo.pause();
        dom.btnMcPlay.textContent = '▶';
        dom.btnMcPlay.classList.remove('is-active');
      }
      audio.sfxUiClick();
    });
  }
  if (dom.btnMcPace && dom.mcBgVideo) {
    dom.btnMcPace.addEventListener('click', () => {
      const fast = dom.mcBgVideo.playbackRate < 1.25;
      dom.mcBgVideo.playbackRate = fast ? 1.5 : 1.0;
      dom.btnMcPace.textContent = fast ? '1.5x' : '1x';
      audio.sfxUiClick();
    });
  }

  if (dom.btnBookPace && dom.bookBattleVideo) {
    dom.btnBookPace.addEventListener('click', () => {
      const fast = dom.bookBattleVideo.playbackRate < 1.25;
      dom.bookBattleVideo.playbackRate = fast ? 1.5 : 1.0;
      dom.btnBookPace.textContent = fast ? '1.5x' : '1x';
      audio.sfxUiClick();
    });
  }
  if (dom.btnFinalPace && dom.finalBattleVideo) {
    dom.btnFinalPace.addEventListener('click', () => {
      const fast = dom.finalBattleVideo.playbackRate < 1.25;
      dom.finalBattleVideo.playbackRate = fast ? 1.5 : 1.0;
      dom.btnFinalPace.textContent = fast ? '1.5x' : '1x';
      audio.sfxUiClick();
    });
  }

  dom.btnTopSound.addEventListener('click', () => setSoundEnabled(!state.soundEnabled));
  dom.btnSound.addEventListener('click', () => setSoundEnabled(!state.soundEnabled));
  dom.btnAutoScroll.addEventListener('click', () => {
    if (!state.autoScroll && !state.soundEnabled) setSoundEnabled(true);
    setAutoScroll(!state.autoScroll);
  });

  if (dom.btnBookPlay) {
    dom.btnBookPlay.addEventListener('click', () => {
      if (!state.soundEnabled) setSoundEnabled(true);
      else if (dom.audioBook.paused) dom.audioBook.play().catch(() => {});
      else dom.audioBook.pause();
      audio.updateTrackButtons();
    });
  }
  if (dom.btnFinalPlay) {
    dom.btnFinalPlay.addEventListener('click', () => {
      if (!state.soundEnabled) setSoundEnabled(true);
      else if (dom.audioFinal.paused) dom.audioFinal.play().catch(() => {});
      else dom.audioFinal.pause();
      audio.updateTrackButtons();
    });
  }

  dom.btnSettings.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = !dom.settingsPopover.classList.contains('is-open');
    dom.settingsPopover.classList.toggle('is-open', open);
    dom.settingsPopover.setAttribute('aria-hidden', String(!open));
    dom.btnSettings.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', (e) => {
    if (dom.settingsPopover.classList.contains('is-open') && !dom.settingsPopover.contains(e.target) && e.target !== dom.btnSettings) {
      dom.settingsPopover.classList.remove('is-open');
      dom.settingsPopover.setAttribute('aria-hidden', 'true');
      dom.btnSettings.setAttribute('aria-expanded', 'false');
    }
  });

  dom.sliderVolume.addEventListener('input', () => {
    state.volume = Number(dom.sliderVolume.value) / 100;
    audio.syncVolume();
  });

  document.querySelectorAll('[data-auto-speed]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-auto-speed]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      state.autoSpeed = Number(btn.getAttribute('data-auto-speed')) || 1;
      audio.sfxUiClick();
    });
  });

  function renderMcLessonsSummary(lang) {
    if (!dom.mcLessonsSummary) return;
    const chs = MC_PARTS[state.mcPart].chapters;
    dom.mcLessonsSummary.innerHTML = '';
    chs.forEach((c) => {
      const card = document.createElement('article');
      card.className = 'lesson-card glass-card';
      const h = document.createElement('h3');
      h.textContent = c.lesTitle;
      const p = document.createElement('p');
      p.textContent = c.lesDesc;
      card.appendChild(h);
      card.appendChild(p);
      dom.mcLessonsSummary.appendChild(card);
    });
  }

  function applyLanguage(lang) {
    state.lang = lang === 'en' ? 'en' : 'th';
    dom.btnLangTh.classList.toggle('is-active', state.lang === 'th');
    dom.btnLangEn.classList.toggle('is-active', state.lang === 'en');
    const dict = I18N[state.lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    dom.btnSound.textContent = state.soundEnabled ? dict.soundOn : dict.soundOff;
    applyDuoPartMeta();
    applyMcPartMeta();
  }

  dom.btnLangTh.addEventListener('click', () => { applyLanguage('th'); audio.sfxUiClick(); });
  dom.btnLangEn.addEventListener('click', () => { applyLanguage('en'); audio.sfxUiClick(); });
  dom.btnPerf60.addEventListener('click', () => { state.ecoMode = false; dom.btnPerf60.classList.add('is-active'); dom.btnPerfEco.classList.remove('is-active'); });
  dom.btnPerfEco.addEventListener('click', () => { state.ecoMode = true; dom.btnPerfEco.classList.add('is-active'); dom.btnPerf60.classList.remove('is-active'); });
  document.querySelectorAll('[data-warp-top]').forEach((btn) => {
    btn.addEventListener('click', () => { setAutoScroll(false); jumpScrollImmediate(0); audio.sfxUiClick(); });
  });

  // =========================================================================
  // 6. STRICT RIGHT-CLICK BLOCKING + DEVTOOLS GUARD + PHYSICAL KEYBOARD BRIDGE
  // =========================================================================
  let toastTimer = null;
  function showWarningToast() {
    dom.toastWarning.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => dom.toastWarning.classList.remove('is-visible'), 3000);
  }

  function isExtensionUrl(url) {
    if (!url || typeof url !== 'string') return false;
    const u = url.trim().toLowerCase();
    return u.startsWith('chrome-extension://') || u.startsWith('moz-extension://') || u.startsWith('edge-extension://');
  }

  function triggerExtensionNotice() {
    if (state.extNotified) return;
    state.extNotified = true;
    dom.extModal.classList.add('is-open');
    dom.extModal.setAttribute('aria-hidden', 'false');
  }

  function initProtection() {
    window.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      e.stopPropagation();
      showWarningToast();
    }, { capture: true });

    window.addEventListener('selectstart', (e) => { if (!isInteractiveCtrl(e.target)) e.preventDefault(); }, { capture: true });
    window.addEventListener('dragstart', (e) => e.preventDefault(), { capture: true });
    window.addEventListener('copy', (e) => { if (!isInteractiveCtrl(e.target)) { e.preventDefault(); showWarningToast(); } }, { capture: true });

    window.addEventListener('keydown', (e) => {
      const k = (e.key || '').toUpperCase();
      if (k === 'F12' || (e.ctrlKey && e.shiftKey && (k === 'I' || k === 'J' || k === 'C')) || (e.ctrlKey && k === 'U')) {
        e.preventDefault();
        showWarningToast();
        return;
      }
      if (['PageDown', 'PageUp', 'Home', 'End', 'ArrowDown', 'ArrowUp'].includes(e.key) && !isInteractiveCtrl(e.target)) {
        e.preventDefault();
        if (state.autoScroll) setAutoScroll(false);
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        let step = 0;
        if (e.key === 'ArrowDown') step = 280;
        else if (e.key === 'ArrowUp') step = -280;
        else if (e.key === 'PageDown') step = 620;
        else if (e.key === 'PageUp') step = -620;
        else if (e.key === 'Home') step = -maxScroll;
        else if (e.key === 'End') step = maxScroll;
        if (!state.userScrollActive) state.targetUserY = window.scrollY || 0;
        state.targetUserY = clamp(state.targetUserY + step, 0, maxScroll);
        state.userScrollActive = true;
        return;
      }
      // Route live alphanumeric / Space / Enter / Backspace presses onto the 3D QWERTY Keyboard!
      if (state.tab === 'duo' && !isInteractiveCtrl(e.target) && !e.ctrlKey && !e.metaKey) {
        if (e.key === ' ') e.preventDefault();
        if (e.key.length === 1 || ['Backspace', 'Enter', 'Escape'].includes(e.key)) {
          handleVirtualKeyInput(e.key);
        }
      }
    }, { capture: true });

    dom.btnExtCopy.addEventListener('click', () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText('chrome://extensions').then(() => { dom.btnExtCopy.textContent = '✓ chrome://extensions'; }).catch(() => {});
      }
    });
    dom.btnExtDismiss.addEventListener('click', () => {
      dom.extModal.classList.remove('is-open');
      dom.extModal.setAttribute('aria-hidden', 'true');
    });

    const obs = new MutationObserver((muts) => {
      for (const m of muts) {
        for (const node of m.addedNodes) {
          if (node.nodeType !== 1) continue;
          const src = node.getAttribute && (node.getAttribute('src') || node.getAttribute('href') || '');
          if (isExtensionUrl(src)) { triggerExtensionNotice(); return; }
        }
      }
    });
    obs.observe(document.documentElement, { childList: true, subtree: true });
  }

  // =========================================================================
  // 7. TAB 1 RENDER: DUO QUAD (/pc1..3 + REAL QWERTY 3D CHASSIS)
  // =========================================================================
  const OS_APP_TITLES = ['PRO STUDIO TERMINAL', '8K COLOR SUITE', 'AES-256 ENCLAVE'];

  function renderDuoTab() {
    const partObj = DUO_PARTS[state.duoPart];
    const p1 = getSectionProgress(dom.duoHeroAct);
    dom.duoHeroCopy.style.opacity = clamp(1 - p1 * 1.6, 0, 1).toFixed(3);
    dom.duoHeroCopy.style.transform = `translate3d(0, ${(-p1 * 36).toFixed(1)}px, 0)`;
    dom.duoScrollCue.style.opacity = clamp(1 - p1 * 3, 0, 1).toFixed(3);

    const p2 = getSectionProgress(dom.duoFoldAct);
    const stageIdx = clamp(Math.floor(p2 * 11.99), 0, 11);
    const globalPageNum = partObj.offset + stageIdx + 2;
    if (dom.duoPageVal) dom.duoPageVal.textContent = `${String(globalPageNum).padStart(2, '0')} / 45`;

    const st = partObj.stages[stageIdx];
    if (dom.wingLEra) dom.wingLEra.textContent = `PC-${state.duoPart} QUAD`;

    // Fast, crisp 4-Screen Origami Choreography + Hardware Control Overrides
    let openFrac = 1;
    let wingDeploy = 1;
    let screenOn = true;
    let unlocked = true;
    let osVisible = true;
    let magOut = 0;

    if (state.hwOverride.folded) {
      openFrac = 0.08;
      wingDeploy = 0;
      screenOn = false;
      unlocked = false;
      osVisible = false;
      magOut = 0;
    } else if (state.duoPart === 1) {
      openFrac = 0.25 + 0.75 * smoothstep(0.02, 0.14, p2);
      wingDeploy = smoothstep(0.08, 0.24, p2) * (1 - smoothstep(0.86, 0.96, p2));
      screenOn = p2 >= 0.06;
      unlocked = p2 >= 0.22;
      osVisible = p2 >= 0.24;
      magOut = state.hwOverride.detached ? 1 : smoothstep(0.54, 0.64, p2) * (1 - smoothstep(0.82, 0.92, p2));
    } else if (state.duoPart === 2) {
      openFrac = 1;
      wingDeploy = 1;
      magOut = state.hwOverride.detached ? 1 : smoothstep(0.4, 0.6, p2) * 0.85;
    } else {
      const foldEnd = smoothstep(0.88, 0.98, p2);
      openFrac = 1 - foldEnd * 0.9;
      wingDeploy = 1 - foldEnd;
      screenOn = foldEnd < 0.6;
      osVisible = foldEnd < 0.55;
      magOut = state.hwOverride.detached ? 1 : smoothstep(0.45, 0.68, p2) * (1 - foldEnd);
    }

    const lidRot = -86 + openFrac * 86;
    dom.duoLid.style.transform = `rotateX(${lidRot.toFixed(2)}deg)`;

    const wingAngle = 150 * (1 - wingDeploy);
    dom.duoWingLeft.style.transform = `rotateY(${wingAngle.toFixed(1)}deg)`;
    dom.duoWingRight.style.transform = `rotateY(${(-wingAngle).toFixed(1)}deg)`;
    const wingVis = clamp(wingDeploy * 1.4, 0, 1).toFixed(2);
    dom.duoWingLeft.style.opacity = wingVis;
    dom.duoWingRight.style.opacity = wingVis;

    dom.upperScreen.classList.toggle('is-on', screenOn);
    dom.authBarFill.style.transform = `scaleX(${unlocked ? 1 : 0.45})`;
    dom.authRing.classList.toggle('is-unlocked', unlocked);
    dom.authIcon.textContent = unlocked ? '🔓' : '🔒';
    dom.authStatus.textContent = unlocked ? 'AES-256 VERIFIED' : 'SCANNING KEY';
    if (dom.wingRSec) dom.wingRSec.textContent = unlocked ? 'VERIFIED ✓' : 'SEALED';

    dom.osBootLayer.style.opacity = osVisible ? '0' : '1';
    dom.osDesktopLayer.classList.toggle('is-visible', osVisible);
    const appIdx = (stageIdx + state.duoPart - 1) % 3;
    dom.osActiveAppName.textContent = OS_APP_TITLES[appIdx];
    dom.osApps.forEach((el, idx) => el.classList.toggle('is-visible', idx === appIdx));

    // Smooth Magnetic Keyboard Detachment to Expose Lower Touch Deck (SCR-04)
    dom.duoKeyboard.style.transform = `translate3d(0, ${(magOut * 54).toFixed(1)}px, ${(magOut * 75).toFixed(1)}px)`;
    dom.duoKeyboard.style.opacity = clamp(1 - magOut * 0.92, 0.08, 1).toFixed(3);
    dom.duoKeyboard.style.pointerEvents = magOut > 0.6 ? 'none' : 'auto';

    const rigScale = (0.94 + openFrac * 0.06) * (wingDeploy > 0.45 ? 0.91 : 1.0);
    const rotY = (-5 + p2 * 10) + state.pointerTiltX;
    const rotX = state.pointerTiltY;
    dom.duoQuadRig.style.transform = `scale(${rigScale.toFixed(3)}) rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg)`;

    const stageKey = `${state.duoPart}:${stageIdx}`;
    if (stageKey !== state.lastDuoStageKey) {
      state.lastDuoStageKey = stageKey;
      dom.duoStageTitle.textContent = st.title;
      dom.duoStageDesc.textContent = st.desc;
      triggerKinetic(dom.duoFoldCaption);
    }

    const p3 = getSectionProgress(dom.duoXrayAct);
    dom.duoXrayCopy.style.opacity = clamp(smoothstep(0.06, 0.45, p3), 0.3, 1).toFixed(3);
  }

  // =========================================================================
  // 8. TAB 2 RENDER: MINECRAFT (100% FULL-MOTION VIDEO + CLEAN PARALLAX)
  // =========================================================================
  function renderMcTab(t) {
    const partObj = MC_PARTS[state.mcPart];
    const p = getSectionProgress(dom.mcJourney);
    const chIdx = clamp(Math.floor(p * 11.99), 0, 11);
    const ch = partObj.chapters[chIdx];
    const activeSceneImg = ch.img;

    const tx = (state.pointerTiltX * 0.65).toFixed(1);
    const ty = (state.pointerTiltY * 0.65).toFixed(1);
    if (dom.mcBgVideo) {
      dom.mcBgVideo.style.transform = `scale(1.06) translate3d(${tx}px, ${ty}px, 0)`;
    }

    const chapKey = `${state.mcPart}:${chIdx}`;
    if (chapKey !== state.lastMcChapKey) {
      state.lastMcChapKey = chapKey;
      dom.mcDayLabel.textContent = ch.day;
      dom.mcSuVal.textContent = ch.su;
      dom.mcStoryStep.textContent = `MC ${state.mcPart} · ${String(partObj.offset + chIdx + 1).padStart(2, '0')} / 36`;
      dom.mcStoryTitle.textContent = ch.title;
      dom.mcStoryDesc.textContent = ch.desc;
      dom.mcLessonTitle.textContent = ch.lesTitle;
      dom.mcLessonDesc.textContent = ch.lesDesc;
      triggerKinetic(dom.mcStoryCard);
      triggerKinetic(dom.mcLessonCard);

      if (dom.mcBgVideo && dom.mcBgVideo.duration && Number.isFinite(dom.mcBgVideo.duration)) {
        const targetSec = clamp((activeSceneImg / 12) * dom.mcBgVideo.duration, 0, dom.mcBgVideo.duration - 0.6);
        if (Math.abs(dom.mcBgVideo.currentTime - targetSec) > 3.2) {
          dom.mcBgVideo.currentTime = targetSec;
        }
      }

      if (dom.mcJumpDots) {
        dom.mcJumpDots.querySelectorAll('.mc-dot-btn').forEach((d, di) => d.classList.toggle('is-active', di === chIdx));
      }
      if (activeSceneImg >= 10) audio.sfxXpVictory();
    }

    const lvl = Math.min(120, partObj.offset * 3 + 1 + Math.floor(p * 39));
    dom.mcXpLvl.textContent = `Lv. ${lvl}`;
    dom.mcXpFill.style.width = `${Math.round(8 + p * 92)}%`;

    const showBoss = state.mcPart === 1 && chIdx >= 9 && chIdx <= 10;
    dom.mcBossWrap.classList.toggle('is-visible', showBoss);
    if (showBoss) {
      const hp = chIdx === 10 ? 0 : Math.max(0, Math.round((1 - smoothstep(0.75, 0.84, p)) * 100));
      dom.mcBossPct.textContent = `${hp}%`;
      dom.mcBossFill.style.width = `${hp}%`;
      dom.mcBossName.textContent = hp === 0 ? 'DRAGON DEFEATED' : 'ENDER DRAGON';
    }

    drawParticleField(dom.mcCanvas, t, '#4ade80', '#fde047');
  }

  // =========================================================================
  // 9. TAB 3 & 4 RENDER: BOOK (/book1..100) & FINAL (/final1..100)
  // =========================================================================
  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }

  function renderBookTab(t) {
    const p = getSectionProgress(dom.bookJourney);
    const pageIdx = clamp(Math.floor(p * 99.99), 0, 99);
    const volIdx = Math.floor(pageIdx / 10);
    const beatIdx = pageIdx % 10;
    const v = BOOK_VOLS_TH[volIdx];

    state.bookPage = pageIdx + 1;
    syncUrl(`/book${state.bookPage}`, false);

    dom.bookChTag.textContent = `VOL ${ROMAN_10[volIdx]} · ${String(state.bookPage).padStart(3, '0')} / 100`;
    dom.bookChTitle.textContent = v.title;
    dom.bookChText.textContent = v.verbs[beatIdx % v.verbs.length];
    if (dom.bookIntensityFill) dom.bookIntensityFill.style.width = `${Math.round(10 + (state.bookPage / 100) * 90)}%`;

    dom.bookVolBtns.forEach((b, idx) => b.classList.toggle('is-active', idx === volIdx));
    const volKey = `v${volIdx}`;
    if (volKey !== state.lastBookVolKey) {
      state.lastBookVolKey = volKey;
      triggerKinetic(dom.bookChTitle);
    }

    if (dom.audioBook) {
      dom.bookTimeVal.textContent = `${formatTime(dom.audioBook.currentTime)} / ${formatTime(dom.audioBook.duration || 118)}`;
    }
    drawParticleField(dom.bookSpecCanvas, t, '#7dd3fc', '#fde047');
  }

  function renderFinalTab(t) {
    const p = getSectionProgress(dom.finalJourney);
    const sceneIdx = clamp(Math.floor(p * 99.99), 0, 99);
    const actIdx = Math.floor(sceneIdx / 10);
    const beatIdx = sceneIdx % 10;
    const act = FINAL_ACTS_TH[actIdx];

    state.finalScene = sceneIdx + 1;
    syncUrl(`/final${state.finalScene}`, false);

    dom.finalEyebrow.textContent = `ACT ${ROMAN_10[actIdx]} · ${String(state.finalScene).padStart(3, '0')} / 100`;
    dom.finalTitle.textContent = act.title;
    dom.finalDesc.textContent = act.lines[beatIdx % act.lines.length];
    dom.finalActBtns.forEach((b, idx) => b.classList.toggle('is-active', idx === actIdx));

    const actKey = `a${actIdx}`;
    if (actKey !== state.lastFinalActKey) {
      state.lastFinalActKey = actKey;
      triggerKinetic(dom.finalStoryOverlay);
    }

    if (dom.audioFinal) {
      dom.finalTimeVal.textContent = `${formatTime(dom.audioFinal.currentTime)} / ${formatTime(dom.audioFinal.duration || 97)}`;
    }
    drawParticleField(dom.finalCanvas, t, '#7dd3fc', '#fef08a');
  }

  // =========================================================================
  // 10. OFFLINE PWA + REAL-TIME SSE / LAN / APK UPDATE ENGINE
  // =========================================================================
  function registerOfflineSw() {
    if (!('serviceWorker' in navigator)) {
      if (dom.offlineBadge) dom.offlineBadge.textContent = 'PWA: LOCAL';
      return;
    }
    if (location.protocol === 'file:') {
      if (dom.offlineBadge) dom.offlineBadge.textContent = 'APK OFFLINE ✓';
      return;
    }
    navigator.serviceWorker.register('./sw.js').then(() => navigator.serviceWorker.ready).then(() => {
      if (dom.offlineBadge) dom.offlineBadge.textContent = 'OFFLINE READY ✓';
    }).catch(() => {
      if (dom.offlineBadge) dom.offlineBadge.textContent = 'ONLINE ONLY';
    });
  }

  function showRtBanner(msg, isReload) {
    state.pendingServerReload = Boolean(isReload);
    dom.rtMsg.textContent = msg;
    dom.rtBanner.classList.add('is-open');
    dom.rtBanner.setAttribute('aria-hidden', 'false');
  }

  async function checkRealtimeManifest() {
    const customUrl = (dom.inputLanUrl && dom.inputLanUrl.value.trim()) || './version.json';
    try {
      if (window.AndroidApp && typeof window.AndroidApp.saveUpdateUrl === 'function' && dom.inputLanUrl && dom.inputLanUrl.value.trim()) {
        window.AndroidApp.saveUpdateUrl(dom.inputLanUrl.value.trim());
        window.AndroidApp.checkAppUpdate(dom.inputLanUrl.value.trim());
      }
      const res = await fetch(`${customUrl}${customUrl.includes('?') ? '&' : '?'}t=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) return;
      const info = await res.json();
      if (dom.syncStatusLine) dom.syncStatusLine.textContent = `Synced v${info.versionName || APP_VERSION_NAME} (Build ${info.versionCode || APP_VERSION_CODE})`;
      if (Number(info.versionCode) > APP_VERSION_CODE) {
        showRtBanner(`พบเวอร์ชันใหม่ v${info.versionName}`, true);
      }
    } catch {
      if (dom.syncStatusLine) dom.syncStatusLine.textContent = navigator.onLine ? 'Standby' : 'Offline Mode Active';
    }
  }

  function initRealtimeSync() {
    if (window.AndroidApp && typeof window.AndroidApp.getAppVersionInfo === 'function') {
      try {
        const info = JSON.parse(window.AndroidApp.getAppVersionInfo());
        if (dom.versionBadge) dom.versionBadge.textContent = `v${info.versionName || APP_VERSION_NAME}`;
        if (dom.inputLanUrl && info.savedUpdateUrl) dom.inputLanUrl.value = info.savedUpdateUrl;
      } catch {}
    }

    window.onAetherUpdateCheckResult = (jsonStr) => {
      try {
        const res = JSON.parse(jsonStr);
        if (res.ok && res.hasUpdate && res.apkUrl) {
          showRtBanner(`อัปเดต APK v${res.latestVersionName} พร้อมติดตั้ง`, false);
          dom.btnRtApply.onclick = () => {
            if (window.AndroidApp && typeof window.AndroidApp.downloadAndInstallUpdate === 'function') {
              window.AndroidApp.downloadAndInstallUpdate(res.apkUrl);
            }
          };
        }
      } catch {}
    };

    if (location.protocol.startsWith('http') && typeof EventSource !== 'undefined') {
      try {
        const es = new EventSource('./api/events');
        es.addEventListener('update', () => showRtBanner('เซิร์ฟเวอร์อัปเดตเรียลไทม์ — รีเฟรชเพื่อรับเวอร์ชันล่าสุด', true));
        es.onerror = () => es.close();
      } catch {}
    }

    dom.btnCheckRt.addEventListener('click', checkRealtimeManifest);
    dom.btnRtApply.addEventListener('click', () => { if (state.pendingServerReload) location.reload(); });
    dom.btnRtClose.addEventListener('click', () => {
      dom.rtBanner.classList.remove('is-open');
      dom.rtBanner.setAttribute('aria-hidden', 'true');
    });

    if (location.protocol.startsWith('http')) {
      window.setInterval(checkRealtimeManifest, 30000);
    }
  }

  // =========================================================================
  // 11. MAIN 60FPS ANIMATION, PERSISTENT AUTO SEQUENCE & FAST GOVERNOR
  // =========================================================================
  let lastTime = performance.now();

  function advanceAutoSequence() {
    if (state.isTransitioning) return;
    if (state.tab === 'duo') {
      if (state.duoPart < 3) transitionTo({ tab: 'duo', part: state.duoPart + 1 });
      else transitionTo({ tab: 'mc', part: 1 });
    } else if (state.tab === 'mc') {
      if (state.mcPart < 3) transitionTo({ tab: 'mc', part: state.mcPart + 1 });
      else transitionTo({ tab: 'book', part: 1 });
    } else if (state.tab === 'book') {
      transitionTo({ tab: 'final', part: 1 });
    } else {
      transitionTo({ tab: 'duo', part: 1 });
    }
  }

  function tick(now) {
    const dt = Math.max(1, Math.min(50, now - lastTime));
    lastTime = now;
    const t = now * 0.001;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

    if (state.autoScroll && !state.isTransitioning) {
      const speedMap = (state.tab === 'book' || state.tab === 'final') ? AUTO_SPEED_LONG : AUTO_SPEED_STD;
      const px = (speedMap[state.autoSpeed] || speedMap[1]) * (dt / 1000);
      const next = Math.min(maxScroll, (window.scrollY || 0) + px);
      window.scrollTo(0, next);
      if (next >= maxScroll - 2) {
        advanceAutoSequence();
      }
    } else if (state.userScrollActive) {
      const cur = window.scrollY || 0;
      const diff = state.targetUserY - cur;
      const maxStep = MAX_USER_SCROLL_SPEED * (dt / 1000);
      if (Math.abs(diff) <= 0.8) {
        window.scrollTo(0, state.targetUserY);
        state.userScrollActive = false;
      } else {
        const move = clamp(diff * 0.28, -maxStep, maxStep);
        window.scrollTo(0, cur + move);
      }
    }

    state.scrollY = window.scrollY || 0;
    state.smoothScrollY = lerp(state.smoothScrollY, state.scrollY, 0.35);
    dom.scrollProgress.style.transform = `scaleX(${clamp(state.smoothScrollY / maxScroll, 0, 1).toFixed(4)})`;

    if (state.tab === 'duo') renderDuoTab();
    else if (state.tab === 'mc') renderMcTab(t);
    else if (state.tab === 'book') renderBookTab(t);
    else if (state.tab === 'final') renderFinalTab(t);

    audio.updateUnlockPill();
    requestAnimationFrame(tick);
  }

  // Boot cleanly & apply initial URL route (/pc1..3, /minecraft1..3, /book1..100, /final1..100)
  buildMcJumpDots();
  applyLanguage('th');
  initProtection();
  registerOfflineSw();
  initRealtimeSync();
  const initialRoute = parseRoutePath(location.pathname);
  commitViewState({ ...initialRoute, pushUrl: false });
  requestAnimationFrame(tick);
})();
