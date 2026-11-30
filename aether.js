(() => {
  'use strict';

  const APP_VERSION_CODE = 4;
  const APP_VERSION_NAME = '4.0.0';

  // =========================================================================
  // 1. I18N DICTIONARY (TH + EN)
  // =========================================================================
  const I18N = {
    th: {
      setSound: 'เสียงและเพลง (WAV + SFX)',
      soundOff: 'OFF',
      soundOn: 'ON',
      setVol: 'ความดัง',
      setAutoSpeed: 'ความเร็ว Auto',
      setLang: 'ภาษา',
      setPerf: 'กราฟิก',
      checkNow: 'เช็กอัปเดต',
      rtNewBuild: 'พบการอัปเดตเรียลไทม์ใหม่พร้อมใช้งาน',
      rtApply: 'อัปเดตทันที',
      duoHeroSub: 'จากจารึกยุคโบราณสู่คอมพิวเตอร์พับ 4 จอเชื่อมต่อสมบูรณ์แบบ พับเก็บง่ายและถอดรหัส AES-256',
      duoXrayTitle: 'สถาปัตยกรรม 4 จอและซิลิคอนระดับโปร',
      duoBentoTitle: 'เชื่อมทั้ง 4 จอเป็นหนึ่งเดียว และพับเก็บได้ภายในวินาทีเดียว',
      bento1Title: 'ปีกจอคู่ + จอหลัก + ทัชเด็ค',
      bento1Desc: 'กางออกเต็มตา 4 หน้าจอพร้อมกันและพับเก็บซ้อนทับกันอย่างกะทัดรัด',
      bento2Title: 'LTPO OLED เชื่อมต่อไร้ดีเลย์',
      bento2Desc: 'บัสความเร็วแสง 80Gbps แสดงผลประสานทั้ง 4 จออย่างลื่นไหล',
      bento3Title: 'แบตเตอรี่กราฟีนความหนาแน่นสูง',
      bento3Desc: 'พลังงานต่อเนื่องยาวนาน พร้อมระบบระบายความร้อนห้องไอ',
      bento4Title: 'Zero-Trust Enclave + MagKeys',
      bento4Desc: 'ถอดรหัสฮาร์ดแวร์อัตโนมัติพร้อมคีย์บอร์ดแม่เหล็กถอดแยก',
      warpTop: 'กลับขึ้นด้านบน',
      mcDiscTitle: 'หมายเหตุ:',
      mcDiscBody: 'ผลงานนี้เป็นเว็บโต้ตอบแนวแฟนเมด ไม่มีส่วนเกี่ยวข้องกับ Mojang Studios, Microsoft, ผู้สร้าง Minecraft หรือผู้พัฒนา Create Mod',
      mcLessonHdr: '💡 MINECRAFT สอนอะไรเราในฉากนี้?',
      mcLessonsTitle: 'บทเรียนชีวิตจากการผจญภัยและสร้างกลไกใน Minecraft',
      mcLessonsSub: 'ทุกฉากด้านบนสอดแทรกข้อคิดทั้ง 12 บทเรียนให้เห็นสดๆ ระหว่างเดินทาง',
      mcDiscFooter: 'ข้อจำกัดความรับผิดชอบ: ผลงานนี้เป็นสื่อโต้ตอบแฟนเมดเพื่อการศึกษาและความคิดสร้างสรรค์เท่านั้น ไม่มีส่วนเกี่ยวข้องหรือได้รับการรับรองจาก Mojang AB, Mojang Studios, Microsoft Corporation หรือทีมผู้สร้าง Create Mod แต่อย่างใด',
      rcWarn: 'ห้ามคลิกขวา กดค้าง หรือคัดลอกโครงสร้างหน้าเว็บในทุกหน้า',
      extTitle: 'ตรวจพบ Chrome Extension ที่ปรับแต่งหน้าเว็บ',
      extDesc: 'กรุณาปิด Extension ที่สร้างเองหรือ Extension ปลดล็อกคลิกขวาในหน้า chrome://extensions แล้วโหลดหน้านี้อีกครั้ง',
      extCopy: 'คัดลอก chrome://extensions',
      extGuide: 'ดูวิธีปิด Extension',
      extDismiss: 'รับทราบ',
      museums: [
        { badge: 'ARCHIVE 01 // 3200 BCE · MESOPOTAMIA', title: 'กระดานดินเหนียวและบานพับยุคโบราณ', desc: 'อารยธรรมโบราณสร้างแผ่นไม้พับสองหน้าสำหรับจดบันทึกและคำนวณ เป็นต้นกำเนิดแนวคิดคอมพิวเตอร์พับได้ในอีก 5,000 ปีต่อมา', artifact: 'Sumerian Folding Diptych', ratio: '1 Glyph / Min', link: 'Dual-Leaf Hinge Origin' },
        { badge: 'ARCHIVE 02 // 1837 CE · INDUSTRIAL', title: 'เครื่องกลเฟืองทองเหลืองวิเคราะห์ข้อมูล', desc: 'การเชื่อมต่อกลไกเฟืองเข้าหากันอย่างแม่นยำเป็นรากฐานเดียวกับบานพับไทเทเนียม 4 จอที่ประสานมุมพับระดับมิลลิเมตร', artifact: 'Analytical Brass Gear', ratio: '60 Ops / Min', link: 'Precision Torque Synchro' },
        { badge: 'ARCHIVE 03 // 1981–2026 · QUANTUM ERA', title: 'วิวัฒนาการสู่ยุคซิลิคอนและ AETHER QUAD', desc: 'จากหน้าจอเดี่ยวสู่ปีกจอ OLED คู่ซ้าย-ขวาที่กางออกเชื่อมต่อทั้ง 4 จอและพับเก็บใส่กระเป๋าได้ในพริบตา', artifact: 'AETHER 4-Display Bus', ratio: '40T Ops / Sec', link: '80 Gbps Quad Matrix' }
      ],
      duoStages: [
        { tag: 'PAGE 02 // ANCIENT ARCHIVE', title: 'บันทึกยุคโบราณ: จุดเริ่มต้นของเครื่องพับ', desc: 'แนวคิดหน้าคู่พับเก็บได้ถือกำเนิดตั้งแต่สมัยเมโสโปเตเมีย' },
        { tag: 'PAGE 03 // MECHANICAL HERITAGE', title: 'ยุคปฏิวัติกลไก: แม่นยำทุกรอบเฟือง', desc: 'วิวัฒนาการสู่บานพับไทเทเนียมเกรด 5 ที่ทนทานกว่า 500,000 ครั้ง' },
        { tag: 'PAGE 04 // PRECISION UNLOCK', title: 'เปิดฝาเครื่องไทเทเนียมหลัก (0° → 115°)', desc: 'ปลุกจอ OLED 240Hz และเตรียมแผงเชื่อมต่อปีกจอซ้าย-ขวา' },
        { tag: 'PAGE 05 // QUAD WINGS DEPLOY', title: 'กางปีกจอ OLED ซ้าย-ขวาเชื่อมต่อครบ 4 จอ', desc: 'ปีกจอ 165Hz ทั้งสองข้างคลี่ออกเชื่อมต่อเป็นระบบเดียว 180°' },
        { tag: 'PAGE 06 // KERNEL SYNCHRONIZATION', title: 'ซิงค์เคอร์เนล AETHER OS ทั้ง 4 หน้าจอ', desc: 'ตรวจสอบความพร้อมบัสแสง 80Gbps ครบทั้ง Center, Left, Right และ Touch Deck' },
        { tag: 'PAGE 07 // AES-256 DECRYPTION', title: 'ถอดรหัส Zero-Trust Enclave อัตโนมัติ', desc: 'ยืนยันคีย์ความปลอดภัยระดับฮาร์ดแวร์ก่อนเข้าสู่ระบบปฏิบัติการ' },
        { tag: 'PAGE 08 // SYSTEM I: NEURAL CORE', title: 'ระบบ AETHER Neural Core Monitor', desc: 'แสดงผล 16 คอร์ประมวลผลและอุณหภูมิความเย็นแบบเรียลไทม์ทั้ง 4 จอ' },
        { tag: 'PAGE 09 // SYSTEM II: QUAD STUDIO', title: 'ระบบ Quad Creative & 3D Workstation', desc: 'เรนเดอร์ 3D จอบน ไทม์ไลน์จอซ้าย คอนโทรลจอล่าง และ Telemetry จอขวา' },
        { tag: 'PAGE 10 // SYSTEM III: SECURITY VAULT', title: 'ระบบ Security Vault ป้องกันการแทรกแซง', desc: 'แยกส่วนประมวลผลปลอดภัยระดับฮาร์ดแวร์สำหรับงานสำคัญ' },
        { tag: 'PAGE 11 // MAG-KEYS DETACH', title: 'ถอดคีย์บอร์ดแม่เหล็กเพื่อโหมดสัมผัสเต็มตัว', desc: 'ปลดสลักแม่เหล็กเผยหน้าจอ Touch Deck จอล่างอย่างคล่องตัว' },
        { tag: 'PAGE 12 // ORIGAMI COMPACT FOLD', title: 'พับเก็บทั้ง 4 จอให้บางเฉียบพกพาง่าย', desc: 'ปีกจอซ้าย-ขวาพับซ้อนแนบสนิทด้านหลังก่อนปิดฝาพกพาได้ทุกที่' },
        { tag: 'PAGE 13 // ACOUSTIC & VAPOR LOCK', title: 'ล็อกบานพับอัตโนมัติพร้อมระบบสแตนด์บาย', desc: 'ตัวเครื่องล็อกพลังงานและพร้อมกางใช้งานใหม่ใน 0.3 วินาที' }
      ],
      mcChapters: [
        { day: 'DAY 01', tag: 'DAWN SPAWN', su: '0 SU', title: 'รุ่งอรุณแรก — ก้าวสู่โลกแห่งบล็อก', desc: 'เริ่มต้นจากมือเปล่าท่ามกลางธรรมชาติ เพื่อเรียนรู้การพึ่งพาตัวเอง', lesTitle: '1. กล้าเริ่มต้นจากศูนย์', lesDesc: 'ทุกคนล้วนเริ่มจากมือเปล่า ความสำเร็จเริ่มจากการลงมือก้าวแรกอย่างตั้งใจ' },
        { day: 'DAY 02', tag: 'FIRST NIGHT', su: '16 SU', title: 'ค่ำคืนแรก — จุดคบเพลิงสร้างที่พัก', desc: 'สร้างบ้านไม้หลังเล็กและจุดไฟป้องกันภัยก่อนพระอาทิตย์ลับขอบฟ้า', lesTitle: '2. การวางแผนรับมือความมืด', lesDesc: 'เตรียมความพร้อมล่วงหน้าก่อนปัญหาจะมาถึง คือกุญแจสำคัญของการอยู่รอด' },
        { day: 'DAY 14', tag: 'DEEP CAVERN', su: '128 SU', title: 'ถ้ำลึก — ขุดค้นเพชรเม็ดแรก', desc: 'ค่อยๆ ขุดผ่านหินแกรนิตท่ามกลางธารลาวาเพื่อค้นพบแร่เพชรสีฟ้า', lesTitle: '3. ความอดทนรอคอยจังหวะ', lesDesc: 'สิ่งที่ล้ำค่าไม่ได้อยู่ที่ผิวดิน ต้องอาศัยความเพียรและการขุดค้นอย่างระมัดระวัง' },
        { day: 'DAY 28', tag: 'WATERWHEEL MILL', su: '512 SU', title: 'กลไก Create — กังหันน้ำและชุดเฟือง', desc: 'ใช้กระแสน้ำตกหมุนกังหันไม้ ส่งแรงบิดผ่านเฟืองทองเหลืองเข้าสู่โรงสีอัตโนมัติ', lesTitle: '4. ใช้พลังธรรมชาติอย่างสร้างสรรค์', lesDesc: 'เปลี่ยนแรงไหลของน้ำให้กลายเป็นพลังงานสะอาดด้วยการออกแบบที่ชาญฉลาด' },
        { day: 'DAY 42', tag: 'SKY WINDMILL', su: '2,048 SU', title: 'กังหันลมยักษ์ — แรงขับเคลื่อนเหนือทุ่งทอง', desc: 'สร้างใบพัดลมสูงเสียดฟ้าส่งพลังงานกลเลี้ยงทั้งหมู่บ้านและสายพานลำเลียง', lesTitle: '5. มองภาพใหญ่และต่อยอดระบบ', lesDesc: 'เมื่อระบบย่อยทำงานได้ดี การขยายสเกลให้ใหญ่ขึ้นจะช่วยผ่อนแรงทุกคนในทีม' },
        { day: 'DAY 56', tag: 'BRASS CATHEDRAL', su: '8,192 SU', title: 'โรงงานทองเหลือง — แขนกลและหม้อต้มไอน้ำ', desc: 'เชื่อมหม้อต้มทองแดง สายพาน และแขนกลทองเหลืองผลิตชิ้นส่วนระดับสูงอัตโนมัติ', lesTitle: '6. วิศวกรรมและการแก้ปัญหาเป็นระบบ', lesDesc: 'งานซับซ้อนจะสำเร็จได้เมื่อเราแบ่งเป็นขั้นตอน เชื่อมต่อแต่ละฟันเฟืองให้ประสานกัน' },
        { day: 'DAY 68', tag: 'STEAM EXPRESS', su: '16,384 SU', title: 'รถไฟไอน้ำ — ข้ามสะพานหินสู่แดนไกล', desc: 'วางรางรถไฟบนสะพานโค้งเหนือหุบเขา พาทรัพยากรข้ามภูมิประเทศอันกว้างใหญ่', lesTitle: '7. สร้างสะพานเชื่อมโอกาสใหม่', lesDesc: 'อย่าปล่อยให้ความไกลเป็นอุปสรรค การสร้างเส้นทางเชื่อมโยงเปิดโลกได้ไม่รู้จบ' },
        { day: 'DAY 75', tag: 'NETHER GATE', su: '24,576 SU', title: 'ประตูนรก — รวบรวมพลังสู่ The End', desc: 'ก้าวข้ามประตูออบซิเดียนสีม่วง เก็บ Blaze Rod เพื่อเตรียมกุญแจสู่มิติสุดท้าย', lesTitle: '8. ความกล้าเผชิญความเสี่ยงที่คำนวณแล้ว', lesDesc: 'แม้ต้องเข้าสู่ดินแดนอันตราย หากเตรียมเกราะและแผนสำรองไว้ย่อมผ่านไปได้' },
        { day: 'DAY 84', tag: 'ANCIENT STRONGHOLD', su: '32,768 SU', title: 'ปราการโบราณ — เปิดประตูมิติ End', desc: 'ตามแสง Eye of Ender ลงสู่ห้องโถงหินโบราณ วางดวงตาทั้ง 12 ดวงเข้ากรอบประตู', lesTitle: '9. ความละเอียดรอบคอบก่อนศึกใหญ่', lesDesc: 'ชิ้นส่วนเล็กๆ ทุกชิ้นล้วนสำคัญ ขาดไปเพียงหนึ่งดวงประตูสู่เป้าหมายก็ยังไม่เปิด' },
        { day: 'DAY 92', tag: 'THE END BOSS', su: '65,536 SU', title: 'ศึกตัดสิน — ทำลายคริสตัลปราบมังกร', desc: 'ยิงธนูทำลาย End Crystal บนเสาออบซิเดียน และปราบ Ender Dragon บนเกาะลอยฟ้า', lesTitle: '10. ก้าวข้ามความกลัวและจัดการต้นตอปัญหา', lesDesc: 'การทำลายคริสตัลที่คอยฟื้นพลังมังกร สอนให้เราแก้ปัญหาที่ต้นเหตุก่อนเผชิญหน้า' },
        { day: 'DAY 98', tag: 'DRAGON DEFEATED', su: '81,920 SU', title: 'ชัยชนะ — วิหารแสงบีคอนและ XP มหาศาล', desc: 'แสงชัยชนะสาดส่องปราสาทหินพร้อมน้ำพุคริสตัลแห่งรุ่งอรุณ', lesTitle: '11. ฉลองชัยชนะอย่างถ่อมตนและแบ่งปัน', lesDesc: 'ทุกก้าวที่อดทนฝ่าฟันมาได้ เปลี่ยนเป็นประสบการณ์ล้ำค่าให้พัฒนาตัวเองต่อไป' },
        { day: 'DAY 100', tag: 'NEW WORLD SKY CITY', su: '131,072 SU', title: 'โลกใหม่ลอยฟ้า — สร้างสรรค์ไร้ขีดจำกัด', desc: 'ผสานจินตนาการกับกลไกเฟืองและเรือเหาะทองเหลืองเหนือหมู่เมฆ', lesTitle: '12. จุดจบคือจุดเริ่มต้นของการสร้างสรรค์', lesDesc: 'การพิชิตมังกรไม่ใช่จุดจบ แต่คือประตูสู่การสร้างโลกในฝันด้วยพลังความคิดของตัวเอง' }
      ],
      bookSpreads: [
        { ey: 'CHAPTER I // 23:58:00', roman: 'MOVEMENT I', title: 'เข็มนาฬิกาสุดท้ายเหนือหอคอยดารา', text: 'ท่ามกลางหมอกเงินแห่งกาลเวลา เสียงเข็มนาฬิกาทองเหลืองยักษ์เริ่มเดินถอยหลังทุกจังหวะหัวใจ เตรียมปลุกตำนานบทใหม่ก่อนเสียงกลองศึกจะกึกก้อง', cue: '♪ Intro: Deep atmospheric synth & ticking clockwork' },
        { ey: 'CHAPTER II // 23:59:10', roman: 'MOVEMENT II', title: 'จังหวะกลองแห่งหุบเขาออบซิเดียน', text: 'กลองไทโกะโบราณบนยอดผาสั่นสะเทือนท้องฟ้า สายเครื่องดนตรีค่อยๆ ไต่ระดับความตึงเครียดขณะพายุสายฟ้าสีชาดก่อตัวเหนือปราการมืด', cue: '♪ Build-up: Slow rhythmic taiko drums & rising tense strings' },
        { ey: 'CHAPTER III // 23:59:35', roman: 'MOVEMENT III', title: 'การตื่นขึ้นของทัพอัศวินดารา', text: 'คำสาบานในหน้าสมุดเก่าเปล่งประกายทอง เมื่อเวลาเดินมาถึงเสี้ยววินาทีสุดท้ายก่อนที่ทั้งอาณาจักรจะปลดปล่อยพลังเต็มพิกัด', cue: '♪ Escalation: Heavy stereo percussion & brass anticipation' },
        { ey: 'CHAPTER IV // 23:59:55', roman: 'MOVEMENT IV', title: 'เสียงแตรกัมปนาททะลุเมฆพายุ', text: 'คลื่นเสียงแตรทองเหลืองขนาดมหึมาปะทะพร้อมวงออร์เคสตราเต็มรูปแบบ ทลายกำแพงความมืดมิดในเสี้ยววินาทีแห่งโชคชะตา', cue: '♪ Drop: Massive brass braams & full orchestra' },
        { ey: 'CHAPTER V // 00:00:00', roman: 'MOVEMENT V', title: 'คราสสุริยเทพเหนือมหาวิหารคริสตัล', text: 'สุริยุปราคาทองคำเบิกฟ้า เสียงประสานก้องกังวานพร้อมท่วงทำนองไวโอลินพุ่งทะยานสู่จุดสูงสุดของเรื่องราว', cue: '♪ Climax: Epic choir, soaring violin melody & explosive drums' },
        { ey: 'EPILOGUE // AFTERMATH', roman: 'OUTRO', title: 'ความเงียบงันและเสียงสะท้อนนิรันดร์', text: 'เมื่อพายุสงบลงอย่างฉับพลัน เหลือเพียงความนิ่งสงบอันทรงพลังและแรงกระเพื่อมสุดท้ายของบทเพลงที่ไม่เคยเลือนหาย', cue: '♪ Outro: Sudden silence into a single deep bass boom' }
      ],
      finalActs: [
        { tag: 'ACT I · DAWN CITADEL', ey: 'FINALE ACT 01 / 06', title: 'การตื่นขึ้นแห่งมหาวิหารฟ้า', desc: 'ลำแสงสีทองและครามพุ่งทะยานเหนือทะเลเมฆ เสียงแตร French Horn ขานรับอรุณรุ่งแรกแห่งอาณาจักรที่ตื่นจากนิทรา' },
        { tag: 'ACT II · RUNIC BEACONS', ey: 'FINALE ACT 02 / 06', title: 'หอคอยศิลาเปล่งแสงสัญญาณ', desc: 'ไฟสัญญาณศักดิ์สิทธิ์สว่างไสวตลอดแนวเทือกเขา ประสานเสียงเครื่องสายที่พัดพาความหวังข้ามขอบฟ้า' },
        { tag: 'ACT III · SKY ARMADA', ey: 'FINALE ACT 03 / 06', title: 'กองเรือเหาะทะยานผ่านม่านเมฆทอง', desc: 'เรือรบแห่งแสงและทองเหลืองไต่ระดับสู่ท้องฟ้าพร้อมจังหวะกลองศึกอันหนักแน่นและสง่างาม' },
        { tag: 'ACT IV · SOVEREIGN CROWN', ey: 'FINALE ACT 04 / 06', title: 'ยอดปราการแห่งยุคใหม่', desc: 'จุดบรรจบของพลังแห่งเครื่องสายและแตรทองเหลือง สะท้อนความเป็นหนึ่งเดียวของดินแดนและกาลเวลา' },
        { tag: 'ACT V · AURORA SKYLINE', ey: 'FINALE ACT 05 / 06', title: 'แสงเหนือและน้ำตกคริสตัล', desc: 'สายน้ำใสไหลผ่านสะพานหินอ่อนประดับแสงทองใต้ม่านออโรราสีมรกตและฟ้าคราม' },
        { tag: 'ACT VI · ETERNAL HORIZON', ey: 'FINALE ACT 06 / 06', title: 'ขอบฟ้านิรันดร์แห่งอาณาจักรที่ตื่นแล้ว', desc: 'บทสรุปอันยิ่งใหญ่ของเรื่องราวทั้งหมด — สงบ งดงาม และพร้อมเปิดตำนานบทต่อไป' }
      ]
    },
    en: {
      setSound: 'Music & SFX (WAV)',
      soundOff: 'OFF',
      soundOn: 'ON',
      setVol: 'Volume',
      setAutoSpeed: 'Auto Speed',
      setLang: 'Language',
      setPerf: 'Graphics',
      checkNow: 'Check Update',
      rtNewBuild: 'New real-time update ready',
      rtApply: 'Update Now',
      duoHeroSub: 'From ancient folding slates to an interconnected 4-screen titanium workstation with AES-256 enclave.',
      duoXrayTitle: '4-Display Architecture & Neural Silicon',
      duoBentoTitle: 'Four interconnected OLEDs that fold flat in seconds',
      bento1Title: '4-Screen Origami Matrix',
      bento1Desc: 'Dual side wing displays seamlessly hinged to the primary laptop & touch deck.',
      bento2Title: 'Zero-Lag 80Gbps Optical Link',
      bento2Desc: 'Instant frame synchronization across all four LTPO OLED panels.',
      bento3Title: 'High-Density Graphene Battery',
      bento3Desc: '48-hour endurance cooled silently by dual vapor chambers.',
      bento4Title: 'Zero-Trust Enclave + MagKeys',
      bento4Desc: 'Automatic AES-256 decryption paired with detachable magnetic keys.',
      warpTop: 'Back to Top',
      mcDiscTitle: 'Disclaimer:',
      mcDiscBody: 'Unofficial fan tribute. Not affiliated with Mojang Studios, Microsoft, Minecraft creators, or Create mod authors.',
      mcLessonHdr: '💡 What Minecraft Teaches Us Here:',
      mcLessonsTitle: '12 Life Lessons Across the Voxel & Mechanical Journey',
      mcLessonsSub: 'Every chapter above displays its live lesson directly inside the scene.',
      mcDiscFooter: 'Disclaimer: Independent creative experience not affiliated with or endorsed by Mojang AB, Mojang Studios, Microsoft, or Create Mod authors.',
      rcWarn: 'Right-click, long-press, and copying are disabled across all pages.',
      extTitle: 'Browser Extension Modification Detected',
      extDesc: 'Please disable custom or right-click override extensions in chrome://extensions and reload.',
      extCopy: 'Copy chrome://extensions',
      extGuide: 'View Extension Guide',
      extDismiss: 'Dismiss'
    }
  };

  // Fill English arrays cleanly by reusing structure if needed
  I18N.en.museums = I18N.th.museums.map((m, i) => [
    { badge: m.badge, title: 'Ancient Folding Tablets & Hinges', desc: 'Early civilizations crafted dual-leaf folding tablets—the distant ancestor of today’s multi-screen foldables.', artifact: m.artifact, ratio: m.ratio, link: m.link },
    { badge: m.badge, title: 'Mechanical Brass Gearwork Era', desc: 'Interlocking precision gears inspired the zero-backlash micro-hinges uniting our 4-display titanium array.', artifact: m.artifact, ratio: m.ratio, link: m.link },
    { badge: m.badge, title: 'Silicon to AETHER Quad Computing', desc: 'Expanding seamlessly from a compact slate to four synchronized OLED monitors anywhere you go.', artifact: m.artifact, ratio: m.ratio, link: m.link }
  ][i]);
  I18N.en.duoStages = I18N.th.duoStages.map((s, idx) => ({ tag: s.tag, title: ['Ancient Tablet Archive', 'Brass Gearwork Origin', 'Main Chassis Opens (115°)', 'Left & Right Wings Deploy (4 Screens)', '4-Display Kernel Sync', 'AES-256 Hardware Decryption', 'System I: Neural Core', 'System II: Quad 3D Studio', 'System III: Security Vault', 'Magnetic Keyboard Detach', 'Origami Compact Fold-Back', 'Standby & Acoustic Lock'][idx], desc: s.desc }));
  I18N.en.mcChapters = I18N.th.mcChapters.map((c, idx) => ({ ...c, title: ['First Dawn — Gather Wood', 'First Night — Torchlight Shelter', 'Deep Cavern — First Diamonds', 'Create Mill — Waterwheel & Cogs', 'Sky Windmill — Golden Terraces', 'Brass Cathedral — Steam & Conveyors', 'Alpine Express — Steam Locomotive', 'Nether Gate — Blaze & Pearls', 'Stronghold — 12 Eyes of Ender', 'The End Boss — Ender Dragon', 'Sunrise Castle — Dragon Defeated', 'New World — Mechanical Sky City'][idx], lesTitle: ['1. Start With Courage', '2. Plan Before Nightfall', '3. Patience Digs Deep', '4. Harness Clean Force', '5. Scale Your Vision', '6. Systematic Engineering', '7. Build Bridges Far', '8. Calculated Risk', '9. Precision Matters', '10. Break Root Causes', '11. Humble Victory', '12. Endings Launch Beginnings'][idx] }));
  I18N.en.bookSpreads = I18N.th.bookSpreads;
  I18N.en.finalActs = I18N.th.finalActs;

  // =========================================================================
  // 2. STATE & DOM REFERENCES
  // =========================================================================
  const AUTO_SPEED_PX = { 0.5: 155, 1: 275, 2: 500 };
  const MAX_USER_SCROLL_SPEED = 520; // Controlled smooth scroll governor cap (px/s)

  const state = {
    tab: 'duo',
    lang: 'th',
    soundEnabled: false,
    volume: 0.82,
    autoScroll: false,
    autoSpeed: 1,
    ecoMode: false,
    scrollY: 0,
    smoothScrollY: 0,
    targetUserY: 0,
    userScrollActive: false,
    duoStageDone: { hinge: false, wings: false, boot: false, decrypt: false, mag: false },
    mcPrevChap: -1,
    lastTapAt: 0,
    extNotified: false,
    pendingServerReload: false
  };

  const dom = {
    body: document.body,
    scrollProgress: document.getElementById('scroll-progress'),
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

    // Tab 1: Duo Quad
    duoHeroAct: document.getElementById('duo-act-hero'),
    duoHeroImg: document.getElementById('duo-hero-img'),
    duoHeroCopy: document.getElementById('duo-hero-copy'),
    duoScrollCue: document.getElementById('duo-scroll-cue'),
    duoFoldAct: document.getElementById('duo-act-fold'),
    eraNodes: document.querySelectorAll('.era-node'),
    museumExhibit: document.getElementById('duo-museum-exhibit'),
    museumEraBadge: document.getElementById('museum-era-badge'),
    museumEraTitle: document.getElementById('museum-era-title'),
    museumEraDesc: document.getElementById('museum-era-desc'),
    museumArtifact: document.getElementById('museum-artifact'),
    museumRatio: document.getElementById('museum-ratio'),
    museumLink: document.getElementById('museum-link'),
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
    authRing: document.getElementById('auth-ring'),
    authIcon: document.getElementById('auth-icon'),
    authStatus: document.getElementById('auth-status'),
    authBarFill: document.getElementById('auth-bar-fill'),
    duoKeyboard: document.getElementById('duo-keyboard'),
    duoPageVal: document.getElementById('duo-page-val'),
    duoHingeVal: document.getElementById('duo-hinge-val'),
    duoWingsVal: document.getElementById('duo-wings-val'),
    duoSecVal: document.getElementById('duo-sec-val'),
    duoOsVal: document.getElementById('duo-os-val'),
    duoStageTag: document.getElementById('duo-stage-tag'),
    duoStageTitle: document.getElementById('duo-stage-title'),
    duoStageDesc: document.getElementById('duo-stage-desc'),
    duoXrayAct: document.getElementById('duo-act-xray'),
    duoXrayImg: document.getElementById('duo-xray-img'),
    duoXrayCopy: document.getElementById('duo-xray-copy'),

    // Tab 2: Minecraft
    mcJourney: document.getElementById('mc-journey'),
    mcScenes: document.querySelectorAll('.mc-scene-img'),
    mcCanvas: document.getElementById('mc-fx-canvas'),
    mcDayLabel: document.getElementById('mc-day-label'),
    mcChapterTag: document.getElementById('mc-chapter-tag'),
    mcSuVal: document.getElementById('mc-su-val'),
    mcXpLvl: document.getElementById('mc-xp-lvl'),
    mcXpFill: document.getElementById('mc-xp-fill'),
    mcBossWrap: document.getElementById('mc-boss-wrap'),
    mcBossName: document.getElementById('mc-boss-name'),
    mcBossPct: document.getElementById('mc-boss-pct'),
    mcBossFill: document.getElementById('mc-boss-fill'),
    mcStoryStep: document.getElementById('mc-story-step'),
    mcStoryTitle: document.getElementById('mc-story-title'),
    mcStoryDesc: document.getElementById('mc-story-desc'),
    mcLessonTitle: document.getElementById('mc-lesson-title'),
    mcLessonDesc: document.getElementById('mc-lesson-desc'),
    mcLessonsSummary: document.getElementById('mc-lessons-summary'),

    // Tab 3: Book
    bookJourney: document.getElementById('book-journey'),
    bookBgs: document.querySelectorAll('.book-bg-img'),
    bookPlateImg: document.getElementById('book-plate-img'),
    bookPlateRoman: document.getElementById('book-plate-roman'),
    bookSpecCanvas: document.getElementById('book-spec-canvas'),
    bookMovTag: document.getElementById('book-mov-tag'),
    bookTimeVal: document.getElementById('book-time-val'),
    btnBookPlay: document.getElementById('btn-book-play'),
    bookChTag: document.getElementById('book-ch-tag'),
    bookChTitle: document.getElementById('book-ch-title'),
    bookChText: document.getElementById('book-ch-text'),
    bookCueNote: document.getElementById('book-cue-note'),
    bookPageNum: document.getElementById('book-page-num'),
    audioBook: document.getElementById('audio-book'),

    // Tab 4: Final
    finalJourney: document.getElementById('final-journey'),
    finalScenes: document.querySelectorAll('.final-scene-img'),
    finalCanvas: document.getElementById('final-fx-canvas'),
    finalActTag: document.getElementById('final-act-tag'),
    finalTimeVal: document.getElementById('final-time-val'),
    btnFinalPlay: document.getElementById('btn-final-play'),
    finalEyebrow: document.getElementById('final-eyebrow'),
    finalTitle: document.getElementById('final-title'),
    finalDesc: document.getElementById('final-desc'),
    finalDots: document.querySelectorAll('#final-dots i'),
    audioFinal: document.getElementById('audio-final'),

    // Protection
    toastWarning: document.getElementById('toast-warning'),
    extModal: document.getElementById('ext-warning-modal'),
    btnExtCopy: document.getElementById('btn-ext-copy'),
    btnExtDismiss: document.getElementById('btn-ext-dismiss')
  };

  // =========================================================================
  // 3. AUDIO ENGINE: MUSICAL SYNTH BGM + SFX + REAL WAV ROUTING
  // =========================================================================
  class AetherAudioEngine {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.comp = null;
      this.analyser = null;
      this.freqData = new Uint8Array(64);
      this.noiseBuf = null;
      this.bgmTimer = null;
      this.bgmStep = 0;
      this.mediaRouted = false;
    }

    ensure() {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      if (!this.ctx) {
        this.ctx = new AC();
        this.master = this.ctx.createGain();
        this.master.gain.value = state.soundEnabled ? state.volume : 0.0001;

        this.comp = this.ctx.createDynamicsCompressor();
        this.comp.threshold.value = -14;
        this.comp.ratio.value = 4;

        this.analyser = this.ctx.createAnalyser();
        this.analyser.fftSize = 128;
        this.freqData = new Uint8Array(this.analyser.frequencyBinCount);

        this.master.connect(this.comp);
        this.comp.connect(this.analyser);
        this.analyser.connect(this.ctx.destination);

        const len = Math.floor(this.ctx.sampleRate * 0.45);
        this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
        const data = this.noiseBuf.getChannelData(0);
        for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;

        this.routeHtmlAudio();
      }
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return true;
    }

    routeHtmlAudio() {
      if (this.mediaRouted || !this.ctx) return;
      this.mediaRouted = true;
      for (const el of [dom.audioBook, dom.audioFinal]) {
        if (!el) continue;
        try {
          const src = this.ctx.createMediaElementSource(el);
          src.connect(this.master);
        } catch {
          // Fallback uses element volume if cross-origin prevents WebAudio source
        }
      }
    }

    syncVolume() {
      const v = state.soundEnabled ? state.volume : 0;
      if (this.ctx && this.master) {
        this.master.gain.setTargetAtTime(Math.max(0.0001, v), this.ctx.currentTime, 0.04);
      }
      if (dom.audioBook) dom.audioBook.volume = v;
      if (dom.audioFinal) dom.audioFinal.volume = v;
    }

    syncTabAudio() {
      if (!dom.audioBook || !dom.audioFinal) return;
      if (this.bgmTimer) { clearInterval(this.bgmTimer); this.bgmTimer = null; }

      if (state.tab !== 'book') dom.audioBook.pause();
      if (state.tab !== 'final') dom.audioFinal.pause();

      if (!state.soundEnabled) return;
      this.ensure();

      if (state.tab === 'book') {
        dom.audioBook.play().catch(() => {});
      } else if (state.tab === 'final') {
        dom.audioFinal.play().catch(() => {});
      } else {
        this.startAmbientBgm();
      }
      this.updateTrackButtons();
    }

    updateTrackButtons() {
      if (dom.btnBookPlay) {
        const playing = dom.audioBook && !dom.audioBook.paused;
        dom.btnBookPlay.textContent = playing ? '❚❚ PAUSE WAV' : '▶ PLAY WAV';
      }
      if (dom.btnFinalPlay) {
        const playing = dom.audioFinal && !dom.audioFinal.paused;
        dom.btnFinalPlay.textContent = playing ? '❚❚ PAUSE WAV' : '▶ PLAY WAV';
      }
    }

    note(freq, dur, vol = 0.08, type = 'triangle', cutoff = 1800) {
      if (!state.soundEnabled || !this.ensure()) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const flt = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      flt.type = 'lowpass';
      flt.frequency.setValueAtTime(cutoff, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.025);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(flt); flt.connect(g); g.connect(this.master);
      osc.start(t); osc.stop(t + dur + 0.05);
    }

    startAmbientBgm() {
      const duoChords = [[261.63, 329.63, 392.0, 493.88], [220.0, 261.63, 329.63, 392.0], [174.61, 220.0, 261.63, 349.23], [196.0, 246.94, 293.66, 392.0]];
      const mcMel = [523.25, 493.88, 392.0, 329.63, 440.0, 392.0, 329.63, 261.63];
      this.bgmTimer = window.setInterval(() => {
        if (!state.soundEnabled || (state.tab !== 'duo' && state.tab !== 'mc')) return;
        const bar = this.bgmStep++ % 8;
        if (state.tab === 'duo') {
          const ch = duoChords[Math.floor(bar / 2) % 4];
          if (bar % 2 === 0) ch.forEach((f, i) => setTimeout(() => this.note(f, 1.35, 0.045, 'triangle', 1200), i * 32));
        } else {
          this.note(mcMel[bar], 1.1, 0.075, 'sine', 1600);
          if (bar % 2 === 0) this.note(mcMel[bar] * 0.5, 1.3, 0.06, 'triangle', 750);
        }
      }, 720);
    }

    sfxUiClick() { this.note(740, 0.09, 0.06, 'sine', 2400); }
    sfxWingDeploy() { [330, 440, 554.37, 659.25].forEach((f, i) => setTimeout(() => this.note(f, 0.28, 0.07, 'triangle', 2200), i * 45)); }
    sfxBootChime() { [261.63, 392.0, 523.25].forEach((f, i) => setTimeout(() => this.note(f, 0.5, 0.08, 'sine', 1900), i * 85)); }
    sfxDecryptOk() { this.note(523.25, 0.25, 0.09, 'sine', 2400); setTimeout(() => this.note(783.99, 0.45, 0.1, 'triangle', 2600), 90); }
    sfxCogClack() { this.note(190, 0.08, 0.08, 'square', 650); setTimeout(() => this.note(260, 0.09, 0.06, 'triangle', 900), 55); }
    sfxDragonRoar() { this.note(68, 0.9, 0.22, 'sawtooth', 290); }
    sfxXpVictory() { [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => setTimeout(() => this.note(f, 0.55, 0.095, 'sine', 2600), i * 85)); }
  }

  const audio = new AetherAudioEngine();

  function setSoundEnabled(on) {
    state.soundEnabled = Boolean(on);
    if (state.soundEnabled) audio.ensure();
    audio.syncVolume();
    audio.syncTabAudio();

    dom.btnTopSound.classList.toggle('is-active', state.soundEnabled);
    dom.btnTopSound.setAttribute('aria-pressed', String(state.soundEnabled));
    dom.topSoundIcon.textContent = state.soundEnabled ? '🔊' : '🔇';
    dom.topSoundLabel.textContent = state.soundEnabled ? 'ON' : 'OFF';

    dom.btnSound.classList.toggle('is-active', state.soundEnabled);
    dom.btnSound.setAttribute('aria-pressed', String(state.soundEnabled));
    dom.btnSound.textContent = state.soundEnabled ? I18N[state.lang].soundOn : I18N[state.lang].soundOff;
  }

  // =========================================================================
  // 4. CONTROLLED SMOOTH SCROLL GOVERNOR (DESKTOP + MOBILE) & NAVIGATION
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
    return Boolean(target && target.closest && target.closest('header, aside, button, a, input, [role="dialog"]'));
  }

  // Desktop mouse wheel: clamp delta & guide to capped smooth speed
  window.addEventListener('wheel', (e) => {
    if (isInteractiveCtrl(e.target)) return;
    e.preventDefault();
    if (state.autoScroll) setAutoScroll(false);
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const cappedDelta = clamp(e.deltaY, -160, 160);
    if (!state.userScrollActive) state.targetUserY = window.scrollY || 0;
    state.targetUserY = clamp(state.targetUserY + cappedDelta, 0, maxScroll);
    state.userScrollActive = true;
  }, { passive: false });

  // Mobile touch scroll governor & long-press right-click equivalent shield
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
    const capped = clamp(rawDelta * 1.15, -140, 140);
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

  function switchTab(nextTab) {
    if (!dom.panels[nextTab]) return;
    setAutoScroll(false);
    state.tab = nextTab;
    dom.body.setAttribute('data-tab', nextTab);

    dom.tabs.forEach((btn) => {
      const active = btn.getAttribute('data-tab-target') === nextTab;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    Object.entries(dom.panels).forEach(([k, panel]) => {
      const show = k === nextTab;
      panel.hidden = !show;
      panel.classList.toggle('is-active', show);
    });

    jumpScrollImmediate(0);
    audio.syncTabAudio();
    audio.sfxUiClick();
  }

  dom.tabs.forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab-target')));
  });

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
    const chs = I18N[lang].mcChapters;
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
    renderMcLessonsSummary(state.lang);
  }

  dom.btnLangTh.addEventListener('click', () => { applyLanguage('th'); audio.sfxUiClick(); });
  dom.btnLangEn.addEventListener('click', () => { applyLanguage('en'); audio.sfxUiClick(); });
  dom.btnPerf60.addEventListener('click', () => { state.ecoMode = false; dom.btnPerf60.classList.add('is-active'); dom.btnPerfEco.classList.remove('is-active'); });
  dom.btnPerfEco.addEventListener('click', () => { state.ecoMode = true; dom.btnPerfEco.classList.add('is-active'); dom.btnPerf60.classList.remove('is-active'); });
  document.querySelectorAll('[data-warp-top]').forEach((btn) => {
    btn.addEventListener('click', () => { setAutoScroll(false); jumpScrollImmediate(0); audio.sfxUiClick(); });
  });

  // =========================================================================
  // 5. STRICT RIGHT-CLICK BLOCKING + DEVTOOLS GUARD + EXTENSION DETECTOR
  // =========================================================================
  let toastTimer = null;
  function showWarningToast() {
    dom.toastWarning.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => dom.toastWarning.classList.remove('is-visible'), 3200);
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
      if (['PageDown', 'PageUp', ' ', 'Home', 'End', 'ArrowDown', 'ArrowUp'].includes(e.key) && !isInteractiveCtrl(e.target)) {
        e.preventDefault();
        if (state.autoScroll) setAutoScroll(false);
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        let step = 0;
        if (e.key === 'ArrowDown') step = 120;
        else if (e.key === 'ArrowUp') step = -120;
        else if (e.key === 'PageDown' || e.key === ' ') step = 340;
        else if (e.key === 'PageUp') step = -340;
        else if (e.key === 'Home') step = -maxScroll;
        else if (e.key === 'End') step = maxScroll;
        if (!state.userScrollActive) state.targetUserY = window.scrollY || 0;
        state.targetUserY = clamp(state.targetUserY + step, 0, maxScroll);
        state.userScrollActive = true;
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
  // 6. TAB 1: 15-PAGE DUO QUAD (GEMINI EXHIBIT + 4-SCREEN FOLDABLE PC)
  // =========================================================================
  const OS_APP_TITLES = ['NEURAL CORE MONITOR', 'QUAD 3D STUDIO', 'SECURITY ENCLAVE'];

  function renderDuoTab() {
    const p1 = getSectionProgress(dom.duoHeroAct);
    dom.duoHeroImg.style.transform = `scale(${(1 + p1 * 0.16).toFixed(3)})`;
    dom.duoHeroCopy.style.opacity = clamp(1 - p1 * 1.5, 0, 1).toFixed(3);
    dom.duoHeroCopy.style.transform = `translate3d(0, ${(-p1 * 48).toFixed(1)}px, 0)`;
    dom.duoScrollCue.style.opacity = clamp(1 - p1 * 3, 0, 1).toFixed(3);

    const p2 = getSectionProgress(dom.duoFoldAct);
    const dict = I18N[state.lang];

    // Map p2 (0..1) across Pages 2..13 (12 stages inside fold act)
    const stageIdx = clamp(Math.floor(p2 * 11.99), 0, 11);
    const pageNum = stageIdx + 2; // 02 .. 13
    dom.duoPageVal.textContent = `${String(pageNum).padStart(2, '0')} / 15`;

    const eraIdx = p2 < 0.08 ? 0 : p2 < 0.16 ? 1 : p2 < 0.25 ? 2 : 3;
    dom.eraNodes.forEach((n, idx) => n.classList.toggle('is-active', idx === eraIdx));
    if (dom.wingLEra) dom.wingLEra.textContent = ['3200 BCE', '1837 CE', '1981 CE', '2026 QUAD'][eraIdx];

    // Pages 2-3 (p2 < 0.165): Show Gemini Ancient History Museum Exhibit card
    const showMuseum = p2 < 0.165;
    dom.museumExhibit.classList.toggle('is-hidden', !showMuseum);
    if (showMuseum) {
      const mIdx = p2 < 0.08 ? 0 : p2 < 0.13 ? 1 : 2;
      const m = dict.museums[mIdx];
      dom.museumEraBadge.textContent = m.badge;
      dom.museumEraTitle.textContent = m.title;
      dom.museumEraDesc.textContent = m.desc;
      dom.museumArtifact.textContent = m.artifact;
      dom.museumRatio.textContent = m.ratio;
      dom.museumLink.textContent = m.link;
    }

    // 4-Screen Origami Hardware Choreography (p2: 0.16 -> 1.0)
    const unfoldMain = smoothstep(0.16, 0.27, p2);
    const foldBack = smoothstep(0.84, 0.97, p2);
    const openFrac = unfoldMain * (1 - foldBack * 0.92);

    const lidRot = -86 + openFrac * 86;
    dom.duoLid.style.transform = `rotateX(${lidRot.toFixed(2)}deg)`;
    dom.duoHingeVal.textContent = `${Math.round(openFrac * 115)}°`;

    // Left & Right Connected Wing OLEDs deploy smoothly after main lid opens, then fold back cleanly!
    const wingDeploy = smoothstep(0.26, 0.38, p2) * (1 - smoothstep(0.81, 0.90, p2));
    const wingAngle = 150 * (1 - wingDeploy); // 150deg folded behind -> 0deg flat panoramic 4-screen!
    dom.duoWingLeft.style.transform = `rotateY(${wingAngle.toFixed(1)}deg)`;
    dom.duoWingRight.style.transform = `rotateY(${(-wingAngle).toFixed(1)}deg)`;
    const wingVis = clamp(wingDeploy * 1.4, 0, 1).toFixed(2);
    dom.duoWingLeft.style.opacity = wingVis;
    dom.duoWingRight.style.opacity = wingVis;
    dom.duoWingsVal.textContent = wingDeploy > 0.85 ? '4-SCREEN ON' : wingDeploy > 0.1 ? 'DEPLOYING' : 'FOLDED';

    if (wingDeploy > 0.4 && !state.duoStageDone.wings) {
      state.duoStageDone.wings = true;
      audio.sfxWingDeploy();
    } else if (wingDeploy < 0.08) {
      state.duoStageDone.wings = false;
    }

    // Boot & AES-256 Decryption
    const screenOn = p2 >= 0.34 && foldBack < 0.6;
    dom.upperScreen.classList.toggle('is-on', screenOn);
    if (screenOn && !state.duoStageDone.boot) {
      state.duoStageDone.boot = true;
      audio.sfxBootChime();
    } else if (!screenOn) {
      state.duoStageDone.boot = false;
    }

    const authProg = smoothstep(0.38, 0.50, p2);
    dom.authBarFill.style.transform = `scaleX(${authProg.toFixed(3)})`;
    const unlocked = p2 >= 0.49;
    dom.authRing.classList.toggle('is-unlocked', unlocked);
    dom.authIcon.textContent = unlocked ? '🔓' : '🔒';
    dom.authStatus.textContent = unlocked ? 'AES-256 VERIFIED · ACCESS GRANTED' : `DECRYPTING ${Math.round(authProg * 100)}%`;
    dom.duoSecVal.textContent = unlocked ? 'UNLOCKED ✓' : 'ENCRYPTED';
    if (dom.wingRSec) dom.wingRSec.textContent = unlocked ? 'VERIFIED ✓' : 'SEALED';

    if (unlocked && !state.duoStageDone.decrypt) {
      state.duoStageDone.decrypt = true;
      audio.sfxDecryptOk();
    } else if (!unlocked) {
      state.duoStageDone.decrypt = false;
    }

    const osVisible = p2 >= 0.51 && foldBack < 0.55;
    dom.osBootLayer.style.opacity = osVisible ? '0' : '1';
    dom.osDesktopLayer.classList.toggle('is-visible', osVisible);
    const appIdx = p2 < 0.62 ? 0 : p2 < 0.72 ? 1 : 2;
    dom.duoOsVal.textContent = osVisible ? (wingDeploy > 0.5 ? 'QUAD OS' : 'DUO OS') : screenOn ? 'BIOS' : 'STANDBY';
    dom.osActiveAppName.textContent = OS_APP_TITLES[appIdx];
    dom.osApps.forEach((el, idx) => el.classList.toggle('is-visible', idx === appIdx));

    // Detachable Magnetic Keyboard (Pages 10-11, re-attaches smoothly when folding)
    const magOut = smoothstep(0.74, 0.82, p2) * (1 - foldBack);
    dom.duoKeyboard.style.transform = `translate3d(0, ${(magOut * 40).toFixed(1)}px, ${(magOut * 85).toFixed(1)}px)`;
    dom.duoKeyboard.style.opacity = clamp(1 - magOut * 1.15, 0, 1).toFixed(3);
    if (magOut > 0.35 && !state.duoStageDone.mag) {
      state.duoStageDone.mag = true;
      audio.sfxUiClick();
    } else if (magOut < 0.08) {
      state.duoStageDone.mag = false;
    }

    const rigScale = (0.9 + openFrac * 0.14) * (wingDeploy > 0.4 ? 0.92 : 1.0);
    dom.duoQuadRig.style.transform = `scale(${rigScale.toFixed(3)}) rotateY(${(-6 + p2 * 12).toFixed(2)}deg)`;

    const st = dict.duoStages[stageIdx];
    dom.duoStageTag.textContent = st.tag;
    dom.duoStageTitle.textContent = st.title;
    dom.duoStageDesc.textContent = st.desc;

    const p3 = getSectionProgress(dom.duoXrayAct);
    dom.duoXrayImg.style.transform = `scale(${(1.12 - p3 * 0.12).toFixed(3)})`;
    dom.duoXrayCopy.style.opacity = clamp(smoothstep(0.1, 0.5, p3), 0.15, 1).toFixed(3);
  }

  // =========================================================================
  // 7. TAB 2: MINECRAFT (12 CHAPTERS · CREATE GEARS & IN-SCENE LESSONS)
  // =========================================================================
  function setupCanvas(canvas, w, h) {
    const dpr = Math.min(window.devicePixelRatio || 1, state.ecoMode ? 1 : 2);
    const pw = Math.round(w * dpr);
    const ph = Math.round(h * dpr);
    if (canvas.width !== pw || canvas.height !== ph) { canvas.width = pw; canvas.height = ph; }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  }

  function drawGear(ctx, cx, cy, r, teeth, rot, color) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.fillStyle = color;
    ctx.strokeStyle = 'rgba(255, 240, 180, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let i = 0; i < teeth * 2; i++) {
      const a = (i / (teeth * 2)) * Math.PI * 2;
      const rad = i % 2 === 0 ? r : r * 0.78;
      const x = Math.cos(a) * rad;
      const y = Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.28, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(7, 10, 17, 0.85)';
    ctx.fill();
    ctx.restore();
  }

  function renderMcTab(t) {
    const p = getSectionProgress(dom.mcJourney);
    const chIdx = clamp(Math.floor(p * 11.99), 0, 11);
    const dict = I18N[state.lang];
    const ch = dict.mcChapters[chIdx];

    dom.mcScenes.forEach((img, idx) => {
      img.classList.toggle('is-active', idx === chIdx);
      if (idx === chIdx) img.style.transform = `scale(${(1.01 + p * 0.06).toFixed(3)})`;
    });

    dom.mcDayLabel.textContent = ch.day;
    dom.mcChapterTag.textContent = ch.tag;
    dom.mcSuVal.textContent = ch.su;
    dom.mcStoryStep.textContent = `PART ${String(chIdx + 1).padStart(2, '0')} / 12`;
    dom.mcStoryTitle.textContent = ch.title;
    dom.mcStoryDesc.textContent = ch.desc;

    // IN-SCENE Lesson Update!
    dom.mcLessonTitle.textContent = ch.lesTitle;
    dom.mcLessonDesc.textContent = ch.lesDesc;

    if (chIdx !== state.mcPrevChap) {
      state.mcPrevChap = chIdx;
      if (chIdx >= 3 && chIdx <= 6) audio.sfxCogClack();
      else if (chIdx === 9) audio.sfxDragonRoar();
      else if (chIdx >= 10) audio.sfxXpVictory();
    }

    const lvl = Math.min(80, 1 + Math.floor(p * 79));
    dom.mcXpLvl.textContent = `Lv. ${lvl}`;
    dom.mcXpFill.style.width = `${Math.round(5 + p * 95)}%`;

    const showBoss = chIdx >= 9 && chIdx <= 10;
    dom.mcBossWrap.classList.toggle('is-visible', showBoss);
    if (showBoss) {
      const hp = chIdx === 10 ? 0 : Math.max(0, Math.round((1 - smoothstep(0.75, 0.84, p)) * 100));
      dom.mcBossPct.textContent = `${hp}%`;
      dom.mcBossFill.style.width = `${hp}%`;
      dom.mcBossName.textContent = hp === 0 ? '✦ DRAGON DEFEATED ✦' : 'ENDER DRAGON';
    }

    // Realistic Kinetic Overlay (Rotating Create Brass Cogwheels, Steam, Beams & XP Orbs — ZERO stick figures)
    const rect = dom.mcCanvas.getBoundingClientRect();
    if (rect.width < 10) return;
    const ctx = setupCanvas(dom.mcCanvas, rect.width, rect.height);
    const w = rect.width;
    const h = rect.height;
    ctx.clearRect(0, 0, w, h);

    // Subtle interlocked brass cogwheel corner during mechanical chapters (ch 3..6 and 11)
    if ((chIdx >= 3 && chIdx <= 6) || chIdx === 11) {
      drawGear(ctx, w - 74, 150, 34, 10, t * 0.9, 'rgba(217, 119, 6, 0.42)');
      drawGear(ctx, w - 126, 178, 22, 8, -t * 1.125 + 0.3, 'rgba(245, 158, 11, 0.36)');
    }

    // Ambient volumetric dust, sparks, or XP orbs
    const count = state.ecoMode ? 12 : 24;
    for (let i = 0; i < count; i++) {
      const sx = ((i * 97 + t * (16 + (i % 4) * 7)) % (w + 40)) - 20;
      const sy = h - ((i * 61 + t * (28 + (i % 5) * 9)) % h);
      const col = chIdx >= 10 ? '#4ade80' : chIdx === 9 ? '#d946ef' : chIdx >= 3 && chIdx <= 6 ? '#fbbf24' : '#fde68a';
      ctx.fillStyle = col;
      ctx.globalAlpha = 0.25 + 0.35 * Math.sin(t * 2.5 + i);
      ctx.beginPath();
      ctx.arc(sx, sy, chIdx >= 10 ? 3.2 : 2.1, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  // =========================================================================
  // 8. TAB 3: BOOK ("The Final Countdown" WAV)
  // =========================================================================
  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }

  function renderBookTab(t) {
    const p = getSectionProgress(dom.bookJourney);
    const spIdx = clamp(Math.floor(p * 5.99), 0, 5);
    const spread = I18N[state.lang].bookSpreads[spIdx];
    const plateSrc = ['./assets/book/book_01_clocktower.jpg', './assets/book/book_01_clocktower.jpg', './assets/book/book_02_storm_drums.jpg', './assets/book/book_02_storm_drums.jpg', './assets/book/book_03_choir_eclipse.jpg', './assets/book/book_03_choir_eclipse.jpg'][spIdx];
    const bgIdx = spIdx < 2 ? 0 : spIdx < 4 ? 1 : 2;

    dom.bookBgs.forEach((b, i) => b.classList.toggle('is-active', i === bgIdx));
    if (dom.bookPlateImg.getAttribute('src') !== plateSrc) dom.bookPlateImg.setAttribute('src', plateSrc);
    dom.bookPlateRoman.textContent = spread.roman;
    dom.bookMovTag.textContent = spread.roman;
    dom.bookChTag.textContent = spread.ey;
    dom.bookChTitle.textContent = spread.title;
    dom.bookChText.textContent = spread.text;
    dom.bookCueNote.textContent = spread.cue;
    dom.bookPageNum.textContent = `SPREAD ${String(spIdx + 1).padStart(2, '0')} / 06`;

    if (dom.audioBook) {
      dom.bookTimeVal.textContent = `${formatTime(dom.audioBook.currentTime)} / ${formatTime(dom.audioBook.duration || 74)}`;
    }

    const rect = dom.bookSpecCanvas.getBoundingClientRect();
    if (rect.width < 10) return;
    const ctx = setupCanvas(dom.bookSpecCanvas, rect.width, rect.height);
    const w = rect.width;
    const h = rect.height;
    ctx.clearRect(0, 0, w, h);
    if (audio.analyser && state.soundEnabled) audio.analyser.getByteFrequencyData(audio.freqData);

    const bars = 28;
    const bw = w / bars;
    for (let i = 0; i < bars; i++) {
      const bin = audio.analyser && state.soundEnabled ? audio.freqData[i % audio.freqData.length] / 255 : 0;
      const idle = 0.12 + 0.1 * Math.sin(t * 2.5 + i * 0.45);
      const bh = Math.max(idle, bin) * (h - 10);
      ctx.fillStyle = i % 2 === 0 ? '#fbbf24' : '#f472b6';
      ctx.fillRect(i * bw + 2, h - bh - 4, Math.max(2, bw - 4), bh);
    }
  }

  // =========================================================================
  // 9. TAB 4: FINAL ("The Kingdom Awakens" WAV + PANORAMIC FX)
  // =========================================================================
  function renderFinalTab(t) {
    const p = getSectionProgress(dom.finalJourney);
    const actIdx = clamp(Math.floor(p * 5.99), 0, 5);
    const act = I18N[state.lang].finalActs[actIdx];
    const sceneIdx = actIdx < 2 ? 0 : actIdx < 4 ? 1 : 2;

    dom.finalScenes.forEach((img, idx) => {
      img.classList.toggle('is-active', idx === sceneIdx);
      if (idx === sceneIdx) img.style.transform = `scale(${(1.01 + p * 0.08).toFixed(3)})`;
    });

    dom.finalActTag.textContent = act.tag;
    dom.finalEyebrow.textContent = act.ey;
    dom.finalTitle.textContent = act.title;
    dom.finalDesc.textContent = act.desc;
    dom.finalDots.forEach((d, idx) => d.classList.toggle('is-on', idx === actIdx));

    if (dom.audioFinal) {
      dom.finalTimeVal.textContent = `${formatTime(dom.audioFinal.currentTime)} / ${formatTime(dom.audioFinal.duration || 72)}`;
    }

    const rect = dom.finalCanvas.getBoundingClientRect();
    if (rect.width < 10) return;
    const ctx = setupCanvas(dom.finalCanvas, rect.width, rect.height);
    const w = rect.width;
    const h = rect.height;
    ctx.clearRect(0, 0, w, h);

    let bassEnergy = 0.25;
    if (audio.analyser && state.soundEnabled) {
      audio.analyser.getByteFrequencyData(audio.freqData);
      bassEnergy = (audio.freqData[1] + audio.freqData[2] + audio.freqData[3]) / (3 * 255);
    }

    // Bass-reactive royal halo burst
    ctx.save();
    ctx.strokeStyle = `rgba(56, 189, 248, ${(0.12 + bassEnergy * 0.35).toFixed(2)})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.42, 95 + bassEnergy * 130 + Math.sin(t * 2) * 14, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    const cnt = state.ecoMode ? 14 : 28;
    for (let i = 0; i < cnt; i++) {
      const gx = ((i * 113 + Math.sin(t * 0.6 + i) * 35 + t * 14) % w + w) % w;
      const gy = h - ((i * 71 + t * (22 + bassEnergy * 24)) % h);
      ctx.fillStyle = i % 3 === 0 ? '#38bdf8' : '#fde68a';
      ctx.globalAlpha = 0.3 + bassEnergy * 0.45;
      ctx.beginPath();
      ctx.arc(gx, gy, 1.8 + bassEnergy * 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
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
        showRtBanner(`พบเวอร์ชันใหม่ v${info.versionName} (${info.apkUrl || ''})`, true);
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
        es.addEventListener('update', () => showRtBanner('เซิร์ฟเวอร์อัปเดตไฟล์เรียลไทม์ — รีเฟรชเพื่อรับเวอร์ชันล่าสุด', true));
        es.onerror = () => es.close();
      } catch {}
    }

    dom.btnCheckRt.addEventListener('click', checkRealtimeManifest);
    dom.btnRtApply.addEventListener('click', () => {
      if (state.pendingServerReload) location.reload();
    });
    dom.btnRtClose.addEventListener('click', () => {
      dom.rtBanner.classList.remove('is-open');
      dom.rtBanner.setAttribute('aria-hidden', 'true');
    });

    if (location.protocol.startsWith('http')) {
      window.setInterval(checkRealtimeManifest, 30000);
    }
  }

  // =========================================================================
  // 11. MAIN 60FPS ANIMATION & GOVERNED SCROLL LOOP
  // =========================================================================
  let lastTime = performance.now();

  function tick(now) {
    const dt = Math.max(1, Math.min(50, now - lastTime));
    lastTime = now;
    const t = now * 0.001;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

    if (state.autoScroll) {
      const px = (AUTO_SPEED_PX[state.autoSpeed] || 275) * (dt / 1000);
      const next = Math.min(maxScroll, (window.scrollY || 0) + px);
      window.scrollTo(0, next);
      if (next >= maxScroll - 1) setAutoScroll(false);
    } else if (state.userScrollActive) {
      const cur = window.scrollY || 0;
      const diff = state.targetUserY - cur;
      const maxStep = MAX_USER_SCROLL_SPEED * (dt / 1000);
      if (Math.abs(diff) <= 0.6) {
        window.scrollTo(0, state.targetUserY);
        state.userScrollActive = false;
      } else {
        const move = clamp(diff * 0.16, -maxStep, maxStep);
        window.scrollTo(0, cur + move);
      }
    }

    state.scrollY = window.scrollY || 0;
    state.smoothScrollY = lerp(state.smoothScrollY, state.scrollY, 0.3);
    dom.scrollProgress.style.transform = `scaleX(${clamp(state.smoothScrollY / maxScroll, 0, 1).toFixed(4)})`;

    if (state.tab === 'duo') renderDuoTab();
    else if (state.tab === 'mc') renderMcTab(t);
    else if (state.tab === 'book') renderBookTab(t);
    else if (state.tab === 'final') renderFinalTab(t);

    requestAnimationFrame(tick);
  }

  applyLanguage('th');
  initProtection();
  registerOfflineSw();
  initRealtimeSync();
  requestAnimationFrame(tick);
})();
