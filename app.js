(() => {
  'use strict';

  // =========================================================================
  // 1. BILINGUAL I18N & STORY DATA
  // =========================================================================
  const I18N = {
    th: {
      navAuto: 'AUTO',
      setSound: 'เสียง (Sound)',
      soundOff: 'OFF',
      soundOn: 'ON',
      setVol: 'ความดัง',
      setAutoSpeed: 'ความเร็ว Auto',
      setLang: 'ภาษา',
      setPerf: 'กราฟิก',
      setApk: 'ดาวน์โหลดแอป Android (.apk)',
      duoHeroSub: 'คอมพับได้สองหน้าจอผสานสมาร์ทโฟนแห่งอนาคต เลื่อนลงเพื่อชมวิศวกรรมเต็มรูปแบบ',
      scrollCue: 'SCROLL TO EXPLORE',
      duoStages: [
        { tag: '01 // PRECISION HINGE', title: 'บานพับไทเทเนียมไร้รอยต่อ', desc: 'กางหน้าจอจาก 0° สู่ 112° พร้อมจอคู่ OLED 240Hz' },
        { tag: '02 // MAGDOCK DETACH', title: 'คีย์บอร์ดแม่เหล็กถอดแยกได้', desc: 'ยกแยกออกเพื่อเปิดพื้นที่สัมผัสหน้าจอล่างเต็มรูปแบบ' },
        { tag: '03 // DUO HYBRID MODE', title: 'สลับเป็นโหมดพับมือถือและเต็นท์', desc: 'ปรับองศาอัตโนมัติสำหรับทุกสไตล์การทำงาน' }
      ],
      duoXrayTitle: 'สถาปัตยกรรมภายในระดับโปร',
      duoBentoTitle: 'ออกแบบมาเพื่อความสมจริงและลื่นไหลสูงสุด',
      bento1Title: 'ความบางเมื่อกางออก',
      bento1Desc: 'ตัวเครื่องไทเทเนียม CNC น้ำหนักเบาพกพาง่าย',
      bento2Title: 'จอคู่ LTPO OLED',
      bento2Desc: 'ตอบสนองระดับมิลลิวินาที สีดำสนิทคอนทราสต์สูง',
      bento3Title: 'แบตเตอรี่กราฟีนคู่',
      bento3Desc: 'ใช้งานต่อเนื่องยาวนาน ชาร์จไวเต็มใน 18 นาที',
      bento4Title: 'Zero-Gap MagDock',
      bento4Desc: 'คีย์บอร์ดแม่เหล็กถอดแยกได้พร้อมชาร์จไร้สาย',
      warpTop: 'กลับขึ้นด้านบน',
      mcDiscTitle: 'หมายเหตุ:',
      mcDiscBody: 'ผลงานนี้เป็นเว็บโต้ตอบแนวแฟนเมด ไม่มีส่วนเกี่ยวข้องหรือได้รับการรับรองจาก Mojang Studios, Microsoft หรือผู้สร้างเกม Minecraft แต่อย่างใด',
      mcDiscFooter: 'ข้อจำกัดความรับผิดชอบ: เว็บไซต์และแอปพลิเคชันนี้จัดทำขึ้นเพื่อการศึกษาและความบันเทิงเชิงสร้างสรรค์เท่านั้น ไม่มีส่วนเกี่ยวข้องกับ Mojang AB, Mojang Studios, Microsoft Corporation หรือทีมผู้สร้างเกม Minecraft อย่างเป็นทางการ',
      mcChapters: [
        { day: 'DAY 01', tag: 'DAWN SPAWN', title: 'รุ่งอรุณแรกในโลกบล็อก', desc: 'เริ่มต้นจากมือเปล่าท่ามกลางป่าใหญ่ เรียนรู้การสังเกตและการก้าวแรก' },
        { day: 'DAY 02', tag: 'FIRST SHELTER', title: 'ค่ำคืนแรกใต้แสงคบเพลิง', desc: 'สร้างที่พักพิงและโต๊ะคราฟต์ด้วยความอดทน ก่อนความมืดจะมาเยือน' },
        { day: 'DAY 24', tag: 'DEEP CAVERN', title: 'ถ้ำลึกและเพชรเม็ดแรก', desc: 'วางแผนขุดเจาะอย่างรอบคอบท่ามกลางลาวา เพื่อคว้าทรัพยากรล้ำค่า' },
        { day: 'DAY 48', tag: 'NETHER GATE', title: 'ข้ามประตูนรก Nether', desc: 'กล้าเผชิญความท้าทายใหม่ในมิติอันตรายเพื่อตามหาเปลวไฟแห่ง End' },
        { day: 'DAY 82', tag: 'THE END BOSS', title: 'ศึกตัดสินกับ Ender Dragon', desc: 'ทำลายคริสตัลฟื้นพลังและใช้ทุกประสบการณ์ที่สั่งสมมาเพื่อพิชิตมังกร' },
        { day: 'DAY 100', tag: 'DRAGON DEFEATED', title: 'ผู้พิชิตมังกรและขอบฟ้าใหม่', desc: 'เมื่อมังกรสยบลง โลกบล็อกจึงกลายเป็นผืนผ้าใบแห่งความคิดสร้างสรรค์ไร้ขีดจำกัด' }
      ],
      mcLessonsTitle: 'Minecraft สอนอะไรเราบ้าง?',
      mcLessonsSub: 'จากการเอาชีวิตรอดวันแรกจนถึงการพิชิตมังกรแห่งมิติ End ทุกก้าวในเกมสะท้อนบทเรียนชีวิตจริง',
      les1Title: 'ความคิดสร้างสรรค์',
      les1Desc: 'จากบล็อกเรียบง่ายสร้างเป็นบ้าน ปราสาท และระบบกลไกไร้ขีดจำกัด',
      les2Title: 'ความอดทน',
      les2Desc: 'การขุดหาเพชรและสะสมทรัพยากรทีละก้อนสอนให้ไม่เร่งรีบและรอคอยผลลัพธ์',
      les3Title: 'การวางแผนและแก้ปัญหา',
      les3Desc: 'เตรียมอาวุธ ยา และเส้นทางก่อนเปิดประตูสู่มิติ Nether และ The End',
      les4Title: 'ความไม่ย่อท้อ',
      les4Desc: 'แม้ทำของหล่นลาวาหรือพ่ายแพ้ ก็ยังลุกขึ้นมาเริ่มต้นใหม่ให้แกร่งกว่าเดิม',
      les5Title: 'ความกล้าเผชิญอุปสรรค',
      les5Desc: 'การทำลายคริสตัลและปราบ Ender Dragon คือการก้าวข้ามความกลัวของตัวเอง',
      les6Title: 'จุดจบคือจุดเริ่มต้นใหม่',
      les6Desc: 'เมื่อปราบมังกรสำเร็จ โลกไม่ได้จบลง แต่เปิดประตูสู่การสร้างสรรค์ที่ยิ่งใหญ่กว่าเดิม',
      djPrompt: 'พิมพ์รัวๆ ได้ทุกปุ่มบนคีย์บอร์ด (ไทย/อังกฤษ) หรือแตะแผ่นด้านล่าง',
      rcWarn: 'คำเตือน: ระบบไม่อนุญาตให้คลิกขวาหรือคัดลอกโครงสร้างหน้าเว็บ',
      extTitle: 'ตรวจพบ Chrome Extension ที่ปรับแต่งหน้าเว็บ',
      extDesc: 'กรุณาปิด Extension ที่สร้างเองหรือ Extension ปลดล็อกคลิกขวาในหน้า chrome://extensions แล้วโหลดหน้านี้อีกครั้ง',
      extCopy: 'คัดลอก chrome://extensions',
      extGuide: 'ดูวิธีปิด Extension',
      extDismiss: 'รับทราบ'
    },
    en: {
      navAuto: 'AUTO',
      setSound: 'Sound',
      soundOff: 'OFF',
      soundOn: 'ON',
      setVol: 'Volume',
      setAutoSpeed: 'Auto Speed',
      setLang: 'Language',
      setPerf: 'Graphics',
      setApk: 'Download Android App (.apk)',
      duoHeroSub: 'Foldable dual-screen laptop & phone hybrid. Scroll to explore the engineering.',
      scrollCue: 'SCROLL TO EXPLORE',
      duoStages: [
        { tag: '01 // PRECISION HINGE', title: 'Seamless Titanium Hinge', desc: 'Unfolds smoothly from 0° to 112° dual 240Hz OLED' },
        { tag: '02 // MAGDOCK DETACH', title: 'Detachable Magnetic Keyboard', desc: 'Glides forward to unlock the full lower touchscreen' },
        { tag: '03 // DUO HYBRID MODE', title: 'Foldable Phone & Tent Mode', desc: 'Adapts effortlessly to every creative workflow' }
      ],
      duoXrayTitle: 'Pro Internal Silicon Architecture',
      duoBentoTitle: 'Engineered for fluid zero-lag realism',
      bento1Title: 'Thin Unfolded Profile',
      bento1Desc: 'CNC Grade-5 titanium chassis built for portability',
      bento2Title: 'Dual LTPO OLED',
      bento2Desc: 'Instant millisecond response with infinite contrast',
      bento3Title: 'Dual Graphene Battery',
      bento3Desc: 'All-day endurance with 18-minute rapid charge',
      bento4Title: 'Zero-Gap MagDock',
      bento4Desc: 'Snap-on wireless magnetic keyboard deck',
      warpTop: 'Back to Top',
      mcDiscTitle: 'Disclaimer:',
      mcDiscBody: 'Unofficial interactive fan tribute. Not affiliated with or endorsed by Mojang Studios, Microsoft, or the creators of Minecraft.',
      mcDiscFooter: 'Disclaimer: This interactive experience is an independent creative project and is NOT affiliated with Mojang AB, Mojang Studios, Microsoft Corporation, or the creators of Minecraft.',
      mcChapters: [
        { day: 'DAY 01', tag: 'DAWN SPAWN', title: 'First Dawn in a Block World', desc: 'Starting with empty hands in a vast forest, learning to observe and begin.' },
        { day: 'DAY 02', tag: 'FIRST SHELTER', title: 'First Night Under Torchlight', desc: 'Building shelter and crafting tools with patience before darkness falls.' },
        { day: 'DAY 24', tag: 'DEEP CAVERN', title: 'Deep Cavern & First Diamonds', desc: 'Careful planning beside flowing lava to earn rare resources.' },
        { day: 'DAY 48', tag: 'NETHER GATE', title: 'Crossing the Nether Portal', desc: 'Finding courage to face perilous realms for Ender pearls and blaze rods.' },
        { day: 'DAY 82', tag: 'THE END BOSS', title: 'Final Battle: Ender Dragon', desc: 'Shattering obsidian crystals and applying every skill to defeat the dragon.' },
        { day: 'DAY 100', tag: 'DRAGON DEFEATED', title: 'Dragon Defeated & New Horizons', desc: 'The end of the dragon marks the beginning of limitless creative building.' }
      ],
      mcLessonsTitle: 'What Does Minecraft Teach Us?',
      mcLessonsSub: 'From surviving Day 1 to defeating the Ender Dragon, every step mirrors real-life wisdom.',
      les1Title: 'Creativity',
      les1Desc: 'Turning simple blocks into castles, villages, and working machinery.',
      les2Title: 'Patience',
      les2Desc: 'Mining stone by stone teaches focus and steady long-term progress.',
      les3Title: 'Planning & Problem Solving',
      les3Desc: 'Preparing gear and strategy before stepping into the Nether and The End.',
      les4Title: 'Resilience',
      les4Desc: 'Even after losing everything to lava, you rebuild stronger than before.',
      les5Title: 'Courage',
      les5Desc: 'Facing the Ender Dragon teaches us to overcome fear step by step.',
      les6Title: 'Endless Growth',
      les6Desc: 'Beating the final boss does not end the world — it opens a brighter horizon.',
      djPrompt: 'Smash ANY key on your keyboard (TH/EN) or tap pads below',
      rcWarn: 'Warning: Right-click and inspecting page structure is discouraged.',
      extTitle: 'Custom Chrome Extension Detected',
      extDesc: 'Please disable custom or right-click extensions in chrome://extensions and reload this page.',
      extCopy: 'Copy chrome://extensions',
      extGuide: 'How to Disable',
      extDismiss: 'Dismiss'
    }
  };

  // =========================================================================
  // 2. STATE & HELPERS
  // =========================================================================
  const state = {
    tab: 'duo',
    lang: 'th',
    ecoMode: false,
    soundEnabled: false,
    volume: 0.75,
    autoScroll: false,
    autoSpeed: 1,
    autoScrollPos: 0,
    scrollY: 0,
    smoothScrollY: 0,
    djGenre: 'house',
    djBeatOn: false,
    djEchoOn: true,
    djFilterOn: false,
    djCombo: 0,
    djLastHitAt: 0,
    djJogAngleL: 0,
    djJogAngleR: 0,
    djJogVelL: 0.4,
    djJogVelR: 0.4,
    lastDuoStage: -1,
    lastMcChapter: -1,
    extNotified: false
  };

  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothstep = (e0, e1, x) => {
    const t = clamp((x - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  };

  function setupCanvas(canvas, w, h) {
    const cap = state.ecoMode ? 1 : 2;
    const dpr = Math.min(window.devicePixelRatio || 1, cap);
    const tw = Math.max(1, Math.floor(w * dpr));
    const th = Math.max(1, Math.floor(h * dpr));
    if (canvas.width !== tw || canvas.height !== th) {
      canvas.width = tw;
      canvas.height = th;
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  }

  // =========================================================================
  // 3. FIXED WEB AUDIO ENGINE (AMBIENT + STUDIO DJ SYNTH + BEAT SEQUENCER)
  // =========================================================================
  const F_MINOR_PENTATONIC = [
    174.61, 207.65, 233.08, 261.63, 311.13,
    349.23, 415.30, 466.16, 523.25, 622.25,
    698.46, 830.61, 932.33, 1046.50
  ];

  const GENRES = {
    house: { bpm: 124, kick: [1,0,0,0, 1,0,0,0, 1,0,0,0, 1,0,0,0], snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0], hat: [0,0,1,0, 0,0,1,0, 0,0,1,0, 0,0,1,1], bass: [1,0,0,1, 0,0,1,0, 1,0,0,1, 0,1,0,0] },
    trap: { bpm: 140, kick: [1,0,0,0, 0,0,1,0, 0,0,1,0, 0,0,0,0], snare: [0,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,0,0], hat: [1,1,1,1, 1,1,1,0, 1,1,1,1, 1,1,1,1], bass: [1,0,0,0, 0,0,1,0, 0,0,1,0, 0,1,0,0] },
    synthwave: { bpm: 118, kick: [1,0,0,0, 1,0,0,0, 1,0,0,0, 1,0,1,0], snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0], hat: [1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,1], bass: [1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1] },
    dnb: { bpm: 172, kick: [1,0,0,0, 0,0,0,0, 0,0,1,0, 0,0,0,0], snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0], hat: [1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,0], bass: [1,0,0,1, 0,0,1,0, 0,0,1,0, 0,1,0,0] }
  };

  const audio = {
    ctx: null,
    master: null,
    comp: null,
    analyser: null,
    filter: null,
    delay: null,
    delayGain: null,
    noiseBuffer: null,
    ambientOscs: [],
    ambientGain: null,
    activeVoices: 0,
    freqData: new Uint8Array(64),
    seqTimer: null,
    seqStep: 0,
    nextNoteTime: 0,

    ensure() {
      try {
        if (!this.ctx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return false;
          this.ctx = new AC();
          this.comp = this.ctx.createDynamicsCompressor();
          this.comp.threshold.value = -14;
          this.comp.ratio.value = 6;

          this.filter = this.ctx.createBiquadFilter();
          this.filter.type = 'lowpass';
          this.filter.frequency.value = 18000;
          this.filter.Q.value = 1.8;

          this.master = this.ctx.createGain();
          this.master.gain.value = state.volume;

          this.analyser = this.ctx.createAnalyser();
          this.analyser.fftSize = 128;
          this.freqData = new Uint8Array(this.analyser.frequencyBinCount);

          this.delay = this.ctx.createDelay(1.0);
          this.delay.delayTime.value = 0.24;
          this.delayGain = this.ctx.createGain();
          this.delayGain.gain.value = state.djEchoOn ? 0.28 : 0;
          const fb = this.ctx.createGain();
          fb.gain.value = 0.34;
          this.delay.connect(fb);
          fb.connect(this.delay);

          this.filter.connect(this.comp);
          this.filter.connect(this.delay);
          this.delay.connect(this.delayGain);
          this.delayGain.connect(this.comp);
          this.comp.connect(this.master);
          this.master.connect(this.analyser);
          this.analyser.connect(this.ctx.destination);

          // Pre-compute 0.35s white noise buffer for snares/hats/claps
          const len = Math.floor(this.ctx.sampleRate * 0.35);
          this.noiseBuffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
          const ch = this.noiseBuffer.getChannelData(0);
          for (let i = 0; i < len; i++) ch[i] = Math.random() * 2 - 1;
        }
        if (this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => {});
        }
        return true;
      } catch {
        return false;
      }
    },

    setVolume(v) {
      state.volume = v;
      if (this.master && this.ctx) {
        this.master.gain.setTargetAtTime(v, this.ctx.currentTime, 0.03);
      }
    },

    updateFx() {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      if (this.delayGain) {
        this.delayGain.gain.setTargetAtTime(state.djEchoOn ? 0.28 : 0, now, 0.04);
      }
      if (this.filter) {
        this.filter.frequency.setTargetAtTime(state.djFilterOn ? 950 : 18000, now, 0.06);
      }
    },

    startAmbientForTab(tab) {
      if (!state.soundEnabled || !this.ensure() || !this.ctx) return;
      this.stopAmbient();
      if (tab === 'dj') return; // Keep DJ tab punchy without background drone

      const now = this.ctx.currentTime;
      const amb = this.ctx.createGain();
      amb.gain.setValueAtTime(0.0001, now);
      amb.gain.linearRampToValueAtTime(0.08, now + 0.6);
      amb.connect(this.filter);
      this.ambientGain = amb;

      const freqs = tab === 'mc' ? [130.81, 196.0, 261.63] : [110.0, 164.81, 220.0];
      freqs.forEach((f, idx) => {
        const osc = this.ctx.createOscillator();
        osc.type = idx === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(f, now);
        osc.detune.setValueAtTime((idx - 1) * 6, now);
        osc.connect(amb);
        osc.start(now);
        this.ambientOscs.push(osc);
      });
    },

    stopAmbient() {
      if (this.ambientGain && this.ctx) {
        try {
          const now = this.ctx.currentTime;
          this.ambientGain.gain.cancelScheduledValues(now);
          this.ambientGain.gain.linearRampToValueAtTime(0.0001, now + 0.2);
        } catch {}
      }
      const oldOscs = this.ambientOscs;
      this.ambientOscs = [];
      setTimeout(() => {
        oldOscs.forEach((o) => {
          try { o.stop(); o.disconnect(); } catch {}
        });
      }, 240);
    },

    playWelcomeChime() {
      if (!this.ensure() || !this.ctx) return;
      [261.63, 329.63, 392.0, 523.25].forEach((f, idx) => {
        this.playLead(f, this.ctx.currentTime + idx * 0.065, 0.35, 0.16);
      });
    },

    playKick(time = null) {
      if (!this.ensure() || !this.ctx || this.activeVoices > 16) return;
      const t = time ?? this.ctx.currentTime;
      this.activeVoices++;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(145, t);
      osc.frequency.exponentialRampToValueAtTime(42, t + 0.12);
      gain.gain.setValueAtTime(0.85, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
      osc.connect(gain);
      gain.connect(this.comp);
      osc.start(t);
      osc.stop(t + 0.3);
      osc.onended = () => { this.activeVoices = Math.max(0, this.activeVoices - 1); };
    },

    playSnare(time = null) {
      if (!this.ensure() || !this.ctx || this.activeVoices > 16) return;
      const t = time ?? this.ctx.currentTime;
      this.activeVoices++;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'highpass';
      bp.frequency.value = 1200;
      const ng = this.ctx.createGain();
      ng.gain.setValueAtTime(0.45, t);
      ng.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
      src.connect(bp);
      bp.connect(ng);
      ng.connect(this.filter);
      src.start(t);
      src.stop(t + 0.19);
      src.onended = () => { this.activeVoices = Math.max(0, this.activeVoices - 1); };
    },

    playHat(time = null, open = false) {
      if (!this.ensure() || !this.ctx || this.activeVoices > 16) return;
      const t = time ?? this.ctx.currentTime;
      this.activeVoices++;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const hp = this.ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 6500;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(open ? 0.24 : 0.15, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + (open ? 0.22 : 0.055));
      src.connect(hp);
      hp.connect(g);
      g.connect(this.filter);
      src.start(t);
      src.stop(t + (open ? 0.24 : 0.065));
      src.onended = () => { this.activeVoices = Math.max(0, this.activeVoices - 1); };
    },

    playBass(freq = 87.31, time = null) {
      if (!this.ensure() || !this.ctx || this.activeVoices > 16) return;
      const t = time ?? this.ctx.currentTime;
      this.activeVoices++;
      const osc = this.ctx.createOscillator();
      const lp = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, t);
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(480, t);
      lp.frequency.exponentialRampToValueAtTime(110, t + 0.18);
      g.gain.setValueAtTime(0.36, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      osc.connect(lp);
      lp.connect(g);
      g.connect(this.comp);
      osc.start(t);
      osc.stop(t + 0.24);
      osc.onended = () => { this.activeVoices = Math.max(0, this.activeVoices - 1); };
    },

    playLead(freq, time = null, dur = 0.28, vol = 0.26) {
      if (!this.ensure() || !this.ctx || this.activeVoices > 16) return;
      const t = time ?? this.ctx.currentTime;
      this.activeVoices++;
      const o1 = this.ctx.createOscillator();
      const o2 = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o1.type = 'sawtooth';
      o2.type = 'triangle';
      o1.frequency.setValueAtTime(freq, t);
      o2.frequency.setValueAtTime(freq * 1.005, t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o1.connect(g);
      o2.connect(g);
      g.connect(this.filter);
      o1.start(t);
      o2.start(t);
      o1.stop(t + dur + 0.02);
      o2.stop(t + dur + 0.02);
      o1.onended = () => { this.activeVoices = Math.max(0, this.activeVoices - 1); };
    },

    playLaser() {
      if (!this.ensure() || !this.ctx || this.activeVoices > 16) return;
      const t = this.ctx.currentTime;
      this.activeVoices++;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1400, t);
      osc.frequency.exponentialRampToValueAtTime(160, t + 0.22);
      g.gain.setValueAtTime(0.28, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.23);
      osc.connect(g);
      g.connect(this.filter);
      osc.start(t);
      osc.stop(t + 0.24);
      osc.onended = () => { this.activeVoices = Math.max(0, this.activeVoices - 1); };
    },

    startBeatLoop() {
      if (!this.ensure() || !this.ctx) return;
      this.stopBeatLoop();
      this.seqStep = 0;
      this.nextNoteTime = this.ctx.currentTime + 0.04;
      this.seqTimer = window.setInterval(() => {
        if (!state.djBeatOn || !this.ctx) return;
        const g = GENRES[state.djGenre];
        const stepSec = 60 / g.bpm / 4;
        while (this.nextNoteTime < this.ctx.currentTime + 0.12) {
          const s = this.seqStep % 16;
          if (g.kick[s]) {
            this.playKick(this.nextNoteTime);
            state.djJogVelL = 2.6;
          }
          if (g.snare[s]) {
            this.playSnare(this.nextNoteTime);
            state.djJogVelR = 2.6;
          }
          if (g.hat[s]) this.playHat(this.nextNoteTime, s === 15);
          if (g.bass[s]) {
            const bassNotes = [87.31, 87.31, 103.83, 116.54];
            this.playBass(bassNotes[Math.floor(s / 4) % 4], this.nextNoteTime);
          }
          this.nextNoteTime += stepSec;
          this.seqStep++;
        }
      }, 25);
    },

    stopBeatLoop() {
      if (this.seqTimer) {
        clearInterval(this.seqTimer);
        this.seqTimer = null;
      }
    }
  };

  // =========================================================================
  // 4. DOM REFERENCES & SETTINGS / TAB CONTROLLER
  // =========================================================================
  const dom = {
    scrollProgress: document.getElementById('scroll-progress'),
    navTabs: Array.from(document.querySelectorAll('.nav-tab')),
    panels: {
      duo: document.getElementById('panel-duo'),
      mc: document.getElementById('panel-mc'),
      dj: document.getElementById('panel-dj')
    },
    btnAutoScroll: document.getElementById('btn-auto-scroll'),
    btnSettings: document.getElementById('btn-settings'),
    settingsPopover: document.getElementById('settings-popover'),
    btnSound: document.getElementById('btn-sound'),
    sliderVolume: document.getElementById('slider-volume'),
    btnLangTh: document.getElementById('btn-lang-th'),
    btnLangEn: document.getElementById('btn-lang-en'),
    btnPerf60: document.getElementById('btn-perf-60'),
    btnPerfEco: document.getElementById('btn-perf-eco'),
    settingsApkLink: document.getElementById('settings-apk-link'),

    // Duo Pro
    duoHeroAct: document.getElementById('duo-act-hero'),
    duoHeroImg: document.getElementById('duo-hero-img'),
    duoHeroCopy: document.getElementById('duo-hero-copy'),
    duoScrollCue: document.getElementById('duo-scroll-cue'),
    duoFoldAct: document.getElementById('duo-act-fold'),
    duoCanvas: document.getElementById('duo-canvas'),
    duoHingeVal: document.getElementById('duo-hinge-val'),
    duoFormVal: document.getElementById('duo-form-val'),
    duoStageTag: document.getElementById('duo-stage-tag'),
    duoStageTitle: document.getElementById('duo-stage-title'),
    duoStageDesc: document.getElementById('duo-stage-desc'),
    duoXrayAct: document.getElementById('duo-act-xray'),
    duoXrayImg: document.getElementById('duo-xray-img'),
    duoXrayCopy: document.getElementById('duo-xray-copy'),

    // Minecraft
    mcJourney: document.getElementById('mc-journey'),
    mcScenes: Array.from(document.querySelectorAll('.mc-scene-img')),
    mcFxCanvas: document.getElementById('mc-fx-canvas'),
    mcDayLabel: document.getElementById('mc-day-label'),
    mcChapterTag: document.getElementById('mc-chapter-tag'),
    mcXpLvl: document.getElementById('mc-xp-lvl'),
    mcXpFill: document.getElementById('mc-xp-fill'),
    mcBossWrap: document.getElementById('mc-boss-wrap'),
    mcBossName: document.getElementById('mc-boss-name'),
    mcBossPct: document.getElementById('mc-boss-pct'),
    mcBossFill: document.getElementById('mc-boss-fill'),
    mcStoryStep: document.getElementById('mc-story-step'),
    mcStoryTitle: document.getElementById('mc-story-title'),
    mcStoryDesc: document.getElementById('mc-story-desc'),

    // DJ Deck
    btnDjBeat: document.getElementById('btn-dj-beat'),
    btnDjEcho: document.getElementById('btn-dj-echo'),
    btnDjFilter: document.getElementById('btn-dj-filter'),
    djBpmVal: document.getElementById('dj-bpm-val'),
    djComboVal: document.getElementById('dj-combo-val'),
    djJogL: document.getElementById('dj-jog-left'),
    djJogR: document.getElementById('dj-jog-right'),
    djSpectrum: document.getElementById('dj-spectrum'),
    djLastHit: document.getElementById('dj-last-hit'),
    djLaunchpad: document.getElementById('dj-launchpad'),

    // Warnings
    toastWarning: document.getElementById('toast-warning'),
    extModal: document.getElementById('ext-warning-modal'),
    btnExtCopy: document.getElementById('btn-ext-copy'),
    btnExtDismiss: document.getElementById('btn-ext-dismiss')
  };

  if (window.AndroidApp && dom.settingsApkLink) {
    dom.settingsApkLink.style.display = 'none';
  }

  function applyLanguage(lang) {
    state.lang = lang;
    document.documentElement.lang = lang;
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (k && dict[k]) el.textContent = dict[k];
    });
    dom.btnSound.textContent = state.soundEnabled ? dict.soundOn : dict.soundOff;
    dom.btnLangTh.classList.toggle('is-active', lang === 'th');
    dom.btnLangEn.classList.toggle('is-active', lang === 'en');
    state.lastDuoStage = -1;
    state.lastMcChapter = -1;
  }

  function setSoundEnabled(on) {
    state.soundEnabled = on;
    dom.btnSound.classList.toggle('is-active', on);
    dom.btnSound.setAttribute('aria-pressed', String(on));
    dom.btnSound.textContent = on ? I18N[state.lang].soundOn : I18N[state.lang].soundOff;
    if (on) {
      audio.ensure();
      audio.setVolume(state.volume);
      audio.playWelcomeChime();
      audio.startAmbientForTab(state.tab);
    } else {
      audio.stopAmbient();
      if (state.djBeatOn) setDjBeat(false);
    }
  }

  function setAutoScroll(active) {
    state.autoScroll = active;
    if (active) {
      state.autoScrollPos = window.scrollY || 0;
    }
    dom.btnAutoScroll.classList.toggle('is-active', active);
    dom.btnAutoScroll.setAttribute('aria-pressed', String(active));
  }

  function switchTab(tabId) {
    if (!dom.panels[tabId]) return;
    state.tab = tabId;
    document.body.setAttribute('data-tab', tabId);

    dom.navTabs.forEach((t) => {
      const active = t.getAttribute('data-tab-target') === tabId;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });

    Object.entries(dom.panels).forEach(([k, panel]) => {
      const active = k === tabId;
      panel.hidden = !active;
      panel.classList.toggle('is-active', active);
    });

    setAutoScroll(false);
    dom.btnAutoScroll.style.display = tabId === 'dj' ? 'none' : 'inline-flex';
    window.scrollTo(0, 0);
    state.smoothScrollY = 0;
    dom.scrollProgress.style.transform = 'scaleX(0)';

    if (state.soundEnabled) {
      audio.startAmbientForTab(tabId);
    }
  }

  dom.navTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      switchTab(btn.getAttribute('data-tab-target'));
    });
  });

  dom.btnAutoScroll.addEventListener('click', () => setAutoScroll(!state.autoScroll));

  dom.btnSettings.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = !dom.settingsPopover.classList.contains('is-open');
    dom.settingsPopover.classList.toggle('is-open', open);
    dom.settingsPopover.setAttribute('aria-hidden', String(!open));
    dom.btnSettings.setAttribute('aria-expanded', String(open));
  });

  document.addEventListener('click', (e) => {
    if (!dom.settingsPopover.contains(e.target) && e.target !== dom.btnSettings) {
      dom.settingsPopover.classList.remove('is-open');
      dom.settingsPopover.setAttribute('aria-hidden', 'true');
      dom.btnSettings.setAttribute('aria-expanded', 'false');
    }
  });

  dom.btnSound.addEventListener('click', () => setSoundEnabled(!state.soundEnabled));
  dom.sliderVolume.addEventListener('input', (e) => audio.setVolume(Number(e.target.value) / 100));

  document.querySelectorAll('[data-auto-speed]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-auto-speed]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      state.autoSpeed = Number(btn.getAttribute('data-auto-speed')) || 1;
    });
  });

  dom.btnLangTh.addEventListener('click', () => applyLanguage('th'));
  dom.btnLangEn.addEventListener('click', () => applyLanguage('en'));
  dom.btnPerf60.addEventListener('click', () => {
    state.ecoMode = false;
    dom.btnPerf60.classList.add('is-active');
    dom.btnPerfEco.classList.remove('is-active');
  });
  dom.btnPerfEco.addEventListener('click', () => {
    state.ecoMode = true;
    dom.btnPerfEco.classList.add('is-active');
    dom.btnPerf60.classList.remove('is-active');
  });

  document.querySelectorAll('[data-warp-top]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setAutoScroll(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  // Pause auto-scroll gracefully on manual scroll
  window.addEventListener('wheel', () => { if (state.autoScroll) setAutoScroll(false); }, { passive: true });
  window.addEventListener('touchmove', () => { if (state.autoScroll) setAutoScroll(false); }, { passive: true });
  window.addEventListener('keydown', (e) => {
    if (state.autoScroll && ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', ' '].includes(e.key)) {
      setAutoScroll(false);
    }
  });

  // =========================================================================
  // 5. NON-BLOCKING RIGHT-CLICK TOAST & EXTENSION DETECTOR
  // =========================================================================
  let toastTimer = null;
  function showWarningToast() {
    dom.toastWarning.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      dom.toastWarning.classList.remove('is-visible');
    }, 3400);
  }

  function isExtensionUrl(url) {
    if (!url || typeof url !== 'string') return false;
    const u = url.trim().toLowerCase();
    return (
      u.startsWith('chrome-extension://') ||
      u.startsWith('moz-extension://') ||
      u.startsWith('edge-extension://') ||
      u.startsWith('safari-extension://')
    );
  }

  function triggerExtensionNotice() {
    if (state.extNotified) return;
    state.extNotified = true;
    dom.extModal.classList.add('is-open');
    dom.extModal.setAttribute('aria-hidden', 'false');
  }

  function initProtection() {
    // Allow right-click without closing/blocking the site, show a clean warning toast
    window.addEventListener('contextmenu', () => {
      showWarningToast();
    }, { capture: true });

    dom.btnExtCopy.addEventListener('click', () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText('chrome://extensions').then(() => {
          dom.btnExtCopy.textContent = '✓ chrome://extensions';
        }).catch(() => {});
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
          if (isExtensionUrl(src)) {
            triggerExtensionNotice();
            return;
          }
          if (node.querySelectorAll) {
            const found = node.querySelectorAll('[src^="chrome-extension://"], [href^="chrome-extension://"], [src^="moz-extension://"]');
            if (found.length > 0) {
              triggerExtensionNotice();
              return;
            }
          }
        }
      }
    });
    obs.observe(document.documentElement, { childList: true, subtree: true });

    window.setInterval(() => {
      if (state.extNotified) return;
      try {
        const res = performance.getEntriesByType('resource');
        for (let i = 0; i < res.length; i++) {
          if (isExtensionUrl(res[i].name)) {
            triggerExtensionNotice();
            return;
          }
        }
      } catch {}
    }, 2500);
  }

  // =========================================================================
  // 6. TAB 1: REALISTIC 3D FOLDABLE DUO PRO RENDERER
  // =========================================================================
  function getSectionProgress(el) {
    const rect = el.getBoundingClientRect();
    const span = Math.max(1, el.offsetHeight - window.innerHeight);
    return clamp(-rect.top / span, 0, 1);
  }

  function drawIsoQuad(ctx, pts, fill, stroke = null) {
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
  }

  function renderDuoTab(t) {
    // Act 1: Hero image scale & spotlight fade
    const p1 = getSectionProgress(dom.duoHeroAct);
    dom.duoHeroImg.style.transform = `scale(${(1 + p1 * 0.16).toFixed(3)})`;
    dom.duoHeroCopy.style.opacity = clamp(1 - p1 * 1.5, 0, 1).toFixed(3);
    dom.duoHeroCopy.style.transform = `translate3d(0, ${(-p1 * 48).toFixed(1)}px, 0)`;
    dom.duoScrollCue.style.opacity = clamp(1 - p1 * 3, 0, 1).toFixed(3);

    // Act 2: Realistic 3D Metallic Foldable Dual-Screen Laptop/Phone
    const p2 = getSectionProgress(dom.duoFoldAct);
    const rect = dom.duoCanvas.getBoundingClientRect();
    if (rect.width > 10 && rect.height > 10) {
      const ctx = setupCanvas(dom.duoCanvas, rect.width, rect.height);
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      const openProg = smoothstep(0.02, 0.36, p2);
      const detachProg = smoothstep(0.38, 0.68, p2);
      const tentProg = smoothstep(0.70, 0.96, p2);

      const hingeDeg = Math.round(openProg * 112 + tentProg * 48);
      dom.duoHingeVal.textContent = `${hingeDeg}°`;
      dom.duoFormVal.textContent = p2 < 0.35 ? 'LAPTOP' : p2 < 0.70 ? 'DUAL OLED' : 'FOLD HYBRID';

      const stageIdx = p2 < 0.36 ? 0 : p2 < 0.70 ? 1 : 2;
      if (stageIdx !== state.lastDuoStage) {
        state.lastDuoStage = stageIdx;
        const st = I18N[state.lang].duoStages[stageIdx];
        dom.duoStageTag.textContent = st.tag;
        dom.duoStageTitle.textContent = st.title;
        dom.duoStageDesc.textContent = st.desc;
      }

      // 3D Camera projection for brushed titanium chassis
      const yaw = -0.35 + p2 * 0.75 + Math.sin(t * 0.6) * 0.04;
      const pitch = 0.58 - tentProg * 0.28;
      const devW = Math.min(w, h) * 0.44;
      const devD = devW * 0.66;
      const fov = 900;
      const cx = w * 0.5;
      const cy = h * 0.52;

      const proj = (x, y, z) => {
        // Rotate Y then X
        const cy1 = Math.cos(yaw), sy1 = Math.sin(yaw);
        const x1 = x * cy1 + z * sy1;
        const z1 = -x * sy1 + z * cy1;
        const cx1 = Math.cos(pitch), sx1 = Math.sin(pitch);
        const y2 = y * cx1 - z1 * sx1;
        const z2 = y * sx1 + z1 * cx1;
        const sc = fov / Math.max(120, fov - z2);
        return { x: cx + x1 * sc, y: cy + y2 * sc };
      };

      // Subtle studio floor shadow
      const sh = ctx.createRadialGradient(cx, cy + devD * 0.55, 10, cx, cy + devD * 0.55, devW * 0.95);
      sh.addColorStop(0, 'rgba(34, 211, 238, 0.16)');
      sh.addColorStop(1, 'rgba(4, 5, 9, 0)');
      ctx.fillStyle = sh;
      ctx.fillRect(0, 0, w, h);

      // Base lower chassis + lower OLED screen
      const basePts = [
        proj(-devW * 0.5, 0, 0),
        proj(devW * 0.5, 0, 0),
        proj(devW * 0.5, 0, devD),
        proj(-devW * 0.5, 0, devD)
      ];
      const baseGrad = ctx.createLinearGradient(basePts[0].x, basePts[0].y, basePts[2].x, basePts[2].y);
      baseGrad.addColorStop(0, '#475569');
      baseGrad.addColorStop(0.5, '#1e293b');
      baseGrad.addColorStop(1, '#0f172a');
      drawIsoQuad(ctx, basePts, baseGrad, 'rgba(226, 232, 240, 0.35)');

      // Lower glowing OLED display inside base
      const m = 0.08;
      const lowerScr = [
        proj(-devW * (0.5 - m), -1, devD * m),
        proj(devW * (0.5 - m), -1, devD * m),
        proj(devW * (0.5 - m), -1, devD * (1 - m)),
        proj(-devW * (0.5 - m), -1, devD * (1 - m))
      ];
      const scrGrad = ctx.createLinearGradient(lowerScr[0].x, lowerScr[0].y, lowerScr[2].x, lowerScr[2].y);
      scrGrad.addColorStop(0, `rgba(34, 211, 238, ${0.25 + openProg * 0.55})`);
      scrGrad.addColorStop(0.6, `rgba(99, 102, 241, ${0.25 + openProg * 0.55})`);
      scrGrad.addColorStop(1, '#020617');
      drawIsoQuad(ctx, lowerScr, scrGrad, 'rgba(34, 211, 238, 0.55)');

      // Detachable Magnetic Keyboard sliding forward/up
      const kbY = -4 - detachProg * 36;
      const kbZ = devD * (0.04 + detachProg * 0.85);
      const kbAlpha = clamp(1 - smoothstep(0.62, 0.78, p2), 0, 1);
      if (kbAlpha > 0.02) {
        ctx.save();
        ctx.globalAlpha = kbAlpha;
        const kbPts = [
          proj(-devW * 0.46, kbY, kbZ),
          proj(devW * 0.46, kbY, kbZ),
          proj(devW * 0.46, kbY, kbZ + devD * 0.84),
          proj(-devW * 0.46, kbY, kbZ + devD * 0.84)
        ];
        drawIsoQuad(ctx, kbPts, 'rgba(15, 23, 42, 0.94)', 'rgba(148, 163, 184, 0.45)');
        ctx.restore();
      }

      // Upper foldable Titanium lid rotating around hinge z = 0
      const lidAngle = openProg * 1.92; // ~110 deg
      const lidY = -Math.sin(lidAngle) * devD;
      const lidZ = Math.cos(lidAngle) * devD;
      const lidPts = [
        proj(-devW * 0.5, 0, 0),
        proj(devW * 0.5, 0, 0),
        proj(devW * 0.5, lidY, lidZ),
        proj(-devW * 0.5, lidY, lidZ)
      ];
      const lidGrad = ctx.createLinearGradient(lidPts[0].x, lidPts[0].y, lidPts[2].x, lidPts[2].y);
      lidGrad.addColorStop(0, '#64748b');
      lidGrad.addColorStop(0.5, '#334155');
      lidGrad.addColorStop(1, '#0f172a');
      drawIsoQuad(ctx, lidPts, lidGrad, 'rgba(241, 245, 249, 0.45)');

      // Upper OLED display
      if (openProg > 0.08) {
        const upScr = [
          proj(-devW * (0.5 - m), lidY * 0.06, lidZ * 0.06),
          proj(devW * (0.5 - m), lidY * 0.06, lidZ * 0.06),
          proj(devW * (0.5 - m), lidY * 0.94, lidZ * 0.94),
          proj(-devW * (0.5 - m), lidY * 0.94, lidZ * 0.94)
        ];
        const upGrad = ctx.createLinearGradient(upScr[0].x, upScr[0].y, upScr[2].x, upScr[2].y);
        upGrad.addColorStop(0, '#0ea5e9');
        upGrad.addColorStop(0.55, '#6366f1');
        upGrad.addColorStop(1, '#090d16');
        drawIsoQuad(ctx, upScr, upGrad, 'rgba(34, 211, 238, 0.75)');
      }

      // Precision titanium hinge bar
      const hL = proj(-devW * 0.48, 0, 0);
      const hR = proj(devW * 0.48, 0, 0);
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(hL.x, hL.y);
      ctx.lineTo(hR.x, hR.y);
      ctx.stroke();
    }

    // Act 3: Internal X-Ray image parallax
    const p3 = getSectionProgress(dom.duoXrayAct);
    dom.duoXrayImg.style.transform = `scale(${(1.12 - p3 * 0.12).toFixed(3)})`;
    dom.duoXrayCopy.style.opacity = clamp(smoothstep(0.05, 0.35, p3) * (1 - smoothstep(0.75, 1, p3)), 0.15, 1).toFixed(3);
  }

  // =========================================================================
  // 7. TAB 2: MINECRAFT INTERACTIVE ADVENTURE & PARTICLE FX
  // =========================================================================
  const mcParticles = Array.from({ length: 46 }, () => ({
    x: Math.random(),
    y: Math.random(),
    s: Math.random() * 3 + 1.5,
    vy: Math.random() * 0.002 + 0.0008,
    vx: (Math.random() - 0.5) * 0.001
  }));

  function renderMcTab(t) {
    const p = getSectionProgress(dom.mcJourney);
    const chIdx = Math.min(5, Math.floor(p * 6));

    // Crossfade active shader-lit scene + smooth zoom
    dom.mcScenes.forEach((img, idx) => {
      const active = idx === chIdx;
      img.classList.toggle('is-active', active);
      if (active) {
        const localP = (p * 6) - chIdx;
        img.style.transform = `scale(${(1.0 + localP * 0.08).toFixed(3)})`;
      }
    });

    // Update modest HUD & Story card
    if (chIdx !== state.lastMcChapter) {
      state.lastMcChapter = chIdx;
      const ch = I18N[state.lang].mcChapters[chIdx];
      dom.mcDayLabel.textContent = ch.day;
      dom.mcChapterTag.textContent = ch.tag;
      dom.mcStoryStep.textContent = `CHAPTER 0${chIdx + 1} / 06`;
      dom.mcStoryTitle.textContent = ch.title;
      dom.mcStoryDesc.textContent = ch.desc;
    }

    // XP progression (Lv. 1 -> Lv. 68)
    const lvl = 1 + Math.round(p * 67);
    dom.mcXpLvl.textContent = `Lv. ${lvl}`;
    dom.mcXpFill.style.transform = `scaleX(${Math.max(0.05, ((p * 6) % 1) || 0.98).toFixed(3)})`;

    // Ender Dragon Boss Bar (Ch 5 drains 100% -> 0%, Ch 6 shows Defeated)
    const showBoss = chIdx >= 4;
    dom.mcBossWrap.classList.toggle('is-visible', showBoss);
    dom.mcBossWrap.setAttribute('aria-hidden', String(!showBoss));
    if (chIdx === 4) {
      const localBattle = clamp((p * 6) - 4, 0, 1);
      const hp = Math.round((1 - localBattle) * 100);
      dom.mcBossName.textContent = 'ENDER DRAGON';
      dom.mcBossPct.textContent = `${hp}%`;
      dom.mcBossFill.style.transform = `scaleX(${(hp / 100).toFixed(3)})`;
    } else if (chIdx === 5) {
      dom.mcBossName.textContent = '✦ DRAGON DEFEATED ✦';
      dom.mcBossPct.textContent = '0%';
      dom.mcBossFill.style.transform = 'scaleX(0)';
    }

    // Ambient chapter-matched voxel particles
    const rect = dom.mcFxCanvas.getBoundingClientRect();
    if (rect.width > 10 && rect.height > 10) {
      const ctx = setupCanvas(dom.mcFxCanvas, rect.width, rect.height);
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      const colors = ['#fde047', '#fb923c', '#22d3ee', '#f97316', '#c084fc', '#4ade80'];
      const col = colors[chIdx];
      const upDir = chIdx >= 3 ? -1 : 1; // Embers/End particles rise, dawn/snow drift

      ctx.fillStyle = col;
      for (const pt of mcParticles) {
        pt.y += pt.vy * upDir;
        pt.x += pt.vx + Math.sin(t + pt.y * 8) * 0.0004;
        if (pt.y > 1) pt.y = 0;
        if (pt.y < 0) pt.y = 1;
        if (pt.x > 1) pt.x = 0;
        if (pt.x < 0) pt.x = 1;
        ctx.globalAlpha = 0.45 + 0.35 * Math.sin(t * 2 + pt.x * 10);
        ctx.fillRect(pt.x * w, pt.y * h, pt.s, pt.s);
      }
      ctx.globalAlpha = 1;
    }
  }

  // =========================================================================
  // 8. TAB 3: KEYBOARD SMASH DJ DECK (THAI & ENGLISH LAYOUT SAFE VIA e.code)
  // =========================================================================
  const DJ_ROWS = [
    [
      { code: 'Digit1', label: '1', cat: 'fx', sub: 'HAT' },
      { code: 'Digit2', label: '2', cat: 'fx', sub: 'OPEN' },
      { code: 'Digit3', label: '3', cat: 'fx', sub: 'LASER' },
      { code: 'Digit4', label: '4', cat: 'fx', sub: 'HAT' },
      { code: 'Digit5', label: '5', cat: 'fx', sub: 'SNR' },
      { code: 'Digit6', label: '6', cat: 'fx', sub: 'HAT' },
      { code: 'Digit7', label: '7', cat: 'fx', sub: 'LASER' },
      { code: 'Digit8', label: '8', cat: 'fx', sub: 'OPEN' },
      { code: 'Digit9', label: '9', cat: 'fx', sub: 'SNR' },
      { code: 'Digit0', label: '0', cat: 'fx', sub: 'CRASH' }
    ],
    [
      { code: 'KeyQ', label: 'Q', cat: 'lead', sub: 'F4' },
      { code: 'KeyW', label: 'W', cat: 'lead', sub: 'Ab4' },
      { code: 'KeyE', label: 'E', cat: 'lead', sub: 'Bb4' },
      { code: 'KeyR', label: 'R', cat: 'lead', sub: 'C5' },
      { code: 'KeyT', label: 'T', cat: 'lead', sub: 'Eb5' },
      { code: 'KeyY', label: 'Y', cat: 'lead', sub: 'F5' },
      { code: 'KeyU', label: 'U', cat: 'lead', sub: 'Ab5' },
      { code: 'KeyI', label: 'I', cat: 'lead', sub: 'Bb5' },
      { code: 'KeyO', label: 'O', cat: 'lead', sub: 'C6' },
      { code: 'KeyP', label: 'P', cat: 'lead', sub: 'Eb6' }
    ],
    [
      { code: 'KeyA', label: 'A', cat: 'chord', sub: 'Fm' },
      { code: 'KeyS', label: 'S', cat: 'chord', sub: 'Ab' },
      { code: 'KeyD', label: 'D', cat: 'chord', sub: 'Bb' },
      { code: 'KeyF', label: 'F', cat: 'chord', sub: 'Cm' },
      { code: 'KeyG', label: 'G', cat: 'chord', sub: 'Eb' },
      { code: 'KeyH', label: 'H', cat: 'chord', sub: 'BASS' },
      { code: 'KeyJ', label: 'J', cat: 'chord', sub: 'BASS' },
      { code: 'KeyK', label: 'K', cat: 'chord', sub: 'PLUCK' },
      { code: 'KeyL', label: 'L', cat: 'chord', sub: 'PLUCK' }
    ],
    [
      { code: 'KeyZ', label: 'Z', cat: 'drum', sub: 'KICK' },
      { code: 'KeyX', label: 'X', cat: 'drum', sub: 'SNARE' },
      { code: 'KeyC', label: 'C', cat: 'drum', sub: '808' },
      { code: 'KeyV', label: 'V', cat: 'drum', sub: 'HAT' },
      { code: 'KeyB', label: 'B', cat: 'drum', sub: 'KICK' },
      { code: 'KeyN', label: 'N', cat: 'drum', sub: 'SNARE' },
      { code: 'KeyM', label: 'M', cat: 'drum', sub: '808' },
      { code: 'Space', label: 'SPACE', cat: 'drum', sub: 'DROP KICK' }
    ]
  ];

  const padMap = new Map();
  function buildDjLaunchpad() {
    dom.djLaunchpad.innerHTML = '';
    DJ_ROWS.forEach((row) => {
      const rowEl = document.createElement('div');
      rowEl.className = 'dj-row';
      row.forEach((item, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'dj-key-pad' + (item.code === 'Space' ? ' is-space' : '');
        btn.setAttribute('data-cat', item.cat);
        btn.setAttribute('data-code', item.code);
        btn.innerHTML = `<strong>${item.label}</strong><span>${item.sub}</span>`;
        btn.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          fireDjKey(item.code, item.label, item.cat, idx);
        });
        rowEl.appendChild(btn);
        padMap.set(item.code, { btn, ...item, idx });
      });
      dom.djLaunchpad.appendChild(rowEl);
    });
  }

  function hashCodeStr(str) {
    let h = 0;
    for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0;
    return Math.abs(h);
  }

  function fireDjKey(code, label = null, cat = null, idx = 0) {
    // Auto-enable audio seamlessly on DJ deck interaction!
    if (!state.soundEnabled) {
      setSoundEnabled(true);
    } else {
      audio.ensure();
    }

    const mapped = padMap.get(code);
    const hitCat = cat || mapped?.cat || ['lead', 'drum', 'chord', 'fx'][hashCodeStr(code) % 4];
    const hitLabel = label || mapped?.label || code.replace(/^Key|^Digit/, '');
    const noteIdx = (mapped ? mapped.idx : hashCodeStr(code)) % F_MINOR_PENTATONIC.length;

    if (hitCat === 'drum') {
      if (code === 'KeyX' || code === 'KeyN') audio.playSnare();
      else if (code === 'KeyV') audio.playHat(null, true);
      else if (code === 'KeyC' || code === 'KeyM') audio.playBass(F_MINOR_PENTATONIC[noteIdx % 4] * 0.5);
      else audio.playKick();
      state.djJogVelL = 4.2;
      dom.djJogL.classList.add('is-hit');
      setTimeout(() => dom.djJogL.classList.remove('is-hit'), 110);
    } else if (hitCat === 'fx') {
      if (code === 'Digit3' || code === 'Digit7') audio.playLaser();
      else if (code === 'Digit5' || code === 'Digit9') audio.playSnare();
      else audio.playHat(null, code === 'Digit2' || code === 'Digit8' || code === 'Digit0');
      state.djJogVelR = 3.8;
    } else if (hitCat === 'chord') {
      const f = F_MINOR_PENTATONIC[noteIdx % 6];
      audio.playLead(f, null, 0.38, 0.19);
      audio.playLead(f * 1.5, null, 0.36, 0.14);
      state.djJogVelR = 3.2;
      dom.djJogR.classList.add('is-hit');
      setTimeout(() => dom.djJogR.classList.remove('is-hit'), 110);
    } else {
      const f = F_MINOR_PENTATONIC[(noteIdx + 4) % F_MINOR_PENTATONIC.length];
      audio.playLead(f, null, 0.25, 0.24);
      state.djJogVelR = 3.6;
      dom.djJogR.classList.add('is-hit');
      setTimeout(() => dom.djJogR.classList.remove('is-hit'), 110);
    }

    const now = performance.now();
    state.djCombo = now - state.djLastHitAt < 1800 ? state.djCombo + 1 : 1;
    state.djLastHitAt = now;
    dom.djComboVal.textContent = String(state.djCombo).padStart(3, '0');
    dom.djLastHit.textContent = `HIT // ${hitLabel} [${hitCat.toUpperCase()}]`;

    if (mapped) {
      mapped.btn.classList.add('is-lit');
      setTimeout(() => mapped.btn.classList.remove('is-lit'), 130);
    }
  }

  function setDjBeat(on) {
    state.djBeatOn = on;
    dom.btnDjBeat.classList.toggle('is-active', on);
    dom.btnDjBeat.setAttribute('aria-pressed', String(on));
    dom.btnDjBeat.textContent = on ? 'BEAT LOOP: ON' : 'BEAT LOOP: OFF';
    if (on) {
      if (!state.soundEnabled) setSoundEnabled(true);
      audio.startBeatLoop();
    } else {
      audio.stopBeatLoop();
    }
  }

  dom.btnDjBeat.addEventListener('click', () => setDjBeat(!state.djBeatOn));
  dom.btnDjEcho.addEventListener('click', () => {
    state.djEchoOn = !state.djEchoOn;
    dom.btnDjEcho.classList.toggle('is-active', state.djEchoOn);
    dom.btnDjEcho.setAttribute('aria-pressed', String(state.djEchoOn));
    audio.updateFx();
  });
  dom.btnDjFilter.addEventListener('click', () => {
    state.djFilterOn = !state.djFilterOn;
    dom.btnDjFilter.classList.toggle('is-active', state.djFilterOn);
    dom.btnDjFilter.setAttribute('aria-pressed', String(state.djFilterOn));
    audio.updateFx();
  });

  document.querySelectorAll('[data-dj-genre]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-dj-genre]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      state.djGenre = btn.getAttribute('data-dj-genre') || 'house';
      dom.djBpmVal.textContent = String(GENRES[state.djGenre].bpm);
      if (!state.djBeatOn) setDjBeat(true);
    });
  });

  // Any keyboard press on DJ tab fires a sound regardless of Thai or English IME!
  window.addEventListener('keydown', (e) => {
    if (state.tab !== 'dj') return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.repeat) return;
    if (e.code === 'Space') e.preventDefault();
    fireDjKey(e.code || e.key || 'KeyA');
  });

  function renderDjTab(t) {
    state.djJogVelL = lerp(state.djJogVelL, state.djBeatOn ? 1.1 : 0.25, 0.08);
    state.djJogVelR = lerp(state.djJogVelR, state.djBeatOn ? 1.1 : 0.25, 0.08);
    state.djJogAngleL = (state.djJogAngleL + state.djJogVelL) % 360;
    state.djJogAngleR = (state.djJogAngleR + state.djJogVelR) % 360;
    dom.djJogL.style.transform = `rotate(${state.djJogAngleL.toFixed(1)}deg)`;
    dom.djJogR.style.transform = `rotate(${state.djJogAngleR.toFixed(1)}deg)`;

    const rect = dom.djSpectrum.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    const ctx = setupCanvas(dom.djSpectrum, rect.width, rect.height);
    const w = rect.width;
    const h = rect.height;
    ctx.clearRect(0, 0, w, h);

    if (audio.analyser && state.soundEnabled) {
      audio.analyser.getByteFrequencyData(audio.freqData);
    }

    const bars = 48;
    const barW = w / bars;
    for (let i = 0; i < bars; i++) {
      const bin = audio.analyser && state.soundEnabled ? audio.freqData[i % audio.freqData.length] / 255 : 0;
      const idle = 0.05 + 0.04 * Math.sin(t * 3 + i * 0.35);
      const val = Math.max(idle, bin);
      const bh = val * (h - 14);
      const grad = ctx.createLinearGradient(0, h - bh, 0, h);
      grad.addColorStop(0, '#f472b6');
      grad.addColorStop(1, '#22d3ee');
      ctx.fillStyle = grad;
      ctx.fillRect(i * barW + 2, h - bh - 4, Math.max(2, barW - 4), bh);
    }
  }

  // =========================================================================
  // 9. MAIN 60FPS ANIMATION LOOP
  // =========================================================================
  let lastTime = performance.now();

  function tick(now) {
    const dt = Math.max(1, Math.min(50, now - lastTime));
    lastTime = now;
    const t = now * 0.001;

    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

    if (state.autoScroll && state.tab !== 'dj') {
      const pxPerSec = 135 * state.autoSpeed;
      state.autoScrollPos = Math.min(maxScroll, state.autoScrollPos + pxPerSec * (dt / 1000));
      window.scrollTo(0, state.autoScrollPos);
      if (state.autoScrollPos >= maxScroll - 1) setAutoScroll(false);
    }

    state.scrollY = window.scrollY || 0;
    state.smoothScrollY = lerp(state.smoothScrollY, state.scrollY, 0.18);
    const docProg = state.tab === 'dj' ? 0 : clamp(state.smoothScrollY / maxScroll, 0, 1);
    dom.scrollProgress.style.transform = `scaleX(${docProg.toFixed(4)})`;

    if (state.tab === 'duo') renderDuoTab(t);
    else if (state.tab === 'mc') renderMcTab(t);
    else if (state.tab === 'dj') renderDjTab(t);

    requestAnimationFrame(tick);
  }

  buildDjLaunchpad();
  applyLanguage('th');
  initProtection();
  requestAnimationFrame(tick);
})();
