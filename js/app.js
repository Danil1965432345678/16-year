/* =========================================================
     1. КОНФИГ КОНТЕНТА И ТОЧНЫЕ ПУТИ К ФАЙЛАМ
     ========================================================= */
  const STORAGE_KEYS = {
    completed: 'bday16_completed',
    results: 'bday16_results',
    taps: 'bday16_taps',
    settings: 'bday16_settings',
  };

  const ANIMAL_ROUNDS = [
    {
      title: 'Раунд 1: Кто ты по вайбу?',
      options: [
        { img: 'img/animal-1-goat.jpg', name: 'Козочка', correct: true },
        { img: 'img/animal-1-opt2.jpg', name: 'Кролик', correct: false },
        { img: 'img/animal-1-opt3.jpg', name: 'Сова', correct: false },
        { img: 'img/animal-1-opt4.jpg', name: 'Попугайчик', correct: false },
      ],
    },
    {
      title: 'Раунд 2: Кто ты в душе?',
      options: [
        { img: 'img/animal-2-cat.jpg', name: 'Котёнок', correct: true },
        { img: 'img/animal-2-opt2.jpg', name: 'Медвежонок', correct: false },
        { img: 'img/animal-2-opt3.jpg', name: 'Оленёнок', correct: false },
        { img: 'img/animal-2-opt4.jpg', name: 'Белочка', correct: false },
      ],
    },
    {
      title: 'Раунд 3: А ещё ты...',
      options: [
        { img: 'img/animal-3-fox.jpg', name: 'Лисичка', correct: true },
        { img: 'img/animal-3-opt2.jpg', name: 'Цыплёнок', correct: false },
        { img: 'img/animal-3-opt3.jpg', name: 'Коровка', correct: false },
        { img: 'img/animal-3-opt4.jpg', name: 'Поросёнок', correct: false },
      ],
    },
  ];

  const ANIMAL_SUMMARIES = [
    {
      img: 'img/animal-1-goat.jpg',
      name: 'Козочка',
      tag: 'Характер & свобода',
      desc: 'За упрямый, милый и неповторимый характер, от которого всегда тепло и весело!',
    },
    {
      img: 'img/animal-2-cat.jpg',
      name: 'Котёнок',
      tag: 'Нежность & уют',
      desc: 'За твою очаровательную милоту, искренность и способность сделать любой день уютным.',
    },
    {
      img: 'img/animal-3-fox.jpg',
      name: 'Лисичка',
      tag: 'Яркость & искра',
      desc: 'За хитринку во взгляде, стиль, ум и ту самую особую харизму, которую невозможно забыть.',
    },
  ];

  const ANIME_ROUNDS = [
    {
      title: 'Раунд 1: K-On!',
      options: [
        { img: 'img/anime-1-azusa.jpg', name: 'Адзуса Накано', correct: true },
        { img: 'img/anime-1-char2.jpg', name: 'Юи Хирасава', correct: false },
        { img: 'img/anime-1-char3.jpg', name: 'Цумуги Котобуки', correct: false },
        { img: 'img/anime-1-char4.jpg', name: 'Рицу Тайнака', correct: false },
      ],
    },
    {
      title: 'Раунд 2: Человек-бензопила',
      options: [
        { img: 'img/anime-2-power.jpg', name: 'Пауэр', correct: true },
        { img: 'img/anime-2-char2.jpg', name: 'Резэ', correct: false },
        { img: 'img/anime-2-char3.jpg', name: 'Макима', correct: false },
        { img: 'img/anime-2-char4.jpg', name: 'Кобени', correct: false },
      ],
    },
    {
      title: 'Раунд 3: Чудачества любви не помеха!',
      options: [
        { img: 'img/anime-3-rikka.jpg', name: 'Рикка Таканаси', correct: true },
        { img: 'img/anime-3-char2.jpg', name: 'Тока Таканаси', correct: false },
        { img: 'img/anime-3-char3.jpg', name: 'Сатонэ Ситимия', correct: false },
        { img: 'img/anime-3-char4.jpg', name: 'Санаэ Декомори', correct: false },
      ],
    },
  ];

  const ANIME_SUMMARIES = [
    {
      img: 'img/anime-1-azusa.jpg',
      name: 'Адзуса Накано',
      tag: 'K-On!',
      desc: 'Милая, старательная, обожает музыку и иногда делает серьёзное личико, хотя внутри — сплошное тепло.',
    },
    {
      img: 'img/anime-2-power.jpg',
      name: 'Пауэр',
      tag: 'Человек-бензопила',
      desc: 'Дикая энергия, смелость, яркий юмор и ощущение, что с тобой никогда не бывает скучно.',
    },
    {
      img: 'img/anime-3-rikka.jpg',
      name: 'Рикка Таканаси',
      tag: 'Чудачества любви не помеха!',
      desc: 'Твой собственный волшебный мир, фантазия, романтичность и очаровательная непосредственность.',
    },
  ];

  // От 5-го места к 1-му (для показа в шоу); clip-4-belochka имеет расширение .m4a!
  const MUSIC_TRACKS = [
    {
      rank: 5,
      title: 'Еду за солярой',
      artist: 'Gvozdi',
      clipSrc: 'music/clip-5-solyara.mp3',
      fullSrc: 'music/full-5-solyara.mp3',
    },
    {
      rank: 4,
      title: 'Белочка',
      artist: 'KSB muzic',
      clipSrc: 'music/clip-4-belochka.m4a',
      fullSrc: 'music/full-4-belochka.mp3',
    },
    {
      rank: 3,
      title: '15',
      artist: 'Особый трек',
      clipSrc: 'music/clip-3-15.mp3',
      fullSrc: 'music/full-3-15.mp3',
    },
    {
      rank: 2,
      title: 'ТУСА МЕДУЗА',
      artist: '5opka, MellSher',
      clipSrc: 'music/clip-2-meduza.mp3',
      fullSrc: 'music/full-2-meduza.mp3',
    },
    {
      rank: 1,
      title: 'Девочка в чокере',
      artist: 'KSB muzic',
      clipSrc: 'music/clip-1-choker.mp3',
      fullSrc: 'music/full-1-choker.mp3',
    },
  ];

  const WISHES_16 = [
    'Пусть твои 16 будут похожи на самый яркий клип, где в главной роли только ты ✨',
    'Пусть в наушниках всегда играет именно та песня, от которой мурашки по коже 🎧',
    'Пусть рядом будут люди, с которыми можно смеяться до слёз и молчать без неловкости 💖',
    'Пусть каждая твоя смелая мечта сбывается быстрее, чем ты успеешь её загадать 🌸',
    'Никогда не теряй свою лёгкость, иронию и умение радоваться мелочам 🦊',
    'Пусть в этом году случится хотя бы один концерт, который ты запомнишь на всю жизнь 🎸',
    'Пусть утро начинается с приятных сообщений и вкусного настроения ☕',
    'Пусть любые контрольные, дела и задачи решаются как будто сами собой ✨',
    'Пусть в зеркале ты всегда видишь самую красивую, уверенную и классную версию себя 👑',
    'Пусть каждый твой день пахнет весной, свободой и чем-то очень вкусным 🍓',
    'Пусть даже в пасмурную погоду внутри тебя светится мягкий розовый закат 🌅',
    'Пусть судьба подкидывает только приятные совпадения и счастливые билеты 🎟️',
    'Береги своё огромное доброе сердце — оно твоя главная суперсила 💎',
    'Пусть вдохновение накрывает волной именно тогда, когда хочется творить 🎨',
    'Пусть в 16 лет сбудется то самое желание, о котором ты никому не рассказывала 🤫',
    'Помни: ты невероятная, и этот мир становится светлее просто от того, что ты в нём есть 🌷',
  ];

  const COMPLIMENTS = [
    'Твоя улыбка буквально заряжает всё вокруг на +100 к хорошему настроению ✨',
    'У тебя безупречный музыкальный вкус — Гуэль бы точно пожал руку 🎸',
    'Ты сочетаешь в себе нежность котёнка и искру настоящей лисички 🦊',
    'Рядом с тобой даже самый обычный день превращается в тёплое приключение 💖',
    'У тебя потрясающее чувство юмора и очень красивые глаза 🌸',
    'Ты — тот редкий человек, с которым хочется переслушивать любимые треки по кругу 🎧',
    'В свои 16 ты уже круче, мудрее и ярче многих взрослых ✨',
    'Ты светишься так тепло, что никакие блёстки не сравнятся 💎',
  ];

  const CLICKER_RANKS = [
    { min: 0, title: 'Искорка дня ✨' },
    { min: 16, title: 'Уровень 16: Именинница дня! 👑' },
    { min: 35, title: 'Принцесса зефира 🌸' },
    { min: 50, title: 'Главный фанат КСБ 🎸' },
    { min: 80, title: 'Повелительница блёсток 💎' },
    { min: 100, title: 'Королева нежности 💖' },
    { min: 160, title: 'Легенда 16-летия 🌟' },
  ];

  /* =========================================================
     2. CANVAS-ДВИЖОК БЛЁСТОК, ИСКР И КОНФЕТТИ
     ========================================================= */
  class SparkleCanvas {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.ambient = [];
      this.bursts = [];
      this.magicHigh = false;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.resize();
      window.addEventListener('resize', () => this.resize());
      this.initAmbient();
      this.loop();
    }

    resize() {
      this.w = window.innerWidth;
      this.h = window.innerHeight;
      this.canvas.width = this.w * this.dpr;
      this.canvas.height = this.h * this.dpr;
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }

    setMagicMode(isHigh) {
      this.magicHigh = isHigh;
      this.initAmbient();
    }

    initAmbient() {
      const target = this.magicHigh ? 68 : 30;
      this.ambient = [];
      for (let i = 0; i < target; i++) {
        this.ambient.push(this.createAmbientParticle(true));
      }
    }

    createAmbientParticle(randomY = false) {
      const colors = ['#FFFFFF', '#FFD6E7', '#FF9EBB', '#FF6B9D', '#FFE4F0'];
      return {
        x: Math.random() * this.w,
        y: randomY ? Math.random() * this.h : this.h + 15,
        size: (this.magicHigh ? 2.4 : 1.7) + Math.random() * (this.magicHigh ? 4.2 : 2.6),
        vy: -(0.22 + Math.random() * (this.magicHigh ? 0.75 : 0.42)),
        vx: (Math.random() - 0.5) * 0.35,
        phase: Math.random() * Math.PI * 2,
        isHeart: Math.random() < (this.magicHigh ? 0.28 : 0.14),
        color: colors[Math.floor(Math.random() * colors.length)],
      };
    }

    burst(x, y, count = 14) {
      const colors = ['#FFFFFF', '#FF9EBB', '#FF6B9D', '#FFD6E7', '#FF4785'];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
        const speed = 1.6 + Math.random() * 4.2;
        this.bursts.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.1,
          gravity: 0.09,
          life: 1,
          decay: 0.02 + Math.random() * 0.018,
          size: 2.8 + Math.random() * 4.5,
          isHeart: Math.random() < 0.35,
          color: colors[Math.floor(Math.random() * colors.length)],
          rot: Math.random() * Math.PI,
          vRot: (Math.random() - 0.5) * 0.15,
        });
      }
    }

    confetti(originY = this.h * 0.36) {
      const colors = ['#FF6B9D', '#FFD6E7', '#FFFFFF', '#FF9EBB', '#FF4785', '#F9C6D7'];
      for (let i = 0; i < 65; i++) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.2;
        const speed = 3.2 + Math.random() * 6.8;
        this.bursts.push({
          x: this.w * (0.25 + Math.random() * 0.5),
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          gravity: 0.14,
          life: 1,
          decay: 0.009 + Math.random() * 0.008,
          size: 4 + Math.random() * 5,
          isRect: Math.random() < 0.65,
          isHeart: Math.random() >= 0.65,
          color: colors[Math.floor(Math.random() * colors.length)],
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.2,
        });
      }
    }

    drawHeart(ctx, x, y, size, color, alpha, rot = 0) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.fillStyle = color;
      const s = size * 0.65;
      ctx.beginPath();
      ctx.moveTo(0, s * 0.4);
      ctx.bezierCurveTo(-s, -s * 0.5, -s * 1.6, s * 0.7, 0, s * 1.6);
      ctx.bezierCurveTo(s * 1.6, s * 0.7, s, -s * 0.5, 0, s * 0.4);
      ctx.fill();
      ctx.restore();
    }

    drawSparkle(ctx, x, y, size, color, alpha) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.translate(x, y);
      ctx.beginPath();
      ctx.moveTo(0, -size);
      ctx.quadraticCurveTo(size * 0.18, -size * 0.18, size, 0);
      ctx.quadraticCurveTo(size * 0.18, size * 0.18, 0, size);
      ctx.quadraticCurveTo(-size * 0.18, size * 0.18, -size, 0);
      ctx.quadraticCurveTo(-size * 0.18, -size * 0.18, 0, -size);
      ctx.fill();
      ctx.restore();
    }

    loop() {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.w, this.h);

      // Парящие фоновые блёстки
      for (let i = 0; i < this.ambient.length; i++) {
        const p = this.ambient[i];
        p.x += p.vx + Math.sin(p.phase) * 0.18;
        p.y += p.vy;
        p.phase += 0.04;
        const alpha = 0.25 + ((Math.sin(p.phase) + 1) * 0.5) * 0.55;

        if (p.y < -20 || p.x < -20 || p.x > this.w + 20) {
          this.ambient[i] = this.createAmbientParticle(false);
        }

        if (p.isHeart) {
          this.drawHeart(ctx, p.x, p.y, p.size, p.color, alpha);
        } else {
          this.drawSparkle(ctx, p.x, p.y, p.size, p.color, alpha);
        }
      }

      // Взрывные частицы при тапах и конфетти
      for (let i = this.bursts.length - 1; i >= 0; i--) {
        const b = this.bursts[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vy += b.gravity;
        b.vx *= 0.985;
        b.rot += b.vRot;
        b.life -= b.decay;

        if (b.life <= 0) {
          this.bursts.splice(i, 1);
          continue;
        }

        if (b.isRect) {
          ctx.save();
          ctx.globalAlpha = b.life;
          ctx.translate(b.x, b.y);
          ctx.rotate(b.rot);
          ctx.fillStyle = b.color;
          ctx.fillRect(-b.size / 2, -b.size * 0.35, b.size, b.size * 0.7);
          ctx.restore();
        } else if (b.isHeart) {
          this.drawHeart(ctx, b.x, b.y, b.size, b.color, b.life, b.rot);
        } else {
          this.drawSparkle(ctx, b.x, b.y, b.size, b.color, b.life);
        }
      }

      requestAnimationFrame(() => this.loop());
    }
  }

  /* =========================================================
     3. WEB AUDIO UI-ЗВУКИ И ЧИСТЫЙ МУЗЫКАЛЬНЫЙ ДВИЖОК
     ========================================================= */
  class SoundFX {
    constructor() {
      this.ctx = null;
      this.enabled = true;
    }

    unlock() {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    setEnabled(val) {
      this.enabled = Boolean(val);
    }

    tone(freq, duration = 0.11, type = 'sine', vol = 0.08, delay = 0) {
      if (!this.enabled) return;
      const ctx = this.unlock();
      if (!ctx) return;

      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(vol, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    pop() {
      this.tone(660, 0.09, 'sine', 0.06);
      this.tone(880, 0.08, 'triangle', 0.04, 0.025);
    }

    success() {
      this.tone(587.33, 0.14, 'triangle', 0.08, 0);
      this.tone(783.99, 0.16, 'triangle', 0.08, 0.07);
      this.tone(1046.5, 0.24, 'sine', 0.09, 0.14);
    }

    oops() {
      this.tone(330, 0.14, 'sine', 0.06, 0);
      this.tone(277, 0.18, 'sine', 0.05, 0.09);
    }
  }

  class MusicEngine {
    constructor(soundFX) {
      this.soundFX = soundFX;
      this.pool = new Map();
      this.useWebAudio = window.location.protocol.startsWith('http');
      this.sessionId = 0;
      this.activeSrc = null;
      this.fadeRaf = null;
      this.clipTimer = null;
      this.fadeOutTimer = null;
      this.onTrackProgress = null;
      this.onTrackEnded = null;
    }

    preloadAll() {
      MUSIC_TRACKS.forEach((t) => {
        this.getEntry(t.clipSrc);
        this.getEntry(t.fullSrc);
      });
    }

    getEntry(src) {
      if (this.pool.has(src)) return this.pool.get(src);

      const audio = new Audio();
      audio.src = src;
      audio.preload = 'auto';
      audio.playsInline = true;

      const entry = {
        src,
        audio,
        gainNode: null,
        connected: false,
        currentGain: 0,
      };

      audio.addEventListener('timeupdate', () => {
        if (this.activeSrc === src && this.onTrackProgress) {
          this.onTrackProgress(audio.currentTime || 0, audio.duration || 0);
        }
      });

      audio.addEventListener('ended', () => {
        if (this.activeSrc === src && this.onTrackEnded) {
          this.onTrackEnded(src);
        }
      });

      this.pool.set(src, entry);
      return entry;
    }

    attachGain(entry) {
      if (!this.useWebAudio || entry.connected) return;
      const ctx = this.soundFX.unlock();
      if (!ctx) return;
      try {
        const source = ctx.createMediaElementSource(entry.audio);
        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(0, ctx.currentTime);
        source.connect(gainNode);
        gainNode.connect(ctx.destination);
        entry.gainNode = gainNode;
        entry.connected = true;
      } catch (_) {
        // Fallback на audio.volume
      }
    }

    setEntryGain(entry, value) {
      const clamped = Math.max(0, Math.min(1, value));
      entry.currentGain = clamped;
      if (entry.gainNode && this.soundFX.ctx) {
        entry.gainNode.gain.setValueAtTime(clamped, this.soundFX.ctx.currentTime);
      } else {
        entry.audio.volume = clamped;
      }
    }

    animateGain(entry, fromVal, toVal, durationMs, session, onDone) {
      if (this.fadeRaf) {
        cancelAnimationFrame(this.fadeRaf);
        this.fadeRaf = null;
      }
      const start = performance.now();
      const step = (now) => {
        if (session !== this.sessionId) return;
        const t = Math.min(1, (now - start) / durationMs);
        const eased = 1 - Math.pow(1 - t, 3);
        const val = fromVal + (toVal - fromVal) * eased;
        this.setEntryGain(entry, val);
        if (t < 1) {
          this.fadeRaf = requestAnimationFrame(step);
        } else {
          this.fadeRaf = null;
          if (onDone) onDone();
        }
      };
      this.fadeRaf = requestAnimationFrame(step);
    }

    stopAllImmediate() {
      this.sessionId += 1;
      if (this.fadeRaf) {
        cancelAnimationFrame(this.fadeRaf);
        this.fadeRaf = null;
      }
      clearTimeout(this.clipTimer);
      clearTimeout(this.fadeOutTimer);

      this.pool.forEach((entry) => {
        try {
          this.setEntryGain(entry, 0);
          entry.audio.pause();
          entry.audio.currentTime = 0;
        } catch (_) {}
      });
      this.activeSrc = null;
    }

    pauseActiveSoft(onDone) {
      if (!this.activeSrc) {
        if (onDone) onDone();
        return;
      }
      const entry = this.pool.get(this.activeSrc);
      const mySession = ++this.sessionId;
      clearTimeout(this.clipTimer);
      clearTimeout(this.fadeOutTimer);

      if (!entry || entry.audio.paused) {
        this.activeSrc = null;
        if (onDone) onDone();
        return;
      }

      const startGain = entry.currentGain || 1;
      this.animateGain(entry, startGain, 0, 220, mySession, () => {
        entry.audio.pause();
        this.activeSrc = null;
        if (onDone) onDone();
      });
    }

    playClip5s(src, onAutoEnd) {
      this.stopAllImmediate();
      const mySession = this.sessionId;
      const entry = this.getEntry(src);
      this.attachGain(entry);
      this.activeSrc = src;

      entry.audio.currentTime = 0;
      this.setEntryGain(entry, 0);

      const playPromise = entry.audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }

      this.animateGain(entry, 0, 0.92, 350, mySession);

      // Плавное затухание за 350мс до конца 5-секундного отрывка
      this.fadeOutTimer = setTimeout(() => {
        if (mySession !== this.sessionId) return;
        this.animateGain(entry, entry.currentGain || 0.92, 0, 350, mySession);
      }, 9650);

      this.clipTimer = setTimeout(() => {
        if (mySession !== this.sessionId) return;
        this.stopAllImmediate();
        if (onAutoEnd) onAutoEnd();
      }, 10000);
    }

    playFull(src, resumeIfSame = false) {
      if (resumeIfSame && this.activeSrc === src) {
        const entry = this.pool.get(src);
        if (entry && entry.audio.paused) {
          const mySession = ++this.sessionId;
          this.setEntryGain(entry, 0);
          entry.audio.play().catch(() => {});
          this.animateGain(entry, 0, 0.92, 320, mySession);
          return true;
        }
      }

      this.stopAllImmediate();
      const mySession = this.sessionId;
      const entry = this.getEntry(src);
      this.attachGain(entry);
      this.activeSrc = src;

      if (!resumeIfSame) {
        entry.audio.currentTime = 0;
      }
      this.setEntryGain(entry, 0);
      entry.audio.play().catch(() => {});
      this.animateGain(entry, 0, 0.92, 350, mySession);
      return true;
    }

    seekActive(percent) {
      if (!this.activeSrc) return;
      const entry = this.pool.get(this.activeSrc);
      if (entry && entry.audio.duration) {
        entry.audio.currentTime = (percent / 100) * entry.audio.duration;
      }
    }

    isPlaying(src) {
      const entry = this.pool.get(src);
      return Boolean(entry && this.activeSrc === src && !entry.audio.paused);
    }
  }

  /* =========================================================
     4. ВСПОМОГАТЕЛЬНЫЕ UI-ЭФФЕКТЫ (ПЕЧАТЬ И 3D-НАКЛОН)
     ========================================================= */
  function typeText(el, text, speed = 42, isCancelled = () => false, onDone) {
    el.innerHTML = '';
    const textNode = document.createTextNode('');
    const cursor = document.createElement('span');
    cursor.className = 'typing-cursor';
    el.appendChild(textNode);
    el.appendChild(cursor);

    let idx = 0;
    const tick = () => {
      if (isCancelled()) return;
      idx += 1;
      textNode.textContent = text.slice(0, idx);
      if (idx < text.length) {
        setTimeout(tick, speed);
      } else {
        setTimeout(() => {
          if (!isCancelled()) cursor.remove();
          if (onDone) onDone();
        }, 500);
      }
    };
    tick();
  }

  function attachTilt(el) {
    const reset = () => {
      el.style.transform = '';
    };
    el.addEventListener('pointermove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.transform = `perspective(700px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) scale(1.015)`;
    });
    el.addEventListener('pointerleave', reset);
    el.addEventListener('pointercancel', reset);
    el.addEventListener('pointerup', reset);
  }

  function shuffleCopy(arr) {
    return arr.slice();
  }

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec <= 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  }

  /* =========================================================
     5. СЦЕНАРИЙ ИНТЕРАКТИВНОГО ШОУ
     ========================================================= */
  class ShowManager {
    constructor({ fx, soundFX, music, onFinish }) {
      this.fx = fx;
      this.soundFX = soundFX;
      this.music = music;
      this.onFinish = onFinish;

      this.layer = document.getElementById('show-layer');
      this.hud = document.getElementById('show-hud');
      this.barsWrap = document.getElementById('story-progress-bars');
      this.stepLabel = document.getElementById('show-step-label');
      this.skipBtn = document.getElementById('show-skip-btn');
      this.stage = document.getElementById('show-stage');

      this.steps = this.buildSteps();
      this.currentIndex = 0;
      this.stepToken = 0;
      this.stepTimer = null;
      this.progressRaf = null;
      this.canTapStageToSkip = false;
      this.quizResults = { animals: [], anime: [] };

      this.skipBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.soundFX.pop();
        this.next();
      });

      this.stage.addEventListener('click', (e) => {
        if (!this.canTapStageToSkip) return;
        if (e.target.closest('button, .quiz-card, .top5-row')) return;
        this.soundFX.pop();
        this.next();
      });
    }

    buildSteps() {
      const steps = [
        { type: 'invite', label: 'Приглашение' },
        { type: 'guel', label: 'С Днём Рождения!', duration: 6800 },
        { type: 'intro', label: 'Животные', duration: 3600, emoji: '🐾', heading: 'Сейчас ты узнаешь, с каким животным я тебя ассоциирую...', desc: 'Но сначала попробуй угадать сама! 🌸' },
        { type: 'quiz', group: 'animals', roundIdx: 0, label: 'Животные · 1/3' },
        { type: 'quiz', group: 'animals', roundIdx: 1, label: 'Животные · 2/3' },
        { type: 'quiz', group: 'animals', roundIdx: 2, label: 'Животные · 3/3' },
        { type: 'trio', group: 'animals', label: 'Твоё трио', duration: 5000 },
        { type: 'intro', label: 'Топ-5 песен', duration: 3300, emoji: '🎧', heading: 'Топ-5 песен, с которыми я тебя ассоциирую', desc: 'Прибавь звук — сейчас прозвучат 5 главных треков!' },
      ];

      MUSIC_TRACKS.forEach((track) => {
        steps.push({ type: 'clip', track, label: `Топ-5 · Место #${track.rank}`, duration: 10000 });
      });

      steps.push(
        { type: 'top5summary', label: 'Весь Топ-5' },
        { type: 'intro', label: 'Аниме', duration: 3600, emoji: '✨', heading: 'Теперь уровень для профи', desc: 'Угадай персонажей из аниме, с которыми я тебя ассоциирую ✨' },
        { type: 'quiz', group: 'anime', roundIdx: 0, label: 'Аниме · 1/3' },
        { type: 'quiz', group: 'anime', roundIdx: 1, label: 'Аниме · 2/3' },
        { type: 'quiz', group: 'anime', roundIdx: 2, label: 'Аниме · 3/3' },
        { type: 'trio', group: 'anime', label: 'Аниме-трио', duration: 5200 },
        { type: 'finalLetter', label: 'Поздравление' }
      );

      return steps;
    }

    start() {
      this.clearTimers();
      this.music.stopAllImmediate();
      this.quizResults = { animals: [], anime: [] };
      this.currentIndex = 0;

      this.layer.classList.remove('is-hidden', 'is-fading-out');
      this.buildProgressBars();
      this.renderStep(0);
    }

    clearTimers() {
      clearTimeout(this.stepTimer);
      this.stepTimer = null;
      if (this.progressRaf) {
        cancelAnimationFrame(this.progressRaf);
        this.progressRaf = null;
      }
    }

    buildProgressBars() {
      // Сегменты для шагов 1 .. N-1 (скрываем на стартовом конверте)
      this.barsWrap.innerHTML = '';
      for (let i = 1; i < this.steps.length; i++) {
        const seg = document.createElement('div');
        seg.className = 'story-seg';
        seg.dataset.step = String(i);
        seg.innerHTML = '<div class="story-seg-fill"></div>';
        this.barsWrap.appendChild(seg);
      }
    }

    updateProgressBars(activeIndex) {
      const segs = this.barsWrap.querySelectorAll('.story-seg');
      segs.forEach((seg) => {
        const idx = Number(seg.dataset.step);
        const fill = seg.querySelector('.story-seg-fill');
        seg.classList.remove('is-done', 'is-waiting');
        if (idx < activeIndex) {
          seg.classList.add('is-done');
          fill.style.width = '100%';
        } else if (idx > activeIndex) {
          fill.style.width = '0%';
        } else {
          fill.style.width = '0%';
        }
      });
    }

    animateCurrentSegment(index, durationMs, token) {
      const seg = this.barsWrap.querySelector(`.story-seg[data-step="${index}"]`);
      if (!seg) return;
      const fill = seg.querySelector('.story-seg-fill');
      const start = performance.now();

      const frame = (now) => {
        if (token !== this.stepToken) return;
        const pct = Math.min(100, ((now - start) / durationMs) * 100);
        fill.style.width = `${pct}%`;
        if (pct < 100) {
          this.progressRaf = requestAnimationFrame(frame);
        }
      };
      this.progressRaf = requestAnimationFrame(frame);
    }

    next() {
      if (this.currentIndex >= this.steps.length - 1) {
        this.completeShow();
        return;
      }
      this.renderStep(this.currentIndex + 1);
    }

    completeShow() {
      this.clearTimers();
      this.stepToken += 1;
      this.music.pauseActiveSoft();

      localStorage.setItem(STORAGE_KEYS.completed, 'true');
      localStorage.setItem(STORAGE_KEYS.results, JSON.stringify(this.quizResults));

      this.layer.classList.add('is-fading-out');
      setTimeout(() => {
        this.layer.classList.add('is-hidden');
        this.onFinish();
      }, 620);
    }

    renderStep(index) {
      this.clearTimers();
      this.music.stopAllImmediate();
      this.currentIndex = index;
      const token = ++this.stepToken;
      const step = this.steps[index];

      if (index === 0) {
        this.hud.classList.add('is-hidden');
      } else {
        this.hud.classList.remove('is-hidden');
        this.stepLabel.textContent = step.label;
        this.updateProgressBars(index);
      }

      this.skipBtn.classList.toggle('is-hidden', step.type === 'invite' || step.type === 'quiz');
      this.canTapStageToSkip = !['invite', 'quiz', 'top5summary', 'finalLetter'].includes(step.type);

      if (step.type === 'invite') {
        this.renderInvite(token);
      } else if (step.type === 'guel') {
        this.renderGuel(step, token);
      } else if (step.type === 'intro') {
        this.renderIntro(step, token);
      } else if (step.type === 'quiz') {
        this.renderQuiz(step, token);
      } else if (step.type === 'trio') {
        this.renderTrio(step, token);
      } else if (step.type === 'clip') {
        this.renderClip(step, token);
      } else if (step.type === 'top5summary') {
        this.renderTop5Summary(token);
      } else if (step.type === 'finalLetter') {
        this.renderFinalLetter(token);
      }
    }

    scheduleAutoAdvance(duration, token) {
      this.animateCurrentSegment(this.currentIndex, duration, token);
      this.stepTimer = setTimeout(() => {
        if (token !== this.stepToken) return;
        this.next();
      }, duration);
    }

    /* Сцена 1: Приглашение */
    renderInvite() {
      this.stage.innerHTML = `
        <div class="scene-card glass-card">
          <div class="envelope-wrap">
            <div class="envelope-body">
              <div class="envelope-flap"></div>
              <div class="envelope-seal">💖</div>
            </div>
          </div>
          <h1 class="invite-title">Тебе пришло особое послание на 16-летие ✨</h1>
          <p class="invite-sub">Включи звук на телефоне — тебя ждёт маленькое музыкальное путешествие и сюрпризы 🌸</p>
          <button id="open-invite-btn" class="primary-glow-btn" type="button">
            Открыть послание ✨
          </button>
        </div>
      `;

      const openBtn = document.getElementById('open-invite-btn');
      openBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.soundFX.unlock();
        this.soundFX.success();
        this.music.preloadAll();
        const rect = openBtn.getBoundingClientRect();
        this.fx.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 24);
        this.next();
      });
    }

    /* Сцена 2: Поздравление + Камео Гуэля */
    renderGuel(step, token) {
      this.stage.innerHTML = `
        <div class="scene-card glass-card">
          <h2 id="bday-typing" class="bday-hero-text"></h2>
          <div id="guel-card" class="guel-cameo-card">
            <img src="img/guel.jpg" alt="Гуэль из КСБ" class="guel-photo" />
            <div class="guel-caption">Специальный гость от КСБ для главного фаната 🎸</div>
          </div>
          <div class="tap-hint">Нажми на экран, чтобы пропустить ›</div>
        </div>
      `;

      const typingEl = document.getElementById('bday-typing');
      const guelCard = document.getElementById('guel-card');

      typeText(
        typingEl,
        'С Днём Рождения! Тебе уже 16 ✨',
        45,
        () => token !== this.stepToken,
        () => {
          if (token !== this.stepToken) return;
          this.fx.confetti();
          this.soundFX.success();
          guelCard.classList.add('is-visible');
        }
      );

      setTimeout(() => {
        if (token !== this.stepToken) return;
        guelCard.classList.add('is-leaving');
      }, step.duration - 750);

      this.scheduleAutoAdvance(step.duration, token);
    }

    /* Вводные слайды */
    renderIntro(step, token) {
      this.stage.innerHTML = `
        <div class="scene-card glass-card">
          <div class="intro-emoji">${step.emoji}</div>
          <h2 class="intro-heading">${step.heading}</h2>
          <p class="intro-desc">${step.desc}</p>
          <div class="tap-hint">Тапни по экрану, если хочешь быстрее ›</div>
        </div>
      `;
      this.scheduleAutoAdvance(step.duration, token);
    }

    /* Мини-игры (Животные и Аниме) */
    renderQuiz(step, token) {
      const seg = this.barsWrap.querySelector(`.story-seg[data-step="${this.currentIndex}"]`);
      if (seg) seg.classList.add('is-waiting');

      const dataset = step.group === 'animals' ? ANIMAL_ROUNDS : ANIME_ROUNDS;
      const round = dataset[step.roundIdx];
      const options = shuffleCopy(round.options);

      this.stage.innerHTML = `
        <div class="scene-card glass-card quiz-scene">
          <div class="quiz-header">
            <span class="quiz-counter">${step.roundIdx + 1} из 3</span>
            <h2 class="quiz-question">${round.title}</h2>
          </div>
          <div class="quiz-grid">
            ${options
              .map(
                (opt, i) => `
              <button class="quiz-card" data-idx="${i}" data-correct="${opt.correct}" type="button">
                <img src="${opt.img}" alt="${opt.name}" class="quiz-card-img" loading="eager" />
                <span class="quiz-card-name">${opt.name}</span>
              </button>`
              )
              .join('')}
          </div>
          <div id="quiz-feedback" class="quiz-feedback"></div>
        </div>
      `;

      const cards = Array.from(this.stage.querySelectorAll('.quiz-card'));
      const feedback = document.getElementById('quiz-feedback');
      let answered = false;

      cards.forEach((card) => {
        attachTilt(card);
        card.addEventListener('click', (e) => {
          e.stopPropagation();
          if (answered || token !== this.stepToken) return;
          answered = true;

          const isCorrect = card.dataset.correct === 'true';
          this.quizResults[step.group].push({
            round: step.roundIdx + 1,
            guessed: isCorrect,
          });

          const rect = card.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;

          if (isCorrect) {
            card.classList.add('is-correct');
            cards.forEach((c) => {
              if (c !== card) c.classList.add('is-dimmed');
            });
            feedback.textContent = 'Верно, ты молодец! Идём дальше 💖';
            feedback.className = 'quiz-feedback is-shown is-good';
            this.fx.burst(cx, cy, 24);
            this.soundFX.success();
          } else {
            card.classList.add('is-wrong');
            const rightCard = cards.find((c) => c.dataset.correct === 'true');
            if (rightCard) rightCard.classList.add('is-correct');
            cards.forEach((c) => {
              if (c !== card && c !== rightCard) c.classList.add('is-dimmed');
            });
            feedback.textContent = 'Почти! Но на самом деле вот кто 👇';
            feedback.className = 'quiz-feedback is-shown is-oops';
            this.fx.burst(cx, cy, 10);
            this.soundFX.oops();
          }

          if (seg) {
            seg.classList.remove('is-waiting');
            seg.classList.add('is-done');
            seg.querySelector('.story-seg-fill').style.width = '100%';
          }

          this.canTapStageToSkip = true;
          this.skipBtn.classList.remove('is-hidden');

          this.stepTimer = setTimeout(() => {
            if (token !== this.stepToken) return;
            this.next();
          }, 1850);
        });
      });
    }

    /* Итоговые коллажи (3 животных / 3 аниме-героини) */
    renderTrio(step, token) {
      const items = step.group === 'animals' ? ANIMAL_SUMMARIES : ANIME_SUMMARIES;
      const heading =
        step.group === 'animals'
          ? 'Вот твоё идеальное трио животных 🐾'
          : 'Твои аниме-двойники ✨';
      const sub =
        step.group === 'animals'
          ? 'Козочка, Котёнок и Лисичка — всё это о тебе 💖'
          : 'Адзуса, Пауэр и Рикка — идеальный баланс нежности и энергии!';

      this.stage.innerHTML = `
        <div class="scene-card glass-card">
          <h2 class="intro-heading">${heading}</h2>
          <div class="trio-grid">
            ${items
              .map(
                (it) => `
              <div class="trio-item">
                <img src="${it.img}" alt="${it.name}" />
                <span>${it.name}</span>
              </div>`
              )
              .join('')}
          </div>
          <p class="intro-desc">${sub}</p>
        </div>
      `;

      if (step.group === 'anime') {
        this.fx.confetti();
        this.soundFX.success();
      }
      this.scheduleAutoAdvance(step.duration, token);
    }

    /* Сцена 4: 5-секундный отрывок трека */
    renderClip(step, token) {
      const { track, duration } = step;
      this.stage.innerHTML = `
        <div class="scene-card glass-card">
          <div class="music-rank-badge">#${track.rank}</div>
          <h2 class="music-track-title">${track.title}</h2>
          <p class="music-track-artist">${track.artist}</p>

          <div class="eq-bars" aria-hidden="true">
            <span></span><span></span><span></span><span></span><span></span>
          </div>

          <div class="clip-timer-wrap">
            <div class="clip-timer-track">
              <div id="clip-fill" class="clip-timer-fill"></div>
            </div>
            <div class="clip-timer-meta">
              <span>Отрывок 10 сек</span>
              <span id="clip-sec-left">10.0 с</span>
            </div>
          </div>

          <div class="tap-hint">Тапни по экрану для скипа ›</div>
        </div>
      `;

      const fill = document.getElementById('clip-fill');
      const secLeft = document.getElementById('clip-sec-left');
      const start = performance.now();

      this.animateCurrentSegment(this.currentIndex, duration, token);

      const updateClipBar = (now) => {
        if (token !== this.stepToken) return;
        const elapsed = now - start;
        const pct = Math.min(100, (elapsed / duration) * 100);
        fill.style.width = `${pct}%`;
        const rem = Math.max(0, (duration - elapsed) / 1000).toFixed(1);
        secLeft.textContent = `${rem} с`;
        if (elapsed < duration) {
          requestAnimationFrame(updateClipBar);
        }
      };
      requestAnimationFrame(updateClipBar);

      this.music.playClip5s(track.clipSrc, () => {
        if (token !== this.stepToken) return;
        this.next();
      });
    }

    /* Итоговый интерактивный Топ-5 в шоу */
    renderTop5Summary(token) {
      const seg = this.barsWrap.querySelector(`.story-seg[data-step="${this.currentIndex}"]`);
      if (seg) seg.classList.add('is-waiting');

      const ordered = [...MUSIC_TRACKS].sort((a, b) => a.rank - b.rank);

      this.stage.innerHTML = `
        <div class="scene-card glass-card" style="padding:18px 14px;">
          <h2 class="quiz-question" style="margin-bottom:4px;">Весь Топ-5 в сборе 🎧</h2>
          <p class="section-sub" style="margin-bottom:4px;">Можешь сразу включить любую полную версию</p>

          <div class="top5-summary-list">
            ${ordered
              .map(
                (t) => `
              <div class="top5-row" data-src="${t.fullSrc}">
                <div class="top5-rank-num">#${t.rank}</div>
                <div class="top5-info">
                  <strong>${t.title}</strong>
                  <span>${t.artist}</span>
                </div>
                <button class="mini-play-btn" type="button" aria-label="Слушать ${t.title}">▶</button>
              </div>`
              )
              .join('')}
          </div>

          <button id="top5-continue-btn" class="primary-glow-btn" type="button">
            Идём дальше ✨
          </button>
        </div>
      `;

      const rows = Array.from(this.stage.querySelectorAll('.top5-row'));
      const updateRowStates = () => {
        rows.forEach((row) => {
          const playing = this.music.isPlaying(row.dataset.src);
          row.classList.toggle('is-playing', playing);
          row.querySelector('.mini-play-btn').textContent = playing ? '⏸' : '▶';
        });
      };

      rows.forEach((row) => {
        row.addEventListener('click', (e) => {
          e.stopPropagation();
          if (token !== this.stepToken) return;
          const src = row.dataset.src;
          if (this.music.isPlaying(src)) {
            this.music.pauseActiveSoft(updateRowStates);
          } else {
            this.music.playFull(src, false);
            updateRowStates();
          }
        });
      });

      this.music.onTrackEnded = () => {
        if (token === this.stepToken) updateRowStates();
      };

      document.getElementById('top5-continue-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        this.soundFX.pop();
        this.next();
      });
    }

    /* Сцена 6: Финальное тёплое поздравление */
    renderFinalLetter(token) {
      const seg = this.barsWrap.querySelector(`.story-seg[data-step="${this.currentIndex}"]`);
      if (seg) seg.classList.add('is-done');
      this.fx.confetti();
      this.soundFX.success();

      this.stage.innerHTML = `
        <div class="scene-card glass-card">
          <div class="intro-emoji" style="font-size:40px; margin-bottom:6px;">🌷</div>
          <h2 class="intro-heading" style="margin-bottom:4px;">С 16-летием тебя! 💖</h2>
          <div id="final-letter-text" class="final-letter"></div>
          <button id="enter-hub-btn" class="primary-glow-btn" type="button">
            Открыть мой праздничный мир ✨
          </button>
        </div>
      `;

      const letterEl = document.getElementById('final-letter-text');
      const letter =
        'Ты невероятно светлый, тёплый и по-настоящему особенный человек. Пусть в твои 16 рядом всегда будут крутая музыка, искренние люди, море поводов для улыбки и смелые мечты, которые обязательно сбудутся! ✨';

      typeText(letterEl, letter, 24, () => token !== this.stepToken);

      document.getElementById('enter-hub-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        this.soundFX.success();
        const rect = e.currentTarget.getBoundingClientRect();
        this.fx.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 26);
        this.completeShow();
      });
    }
  }

  /* =========================================================
     6. ФИНАЛЬНЫЙ ИНТЕРАКТИВНЫЙ ХАБ
     ========================================================= */
  class HubManager {
    constructor({ fx, soundFX, music, onReplayShow }) {
      this.fx = fx;
      this.soundFX = soundFX;
      this.music = music;
      this.onReplayShow = onReplayShow;

      this.layer = document.getElementById('hub-layer');
      this.ksbBanner = document.getElementById('ksb-banner');

      this.initToggles();
      this.initDock();
      this.initClicker();
      this.initWishDeck();
      this.initCompliments();
      this.initHubPlayer();
      this.initGalleries();
      this.initMiniModal();

      document.getElementById('replay-show-btn').addEventListener('click', () => {
        this.soundFX.pop();
        this.music.stopAllImmediate();
        this.layer.classList.add('is-hidden');
        this.onReplayShow();
      });
    }

    open() {
      this.layer.classList.remove('is-hidden');
      this.syncHubPlayerUI();
    }

    /* Тумблеры */
    initToggles() {
      const saved = (() => {
        try {
          return JSON.parse(localStorage.getItem(STORAGE_KEYS.settings) || '{}');
        } catch (_) {
          return {};
        }
      })();

      const magicToggle = document.getElementById('toggle-magic');
      const vibeToggle = document.getElementById('toggle-vibe');
      const sfxToggle = document.getElementById('toggle-sfx');

      const magicLabel = document.getElementById('magic-state-text');
      const vibeLabel = document.getElementById('vibe-state-text');
      const sfxLabel = document.getElementById('sfx-state-text');

      const applyState = () => {
        const isMagic = magicToggle.checked;
        const isConcert = vibeToggle.checked;
        const isSfx = sfxToggle.checked;

        document.body.dataset.magic = isMagic ? 'high' : 'normal';
        document.body.dataset.vibe = isConcert ? 'concert' : 'zephyr';
        this.fx.setMagicMode(isMagic);
        this.soundFX.setEnabled(isSfx);

        magicLabel.textContent = isMagic ? 'Максимум' : 'Обычно';
        vibeLabel.textContent = isConcert ? 'КСБ-концерт' : 'Зефир';
        sfxLabel.textContent = isSfx ? 'Вкл' : 'Выкл';
        this.ksbBanner.classList.toggle('is-hidden', !isConcert);

        localStorage.setItem(
          STORAGE_KEYS.settings,
          JSON.stringify({ magic: isMagic, concert: isConcert, sfx: isSfx })
        );
      };

      magicToggle.checked = Boolean(saved.magic);
      vibeToggle.checked = Boolean(saved.concert);
      sfxToggle.checked = saved.sfx !== undefined ? Boolean(saved.sfx) : true;
      applyState();

      [magicToggle, vibeToggle, sfxToggle].forEach((input) => {
        input.addEventListener('change', () => {
          applyState();
          this.soundFX.pop();
          if (input === vibeToggle && vibeToggle.checked) {
            this.fx.confetti(window.innerHeight * 0.25);
          }
        });
      });
    }

    /* Нижний док навигации */
    initDock() {
      const dockItems = Array.from(document.querySelectorAll('.dock-item'));
      const panels = Array.from(document.querySelectorAll('.tab-panel'));

      dockItems.forEach((btn) => {
        btn.addEventListener('click', () => {
          const targetId = btn.dataset.tab;
          this.soundFX.pop();

          dockItems.forEach((b) => b.classList.toggle('is-active', b === btn));
          panels.forEach((p) => p.classList.toggle('is-active', p.id === targetId));
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      });
    }

    /* Кликер милоты */
    initClicker() {
      let taps = Number(localStorage.getItem(STORAGE_KEYS.taps) || 0);
      const countEl = document.getElementById('tap-count');
      const rankTitleEl = document.getElementById('rank-title');
      const rankFillEl = document.getElementById('rank-progress-fill');
      const rankHintEl = document.getElementById('rank-next-hint');
      const clickBtn = document.getElementById('love-clicker-btn');

      const updateUI = (prevRankTitle = null) => {
        countEl.textContent = String(taps);

        let curRank = CLICKER_RANKS[0];
        let nextRank = null;
        for (let i = 0; i < CLICKER_RANKS.length; i++) {
          if (taps >= CLICKER_RANKS[i].min) {
            curRank = CLICKER_RANKS[i];
            nextRank = CLICKER_RANKS[i + 1] || null;
          }
        }

        rankTitleEl.textContent = curRank.title;
        if (nextRank) {
          const span = nextRank.min - curRank.min;
          const progress = ((taps - curRank.min) / span) * 100;
          rankFillEl.style.width = `${Math.min(100, Math.max(4, progress))}%`;
          rankHintEl.textContent = `До следующего звания: ${nextRank.min - taps} тапов`;
        } else {
          rankFillEl.style.width = '100%';
          rankHintEl.textContent = 'Максимальный уровень милоты достигнут! 🌟';
        }

        if (prevRankTitle && prevRankTitle !== curRank.title) {
          this.fx.confetti();
          this.soundFX.success();
        }
      };

      updateUI();

      clickBtn.addEventListener('click', (e) => {
        const beforeTitle = rankTitleEl.textContent;
        taps += 1;
        localStorage.setItem(STORAGE_KEYS.taps, String(taps));
        this.soundFX.pop();

        const rect = clickBtn.getBoundingClientRect();
        this.fx.burst(
          e.clientX || rect.left + rect.width / 2,
          e.clientY || rect.top + rect.height / 2,
          12
        );
        updateUI(beforeTitle);
      });
    }

    /* Стопка свайп-карточек (16 пожеланий) */
    initWishDeck() {
      const deck = document.getElementById('wish-deck');
      const counter = document.getElementById('wish-counter');
      const prevBtn = document.getElementById('wish-prev-btn');
      const nextBtn = document.getElementById('wish-next-btn');

      let current = 0;

      const renderDeck = () => {
        counter.textContent = `${current + 1} / ${WISHES_16.length}`;
        deck.innerHTML = '';

        // Показываем текущую и 2 следующие карточки стопкой
        for (let offset = 2; offset >= 0; offset--) {
          const idx = (current + offset) % WISHES_16.length;
          const card = document.createElement('div');
          card.className = 'wish-card-item';
          card.style.transform = `translateY(${offset * 7}px) scale(${1 - offset * 0.04})`;
          card.style.opacity = offset === 0 ? '1' : String(0.75 - offset * 0.2);
          card.style.zIndex = String(10 - offset);
          card.innerHTML = `
            <span class="wish-card-num">Пожелание #${idx + 1}</span>
            <p class="wish-card-text">${WISHES_16[idx]}</p>
          `;

          if (offset === 0) {
            this.attachSwipeHandlers(card, () => stepCard(1), () => stepCard(-1));
          }
          deck.appendChild(card);
        }
      };

      const stepCard = (dir) => {
        current = (current + dir + WISHES_16.length) % WISHES_16.length;
        this.soundFX.pop();
        renderDeck();
      };

      prevBtn.addEventListener('click', () => stepCard(-1));
      nextBtn.addEventListener('click', () => stepCard(1));
      renderDeck();
    }

    attachSwipeHandlers(card, onNext, onPrev) {
      let startX = 0;
      let dx = 0;
      let dragging = false;

      card.addEventListener('pointerdown', (e) => {
        dragging = true;
        startX = e.clientX;
        dx = 0;
        card.style.transition = 'none';
      });

      card.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        dx = e.clientX - startX;
        card.style.transform = `translateX(${dx}px) rotate(${dx * 0.04}deg)`;
      });

      const endDrag = () => {
        if (!dragging) return;
        dragging = false;
        card.style.transition = '';
        if (Math.abs(dx) > 55) {
          if (dx < 0) onNext();
          else onPrev();
        } else {
          card.style.transform = '';
        }
      };

      card.addEventListener('pointerup', endDrag);
      card.addEventListener('pointercancel', endDrag);
    }

    /* Генератор комплиментов */
    initCompliments() {
      const box = document.getElementById('compliment-box');
      const btn = document.getElementById('compliment-btn');
      let lastIdx = -1;

      btn.addEventListener('click', () => {
        let idx = Math.floor(Math.random() * COMPLIMENTS.length);
        if (idx === lastIdx) idx = (idx + 1) % COMPLIMENTS.length;
        lastIdx = idx;

        box.classList.remove('is-pop');
        void box.offsetWidth;
        box.textContent = COMPLIMENTS[idx];
        box.classList.add('is-pop');

        this.soundFX.success();
        const rect = btn.getBoundingClientRect();
        this.fx.burst(rect.left + rect.width / 2, rect.top, 16);
      });
    }

    /* Интерактивный плеер в Хабе (полные треки) */
    initHubPlayer() {
      this.hubOrderedTracks = [...MUSIC_TRACKS].sort((a, b) => a.rank - b.rank);
      this.selectedHubTrack = this.hubOrderedTracks[0];

      const listEl = document.getElementById('hub-track-list');
      const mainPlayBtn = document.getElementById('hub-main-play');
      const seekBar = document.getElementById('hub-seek-bar');
      const curTimeEl = document.getElementById('hub-time-cur');
      const durTimeEl = document.getElementById('hub-time-dur');

      listEl.innerHTML = this.hubOrderedTracks
        .map(
          (t) => `
        <div class="top5-row" data-rank="${t.rank}" data-src="${t.fullSrc}">
          <div class="top5-rank-num">#${t.rank}</div>
          <div class="top5-info">
            <strong>${t.title}</strong>
            <span>${t.artist}</span>
          </div>
          <button class="mini-play-btn" type="button" aria-label="Слушать ${t.title}">▶</button>
        </div>`
        )
        .join('');

      const rows = Array.from(listEl.querySelectorAll('.top5-row'));
      rows.forEach((row) => {
        row.addEventListener('click', () => {
          const rank = Number(row.dataset.rank);
          const track = this.hubOrderedTracks.find((t) => t.rank === rank);
          if (!track) return;

          if (this.music.isPlaying(track.fullSrc)) {
            this.music.pauseActiveSoft(() => this.syncHubPlayerUI());
          } else {
            this.selectedHubTrack = track;
            this.music.playFull(track.fullSrc, false);
            this.syncHubPlayerUI();
          }
          this.soundFX.pop();
        });
      });

      mainPlayBtn.addEventListener('click', () => {
        const track = this.selectedHubTrack;
        if (!track) return;
        this.soundFX.pop();
        if (this.music.isPlaying(track.fullSrc)) {
          this.music.pauseActiveSoft(() => this.syncHubPlayerUI());
        } else {
          this.music.playFull(track.fullSrc, true);
          this.syncHubPlayerUI();
        }
      });

      seekBar.addEventListener('input', () => {
        this.music.seekActive(Number(seekBar.value));
      });

      this.music.onTrackProgress = (cur, dur) => {
        if (!this.selectedHubTrack || this.music.activeSrc !== this.selectedHubTrack.fullSrc) return;
        curTimeEl.textContent = formatTime(cur);
        durTimeEl.textContent = formatTime(dur);
        seekBar.value = dur > 0 ? String((cur / dur) * 100) : '0';
      };

      this.music.onTrackEnded = () => {
        this.syncHubPlayerUI();
      };
    }

    syncHubPlayerUI() {
      const rankEl = document.getElementById('hub-now-rank');
      const titleEl = document.getElementById('hub-now-title');
      const artistEl = document.getElementById('hub-now-artist');
      const mainPlayBtn = document.getElementById('hub-main-play');
      const eqEl = document.getElementById('hub-eq');

      const track = this.selectedHubTrack;
      if (track) {
        rankEl.textContent = `#${track.rank}`;
        titleEl.textContent = track.title;
        artistEl.textContent = track.artist;
      }

      const activePlaying = Boolean(track && this.music.isPlaying(track.fullSrc));
      mainPlayBtn.textContent = activePlaying ? '⏸' : '▶';
      eqEl.classList.toggle('is-paused', !activePlaying);

      document.querySelectorAll('#hub-track-list .top5-row').forEach((row) => {
        const playing = this.music.isPlaying(row.dataset.src);
        row.classList.toggle('is-playing', playing);
        row.querySelector('.mini-play-btn').textContent = playing ? '⏸' : '▶';
      });
    }

    /* Галереи Животных и Аниме */
    initGalleries() {
      const renderBioCards = (containerId, items) => {
        const container = document.getElementById(containerId);
        container.innerHTML = items
          .map(
            (item) => `
          <article class="bio-card">
            <img src="${item.img}" alt="${item.name}" />
            <div class="bio-card-body">
              <span class="bio-tag">${item.tag}</span>
              <h3>${item.name}</h3>
              <p>${item.desc}</p>
            </div>
          </article>`
          )
          .join('');

        container.querySelectorAll('.bio-card').forEach((card) => {
          attachTilt(card);
          card.addEventListener('click', (e) => {
            card.classList.add('is-glowing');
            setTimeout(() => card.classList.remove('is-glowing'), 750);
            this.soundFX.pop();
            this.fx.burst(e.clientX, e.clientY, 14);
          });
        });
      };

      renderBioCards('hub-animals-grid', ANIMAL_SUMMARIES);
      renderBioCards('hub-anime-grid', ANIME_SUMMARIES);
    }

    /* Модалка переигрывания квиза из Хаба */
    initMiniModal() {
      const modal = document.getElementById('mini-quiz-modal');
      const content = document.getElementById('mini-modal-content');
      const closeBtn = document.getElementById('close-mini-modal');

      const close = () => {
        modal.classList.add('is-hidden');
        this.soundFX.pop();
      };

      closeBtn.addEventListener('click', close);
      modal.querySelector('.mini-modal-backdrop').addEventListener('click', close);

      const launchQuiz = (group) => {
        const rounds = group === 'animals' ? ANIMAL_ROUNDS : ANIME_ROUNDS;
        let roundIdx = 0;

        const renderRound = () => {
          if (roundIdx >= rounds.length) {
            this.fx.confetti();
            this.soundFX.success();
            content.innerHTML = `
              <div style="text-align:center; padding:18px 8px;">
                <div class="intro-emoji">💖</div>
                <h3 class="intro-heading">Отлично сыграно!</h3>
                <p class="intro-desc" style="margin-bottom:18px;">Все ассоциации пройдены снова ✨</p>
                <button id="modal-done-btn" class="primary-glow-btn" type="button">Готово</button>
              </div>
            `;
            document.getElementById('modal-done-btn').addEventListener('click', close);
            return;
          }

          const round = rounds[roundIdx];
          content.innerHTML = `
            <div class="quiz-header" style="padding-right:28px;">
              <span class="quiz-counter">${roundIdx + 1} из 3</span>
              <h3 class="quiz-question">${round.title}</h3>
            </div>
            <div class="quiz-grid">
              ${round.options
                .map(
                  (opt) => `
                <button class="quiz-card" data-correct="${opt.correct}" type="button">
                  <img src="${opt.img}" alt="${opt.name}" class="quiz-card-img" />
                  <span class="quiz-card-name">${opt.name}</span>
                </button>`
                )
                .join('')}
            </div>
            <div id="modal-quiz-fb" class="quiz-feedback"></div>
          `;

          const cards = Array.from(content.querySelectorAll('.quiz-card'));
          const fb = document.getElementById('modal-quiz-fb');
          let locked = false;

          cards.forEach((card) => {
            card.addEventListener('click', (e) => {
              if (locked) return;
              locked = true;
              const ok = card.dataset.correct === 'true';
              if (ok) {
                card.classList.add('is-correct');
                fb.textContent = 'Верно, ты молодец! 💖';
                fb.className = 'quiz-feedback is-shown is-good';
                this.fx.burst(e.clientX, e.clientY, 18);
                this.soundFX.success();
              } else {
                card.classList.add('is-wrong');
                const right = cards.find((c) => c.dataset.correct === 'true');
                if (right) right.classList.add('is-correct');
                fb.textContent = 'Почти! Вот правильный вариант 👇';
                fb.className = 'quiz-feedback is-shown is-oops';
                this.soundFX.oops();
              }
              setTimeout(() => {
                roundIdx += 1;
                renderRound();
              }, 1400);
            });
          });
        };

        modal.classList.remove('is-hidden');
        renderRound();
      };

      document.getElementById('replay-animals-quiz').addEventListener('click', () => {
        this.soundFX.pop();
        launchQuiz('animals');
      });

      document.getElementById('replay-anime-quiz').addEventListener('click', () => {
        this.soundFX.pop();
        launchQuiz('anime');
      });
    }
  }

  /* =========================================================
     7. ИНИЦИАЛИЗАЦИЯ ПРИЛОЖЕНИЯ И ГЛОБАЛЬНЫЙ ТАП-ЭФФЕКТ
     ========================================================= */
  document.addEventListener('DOMContentLoaded', () => {
    const fx = new SparkleCanvas(document.getElementById('fx-canvas'));
    const soundFX = new SoundFX();
    const music = new MusicEngine(soundFX);

    // Искорки/сердечки в точке каждого касания по экрану
    document.addEventListener(
      'pointerdown',
      (e) => {
        fx.burst(e.clientX, e.clientY, 10);
      },
      { passive: true }
    );

    let show = null;
    const hub = new HubManager({
      fx,
      soundFX,
      music,
      onReplayShow: () => {
        show.start();
      },
    });

    show = new ShowManager({
      fx,
      soundFX,
      music,
      onFinish: () => {
        hub.open();
      },
    });

    const isCompleted = localStorage.getItem(STORAGE_KEYS.completed) === 'true';
    if (isCompleted) {
      hub.open();
    } else {
      show.start();
    }
  });
