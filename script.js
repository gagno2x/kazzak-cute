/* KaZzak моггает confused — интерактив, тема и язык */
(() => {
  'use strict';

  const root = document.documentElement;
  root.classList.add('js');

  const reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  const fineMQ = window.matchMedia('(hover: hover) and (pointer: fine)');
  const isReduced = () => reduceMQ.matches;

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  const store = {
    get(key) { try { return localStorage.getItem(key); } catch (e) { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* приватный режим */ } }
  };

  /* =========================================================
     Тексты на двух языках.
     Главная фраза «KaZzak моггает confused» не переводится.
     ========================================================= */
  const NB = ' ';
  const I18N = {
    ru: {
      'meta.desc': 'Розовая мини-страничка с котиками, сердечками и самой важной новостью дня: KaZzak моггает confused.',
      skip: 'Перейти к содержимому',
      'nav.aria': 'Основная навигация',
      'nav.home': 'Главная',
      'nav.cute': 'Милота',
      'nav.mood': 'Настроение',
      'theme.label': 'Тёмная тема',
      'lang.label': 'Язык: русский. Switch to English',
      'hug.btn': 'обнять котика',
      'hug.aria': 'Обнять котика',
      'hero.badge': 'официальное милое заявление',
      'hero.lead': 'Факт подтверждён тремя котиками, одним зайчиком и облачком, которое случайно пролетало мимо. Спорить бесполезно' + NB + '— можно только умиляться.',
      'hero.cta': 'Осыпать сердечками',
      'hero.more': 'Измерить милоту',
      'chips.aria': 'Краткая сводка',
      'chips.1': '100% пушистости',
      'chips.2': '0 грусти',
      'chips.3': '∞ обнимашек',
      'cute.eyebrow': 'лаборатория пушистости',
      'cute.title': 'Уровень милоты',
      'cute.text': 'Мы подключили милометр к ближайшему котику. Прибор слегка дымится от умиления, но держится.',
      'meter.title': 'Милометр 3000',
      'meter.scaleAria': 'Деления шкалы',
      'meter.btn': 'Перемерить милоту',
      'meter.init': 'Калибруем пушистость…',
      'meter.measuring': 'Измеряем… котик, не шевелись!',
      'level.0': 'чуть-чуть',
      'level.1': 'мило',
      'level.2': 'очень мило',
      'level.3': 'опасно мило',
      'bunny.title': 'Зайка-контролёр',
      'bunny.hint': 'Наведи на меня или выбери клавишей Tab' + NB + '— я улыбнусь.',
      'fact.1': 'Ушки: 2 шт., одно слушает, второе отдыхает',
      'fact.2': 'Блёсток на квадратный сантиметр: очень много',
      'fact.3': 'Рабочий график: с утра до обнимашек',
      'mood.eyebrow': 'почта от моти',
      'mood.title': 'Настроение дня',
      'mood.text': 'Моти' + NB + '— круглое существо с листочком на макушке' + NB + '— хранит целую коробку записочек. Вытягивай сколько хочешь.',
      'msg.title': 'Записочка от моти',
      'msg.init': 'Нажми на кнопку' + NB + '— и моти достанет для тебя тёплую записочку.',
      'msg.btn': 'Вытянуть записочку',
      'msg.count': 'прочитано записочек: {n}',
      'forecast.aria': 'Прогноз настроения',
      'f1.t': 'Утро',
      'f1.p': 'Облачно, местами прояснения в форме котиков.',
      'f2.t': 'День',
      'f2.p': 'Ожидаются сильные обнимашки, ветер северо-пушистый.',
      'f3.t': 'Вечер',
      'f3.p': 'Плед, какао и стопроцентная вероятность уюта.',
      'final.title': 'Будь мягким, как котик, и уверенным, как KaZzak',
      'final.text': 'Пусть день будет тёплым, чай' + NB + '— вкусным, а сердечек' + NB + '— больше, чем помещается на экране. Проверим?',
      'final.btn': 'Ещё сердечек!',
      'footer.before': 'Сделано с',
      'footer.love': 'любовью',
      'footer.after': ', сахарной ватой и одним очень серьёзным котиком · 2026',
      'footer.top': 'Наверх',
      'hug.count': '(обнимашек: {n})',
      'theme.toDark': 'Включена тёмная тема. Котики пошли спать.',
      'theme.toLight': 'Включена светлая тема. Котики проснулись!',
      bubble: ['мур! это правда', 'моггает, да-да', 'погладь меня', 'я тут главный котик', 'мяу = «согласен»', 'ещё сердечек?'],
      hugs: [
        'Котик обнят! Мурчание включено на максимум.',
        'Обнимашка засчитана. Котик машет лапкой.',
        'Котик говорит «мур»' + NB + '— это значит «ещё».',
        'Ещё одна обнимашка! Котик уже розовеет.',
        'Котик официально признан самым обнятым котиком дня.'
      ],
      status: {
        2: ['Очень мило. Котик одобрительно щурится.', 'Очень мило! Зайка уже записывает в блокнотик.'],
        3: ['Опасно мило! Смотреть только через розовые очки.', 'Опасно мило. Прибор просит перерыв на обнимашки.', 'Опасно мило! Рядом замечено скопление сердечек.'],
        max: ['Шкала закончилась, дальше только обнимашки.']
      },
      messages: [
        'Сегодня ты официально заслуживаешь печеньку. Даже две печеньки.',
        'Котик посмотрел на тебя и медленно моргнул. Это высшая кошачья награда.',
        'Твоя улыбка подзаряжает солнышко. Оно просило передать спасибо.',
        'Новость часа: KaZzak моггает confused, а ты сегодня просто солнышко.',
        'Зайка всё проверил: твоя крутость превышает норму в семь раз.',
        'Если стало грустно' + NB + '— представь хомячка, который пытается зевнуть. Вот, уже лучше.',
        'Облачко за окном сделано в форме сердечка специально для тебя. Ну, почти.',
        'Ты как хороший вай-фай: рядом с тобой всем становится спокойнее.',
        'Моти шепчет: попей водички и потянись. Это приказ, но очень мягкий.',
        'Отличный день, чтобы быть немножко смешным и очень милым.',
        'Вселенная поставила тебе лайк. И сердечко. И стикер с котиком.',
        'Кто-то прямо сейчас улыбается, вспоминая тебя.',
        'Внимание: обнаружен избыток очаровательности. Ничего не трогайте, так задумано.',
        'Котик занял твоё место на диване. По-кошачьи это значит «люблю».',
        'Сегодня можно не быть идеальным. Достаточно быть уютным.'
      ]
    },
    en: {
      'meta.desc': 'A pink little page with kittens, hearts and the most important news of the day: KaZzak моггает confused.',
      skip: 'Skip to content',
      'nav.aria': 'Main navigation',
      'nav.home': 'Home',
      'nav.cute': 'Cuteness',
      'nav.mood': 'Mood',
      'theme.label': 'Dark theme',
      'lang.label': 'Language: English. Переключить на русский',
      'hug.btn': 'hug the kitty',
      'hug.aria': 'Hug the kitty',
      'hero.badge': 'official cute announcement',
      'hero.lead': 'Confirmed by three kittens, one bunny and a little cloud that happened to float by. Arguing is pointless' + NB + '— you can only go “aww”.',
      'hero.cta': 'Shower with hearts',
      'hero.more': 'Measure the cuteness',
      'chips.aria': 'Quick summary',
      'chips.1': '100% fluff',
      'chips.2': '0 sadness',
      'chips.3': '∞ hugs',
      'cute.eyebrow': 'fluffiness lab',
      'cute.title': 'Cuteness level',
      'cute.text': 'We plugged the cute-o-meter into the nearest kitten. It is smoking a little from all the aww, but holding up.',
      'meter.title': 'Cute-o-meter 3000',
      'meter.scaleAria': 'Scale marks',
      'meter.btn': 'Measure again',
      'meter.init': 'Calibrating the fluff…',
      'meter.measuring': 'Measuring… kitty, hold still!',
      'level.0': 'a tiny bit',
      'level.1': 'cute',
      'level.2': 'very cute',
      'level.3': 'dangerously cute',
      'bunny.title': 'Bunny inspector',
      'bunny.hint': 'Hover over me or reach me with Tab' + NB + '— I’ll smile.',
      'fact.1': 'Ears: 2, one is listening, the other is resting',
      'fact.2': 'Sparkles per square centimetre: a whole lot',
      'fact.3': 'Working hours: from morning until hugs',
      'mood.eyebrow': 'mochi mail',
      'mood.title': 'Mood of the day',
      'mood.text': 'Mochi' + NB + '— a round creature with a leaf on top' + NB + '— keeps a whole box of little notes. Pull out as many as you like.',
      'msg.title': 'A note from Mochi',
      'msg.init': 'Press the button' + NB + '— and Mochi will pull out a warm little note just for you.',
      'msg.btn': 'Pull out a note',
      'msg.count': 'notes read: {n}',
      'forecast.aria': 'Mood forecast',
      'f1.t': 'Morning',
      'f1.p': 'Cloudy, with kitten-shaped sunny spells.',
      'f2.t': 'Afternoon',
      'f2.p': 'Strong hugs expected, wind from the fluffy north.',
      'f3.t': 'Evening',
      'f3.p': 'A blanket, cocoa and a 100% chance of cosiness.',
      'final.title': 'Be soft like a kitten and confident like KaZzak',
      'final.text': 'May your day be warm, your tea tasty, and your hearts more than the screen can hold. Shall we check?',
      'final.btn': 'More hearts!',
      'footer.before': 'Made with',
      'footer.love': 'love',
      'footer.after': ', cotton candy and one very serious kitten · 2026',
      'footer.top': 'Back to top',
      'hug.count': '(hugs: {n})',
      'theme.toDark': 'Dark theme on. The kittens went to sleep.',
      'theme.toLight': 'Light theme on. The kittens woke up!',
      bubble: ['purr! it’s true', 'mogging, yes yes', 'pet me', 'I’m the head kitty', 'meow = “agreed”', 'more hearts?'],
      hugs: [
        'Kitty hugged! Purring set to maximum.',
        'Hug counted. Kitty is waving a paw.',
        'Kitty says “purr”' + NB + '— that means “more”.',
        'Another hug! Kitty is turning pink.',
        'Kitty is officially the most hugged kitty of the day.'
      ],
      status: {
        2: ['Very cute. Kitty squints approvingly.', 'Very cute! Bunny is already taking notes.'],
        3: ['Dangerously cute! Look only through pink glasses.', 'Dangerously cute. The device asks for a hug break.', 'Dangerously cute! A cluster of hearts spotted nearby.'],
        max: ['The scale ran out, only hugs from here on.']
      },
      messages: [
        'Today you officially deserve a cookie. Two cookies, even.',
        'A kitten looked at you and slowly blinked. That’s the highest cat award.',
        'Your smile recharges the sun. It asked us to say thank you.',
        'Breaking news: KaZzak моггает confused, and you are simply sunshine today.',
        'Bunny double-checked: your coolness is seven times above normal.',
        'Feeling sad? Picture a hamster trying to yawn. See, better already.',
        'The cloud outside was shaped like a heart just for you. Well, almost.',
        'You’re like good Wi-Fi: everyone feels calmer near you.',
        'Mochi whispers: drink some water and stretch. It’s an order, but a very soft one.',
        'A great day to be a little bit silly and very cute.',
        'The universe liked your post. And added a heart. And a kitten sticker.',
        'Somebody is smiling right now, thinking of you.',
        'Warning: excess charm detected. Don’t touch anything, it’s meant to be.',
        'The kitten took your spot on the sofa. In cat language that means “love you”.',
        'You don’t have to be perfect today. Being cosy is enough.'
      ]
    }
  };

  let lang = root.lang === 'en' ? 'en' : 'ru';
  const T = () => I18N[lang];
  const t = (key) => (T()[key] !== undefined ? T()[key] : I18N.ru[key]);
  const fmt = (key, n) => t(key).replace('{n}', n);

  /* ---------------------------------------------------------
     Конфетти
     --------------------------------------------------------- */
  const COLORS = ['#ff5c9a', '#ff8fb8', '#c8195c', '#ffc2d9', '#ffd36e', '#ffffff', '#c9a7ff'];
  const SHAPES = ['heart', 'heart', 'heart', 'sparkle', 'petal', 'paw'];
  let activeLayers = 0;
  const MAX_LAYERS = 4;

  function makeParticle(size) {
    const el = document.createElement('span');
    el.className = 'particle';
    el.style.width = size + 'px';
    el.style.height = size + 'px';
    el.style.color = pick(COLORS);
    el.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-' + pick(SHAPES) + '"/></svg>';
    return el;
  }

  function burst(x, y, options) {
    const opts = Object.assign({ count: 48, mode: 'burst' }, options);
    if (activeLayers >= MAX_LAYERS || typeof Element.prototype.animate !== 'function') return;

    const layer = document.createElement('div');
    layer.className = 'confetti-layer';
    layer.setAttribute('aria-hidden', 'true');
    document.body.appendChild(layer);
    activeLayers++;

    const W = window.innerWidth;
    const H = window.innerHeight;
    const reduced = isReduced();
    const count = reduced ? Math.min(10, opts.count) : opts.count;
    const finished = [];

    for (let i = 0; i < count; i++) {
      const p = makeParticle(Math.round(rand(12, 26)));
      layer.appendChild(p);
      let frames;
      let duration;
      let delay = 0;

      if (reduced) {
        p.style.left = (x + rand(-110, 110)) + 'px';
        p.style.top = (y + rand(-80, 40)) + 'px';
        frames = [
          { opacity: 0, transform: 'translate(-50%, -50%)' },
          { opacity: 1, transform: 'translate(-50%, -50%)', offset: 0.3 },
          { opacity: 0, transform: 'translate(-50%, -50%)' }
        ];
        duration = 1400;
      } else if (opts.mode === 'rain') {
        p.style.left = rand(0, W) + 'px';
        p.style.top = '-30px';
        const fall = H + 70;
        const sway = rand(-70, 70);
        const rot = rand(-300, 300);
        frames = [0, 0.25, 0.5, 0.75, 1].map((s) => ({
          transform: 'translate(-50%, -50%) translate(' + (sway * Math.sin(s * Math.PI * 2)).toFixed(1) + 'px,' + (fall * s).toFixed(1) + 'px) rotate(' + (rot * s).toFixed(1) + 'deg)',
          opacity: s > 0.9 ? 0 : 1
        }));
        duration = rand(2600, 3800);
        delay = rand(0, 1100);
      } else {
        p.style.left = x + 'px';
        p.style.top = y + 'px';
        const angle = rand(-Math.PI * 0.94, -Math.PI * 0.06);
        const speed = rand(360, 820);
        const vx = Math.cos(angle) * speed;
        const vy = Math.sin(angle) * speed;
        const g = 1300;
        const T0 = rand(1.2, 1.9);
        const rot = rand(-540, 540);
        const steps = 8;
        frames = [];
        for (let k = 0; k <= steps; k++) {
          const s = (T0 * k) / steps;
          const drag = 1 - (k / steps) * 0.35;
          frames.push({
            transform: 'translate(-50%, -50%) translate(' + (vx * s * drag).toFixed(1) + 'px,' + (vy * s + 0.5 * g * s * s).toFixed(1) + 'px) rotate(' + (rot * k / steps).toFixed(1) + 'deg) scale(' + (k === 0 ? 0.4 : 1) + ')',
            opacity: k >= steps - 1 ? (k === steps ? 0 : 0.6) : 1
          });
        }
        duration = T0 * 1000;
      }

      const anim = p.animate(frames, { duration, delay, easing: 'linear', fill: 'both' });
      finished.push(anim.finished.catch(() => {}));
    }

    let removed = false;
    const cleanup = () => {
      if (removed) return;
      removed = true;
      layer.remove();
      activeLayers--;
    };
    Promise.all(finished).then(cleanup);
    setTimeout(cleanup, 6500);
  }

  function centerOf(el) {
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }

  /* ---------------------------------------------------------
     Тост
     --------------------------------------------------------- */
  const toast = $('#toast');
  let toastTimer = null;
  function showToast(text) {
    toast.textContent = text;
    toast.classList.add('is-shown');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-shown'), 2800);
  }

  /* ---------------------------------------------------------
     Персонажи
     --------------------------------------------------------- */
  const happyTimers = new WeakMap();
  function makeHappy(charEl, ms) {
    if (!charEl) return;
    charEl.classList.add('is-happy');
    clearTimeout(happyTimers.get(charEl));
    happyTimers.set(charEl, setTimeout(() => charEl.classList.remove('is-happy'), ms || 1200));
  }

  const bubble = $('#catBubble');
  let bubbleIndex = 0;
  function renderBubble(pop) {
    bubble.textContent = T().bubble[bubbleIndex];
    if (pop) {
      bubble.classList.remove('is-pop');
      void bubble.offsetWidth;
      bubble.classList.add('is-pop');
    }
  }
  function nextBubble() {
    bubbleIndex = (bubbleIndex + 1) % T().bubble.length;
    renderBubble(true);
  }

  $$('.hero-char .char').forEach((c) => {
    c.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse') return;
      c.classList.add('is-happy');
      clearTimeout(happyTimers.get(c));
      if (c.id === 'heroCat') nextBubble();
    });
    c.addEventListener('pointerleave', (e) => {
      if (e.pointerType !== 'mouse') return;
      c.classList.remove('is-happy');
    });
    c.addEventListener('click', () => {
      makeHappy(c, 1400);
      const p = centerOf(c);
      burst(p.x, p.y - 20, { count: 12 });
      if (c.id === 'heroCat') nextBubble();
    });
  });

  const cardMochi = $('#cardMochi');
  const cardBunny = $('#cardBunny');
  if (cardMochi) {
    cardMochi.addEventListener('pointerenter', () => cardMochi.classList.add('is-happy'));
    cardMochi.addEventListener('pointerleave', () => cardMochi.classList.remove('is-happy'));
  }

  // глаза следят за мышью
  const chars = $$('.char');
  let mx = 0;
  let my = 0;
  let eyesQueued = false;
  function updateEyes() {
    eyesQueued = false;
    const vh = window.innerHeight;
    for (const c of chars) {
      const r = c.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) continue;
      const dx = mx - (r.left + r.width / 2);
      const dy = my - (r.top + r.height * 0.45);
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d / 260);
      c.style.setProperty('--lx', ((dx / d) * 5 * k).toFixed(2));
      c.style.setProperty('--ly', ((dy / d) * 4 * k).toFixed(2));
    }
  }
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || isReduced()) return;
    mx = e.clientX;
    my = e.clientY;
    if (!eyesQueued) {
      eyesQueued = true;
      requestAnimationFrame(updateEyes);
    }
  }, { passive: true });

  /* ---------------------------------------------------------
     Кнопки
     --------------------------------------------------------- */
  const confettiBtn = $('#confettiBtn');
  confettiBtn.addEventListener('click', () => {
    const p = centerOf(confettiBtn);
    burst(p.x, p.y, { count: 60 });
    $$('.hero-char .char').forEach((c) => makeHappy(c, 1800));
  });

  const hugBtn = $('#hugBtn');
  const heroCat = $('#heroCat');
  let hugs = 0;
  hugBtn.addEventListener('click', () => {
    hugs++;
    const p = centerOf(hugBtn);
    burst(p.x, p.y + 10, { count: 16 });
    heroCat.classList.remove('is-hugged');
    void heroCat.getBoundingClientRect();
    heroCat.classList.add('is-hugged');
    makeHappy(heroCat, 2000);
    const lines = T().hugs;
    showToast(lines[(hugs - 1) % lines.length] + ' ' + fmt('hug.count', hugs));
  });
  heroCat.addEventListener('animationend', (e) => {
    if (e.animationName === 'squish') heroCat.classList.remove('is-hugged');
  });

  const rainBtn = $('#rainBtn');
  rainBtn.addEventListener('click', () => {
    const p = centerOf(rainBtn);
    burst(p.x, p.y, { count: 30 });
    burst(0, 0, { mode: 'rain', count: 60 });
  });

  /* ---------------------------------------------------------
     Милометр
     --------------------------------------------------------- */
  const meter = $('#meter');
  const meterFill = $('#meterFill');
  const meterValue = $('#meterValue');
  const meterStatus = $('#meterStatus');
  const meterBtn = $('#meterBtn');
  const scaleItems = $$('#meterScale li');
  const LEVEL_MIN = [0, 40, 70, 88];

  const meterState = { phase: 'init', target: 0, variant: 0 };
  let meterRaf = null;

  const levelIndex = (v) => LEVEL_MIN.reduce((idx, min, i) => (v >= min ? i : idx), 0);

  function renderMeter(v) {
    meterFill.style.width = v + '%';
    meterValue.textContent = Math.round(v) + '%';
    const idx = levelIndex(v);
    scaleItems.forEach((li, i) => {
      li.classList.toggle('is-on', i <= idx);
      li.classList.toggle('is-current', i === idx);
    });
  }

  function renderMeterText() {
    if (meterState.phase === 'init') {
      meterStatus.textContent = t('meter.init');
      meter.setAttribute('aria-valuetext', t('meter.init'));
      return;
    }
    if (meterState.phase === 'measuring') {
      meterStatus.textContent = t('meter.measuring');
      return;
    }
    const v = meterState.target;
    const idx = levelIndex(v);
    const list = v >= 100 ? T().status.max : (T().status[idx] || T().status[2]);
    meterStatus.textContent = v + '% — ' + list[meterState.variant % list.length];
    meter.setAttribute('aria-valuetext', v + '% — ' + t('level.' + idx));
  }

  function finishMeter() {
    const v = meterState.target;
    meterState.phase = 'done';
    meter.setAttribute('aria-valuenow', String(v));
    meter.classList.toggle('is-max', v >= 100);
    renderMeterText();
    if (v >= 88) {
      makeHappy(cardBunny, 1800);
      const p = centerOf(meterValue);
      burst(p.x, p.y, { count: v >= 100 ? 36 : 14 });
    }
  }

  function measure() {
    let target;
    do { target = Math.min(100, Math.round(rand(72, 103))); } while (target === meterState.target);
    meterState.target = target;
    meterState.variant = Math.floor(Math.random() * 3);
    meterState.phase = 'measuring';
    cancelAnimationFrame(meterRaf);
    meter.classList.remove('is-max');
    renderMeterText();

    if (isReduced()) {
      renderMeter(target);
      finishMeter();
      return;
    }
    const start = performance.now();
    const duration = 1700;
    const step = (now) => {
      const k = Math.min(1, (now - start) / duration);
      renderMeter(target * (1 - Math.pow(1 - k, 3)));
      if (k < 1) meterRaf = requestAnimationFrame(step);
      else finishMeter();
    };
    renderMeter(0);
    meterRaf = requestAnimationFrame(step);
  }
  meterBtn.addEventListener('click', measure);

  /* ---------------------------------------------------------
     Записочки
     --------------------------------------------------------- */
  const messageEl = $('#message');
  const messageBtn = $('#messageBtn');
  const messageCount = $('#messageCount');
  let bag = [];
  let currentMessage = -1;
  let readCount = 0;

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }
  function nextMessageIndex() {
    if (!bag.length) {
      bag = shuffle(T().messages.map((_, i) => i));
      if (bag[0] === currentMessage) bag.push(bag.shift());
    }
    return bag.shift();
  }
  function renderMessage() {
    messageEl.textContent = currentMessage < 0 ? t('msg.init') : T().messages[currentMessage];
    messageCount.textContent = fmt('msg.count', readCount);
  }

  messageBtn.addEventListener('click', () => {
    currentMessage = nextMessageIndex();
    readCount++;
    renderMessage();
    messageEl.classList.remove('is-new');
    void messageEl.offsetWidth;
    messageEl.classList.add('is-new');
    makeHappy(cardMochi, 1300);
    const p = centerOf(messageBtn);
    burst(p.x, p.y, { count: 10 });
  });

  /* ---------------------------------------------------------
     Язык
     --------------------------------------------------------- */
  const langToggle = $('#langToggle');
  function applyLang(next) {
    lang = next;
    root.lang = lang;
    $$('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-attr]').forEach((el) => {
      el.dataset.i18nAttr.split(';').forEach((pair) => {
        const [attr, key] = pair.split(':');
        el.setAttribute(attr, t(key));
      });
    });
    const desc = $('meta[name="description"]');
    if (desc) desc.setAttribute('content', t('meta.desc'));
    renderBubble(false);
    renderMeterText();
    renderMessage();
  }
  langToggle.addEventListener('click', () => {
    applyLang(lang === 'ru' ? 'en' : 'ru');
    store.set('kz-lang', lang);
  });

  /* ---------------------------------------------------------
     Тема
     --------------------------------------------------------- */
  const themeToggle = $('#themeToggle');
  const themeMeta = $('meta[name="theme-color"]');
  let themeAnimTimer = null;

  function applyTheme(theme, animate) {
    if (animate && !isReduced()) {
      root.classList.add('theme-anim');
      clearTimeout(themeAnimTimer);
      themeAnimTimer = setTimeout(() => root.classList.remove('theme-anim'), 500);
    }
    root.setAttribute('data-theme', theme);
    themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
    if (themeMeta) themeMeta.setAttribute('content', theme === 'dark' ? '#2a1027' : '#ffd3e4');
  }
  themeToggle.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next, true);
    store.set('kz-theme', next);
    showToast(t(next === 'dark' ? 'theme.toDark' : 'theme.toLight'));
    $$('.hero-char .char').forEach((c) => makeHappy(c, 1000));
  });
  // если пользователь сам не выбирал тему — следуем системе
  const darkMQ = window.matchMedia('(prefers-color-scheme: dark)');
  const onSystemTheme = () => {
    if (!store.get('kz-theme')) applyTheme(darkMQ.matches ? 'dark' : 'light', true);
  };
  if (darkMQ.addEventListener) darkMQ.addEventListener('change', onSystemTheme);

  applyTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light', false);
  applyLang(lang);

  /* ---------------------------------------------------------
     Появление секций, милометр, активный пункт меню
     --------------------------------------------------------- */
  const reveals = $$('.reveal');
  const meterCard = $('.meter-card');

  if ('IntersectionObserver' in window && !isReduced()) {
    const revealIO = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el) => revealIO.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  if ('IntersectionObserver' in window) {
    const meterIO = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        meterIO.disconnect();
        setTimeout(measure, 350);
      }
    }, { threshold: 0.45 });
    meterIO.observe(meterCard);

    const links = $$('.nav__link');
    const navIO = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id === 'final' ? 'mood' : entry.target.id;
        links.forEach((a) => {
          const on = a.getAttribute('href') === '#' + id;
          a.classList.toggle('is-active', on);
          if (on) a.setAttribute('aria-current', 'location');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['home', 'cute', 'mood', 'final'].forEach((id) => {
      const s = document.getElementById(id);
      if (s) navIO.observe(s);
    });
  } else {
    measure();
  }

  /* ---------------------------------------------------------
     Курсор-сердечко (только мышь и без reduced motion)
     --------------------------------------------------------- */
  let cursor = null;

  function initCursor() {
    if (cursor || !fineMQ.matches || isReduced()) return;
    const el = document.createElement('div');
    el.className = 'cursor-heart';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<div class="cursor-heart__inner"><svg viewBox="0 0 24 24"><use href="#i-heart"/></svg></div>';
    document.body.appendChild(el);

    let tx = -100, ty = -100, x = -100, y = -100;
    let raf = null;
    let lastTrail = 0;
    let trails = 0;

    const loop = () => {
      x += (tx - x) * 0.24;
      y += (ty - y) * 0.24;
      el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)';
      raf = (Math.abs(tx - x) > 0.2 || Math.abs(ty - y) > 0.2) ? requestAnimationFrame(loop) : null;
    };

    const spawnTrail = (px, py) => {
      const s = document.createElement('span');
      s.className = 'trail';
      s.setAttribute('aria-hidden', 'true');
      s.style.color = pick(['#ffc65c', '#ff8fb8', '#ff5c9a']);
      s.innerHTML = '<svg viewBox="0 0 24 24"><use href="#i-sparkle"/></svg>';
      document.body.appendChild(s);
      trails++;
      const dx = rand(-10, 10);
      const a = s.animate([
        { transform: 'translate(' + px + 'px,' + py + 'px) scale(1)', opacity: 0.9 },
        { transform: 'translate(' + (px + dx) + 'px,' + (py + 16) + 'px) scale(0.2)', opacity: 0 }
      ], { duration: 700, easing: 'ease-out' });
      const done = () => { s.remove(); trails--; };
      a.onfinish = done;
      a.oncancel = done;
    };

    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      tx = e.clientX;
      ty = e.clientY;
      el.classList.add('is-shown');
      if (!raf) raf = requestAnimationFrame(loop);
      const now = performance.now();
      if (now - lastTrail > 90 && trails < 10) {
        lastTrail = now;
        spawnTrail(tx, ty);
      }
    };
    const onOver = (e) => {
      el.classList.toggle('is-hover', !!(e.target.closest && e.target.closest('a, button, .char, [tabindex]')));
    };
    const onDown = () => el.classList.add('is-press');
    const onUp = () => el.classList.remove('is-press');
    const onLeave = (e) => { if (!e.relatedTarget) el.classList.remove('is-shown'); };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('mouseout', onLeave);

    cursor = {
      destroy() {
        window.removeEventListener('pointermove', onMove);
        document.removeEventListener('pointerover', onOver);
        window.removeEventListener('pointerdown', onDown);
        window.removeEventListener('pointerup', onUp);
        document.removeEventListener('mouseout', onLeave);
        cancelAnimationFrame(raf);
        el.remove();
        cursor = null;
      }
    };
  }

  function syncCursor() {
    if (fineMQ.matches && !isReduced()) initCursor();
    else if (cursor) cursor.destroy();
  }
  syncCursor();
  [reduceMQ, fineMQ].forEach((mq) => {
    if (mq.addEventListener) mq.addEventListener('change', syncCursor);
    else if (mq.addListener) mq.addListener(syncCursor);
  });
})();
