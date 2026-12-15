/* KaZzak моггает confused — тексты RU/EN, тема, сцена с лампой, реакции героев, записки */
(() => {
  'use strict';

  const VERSION = '5'; // меняйте вместе с ?v= в index.html, чтобы браузер не смешивал старые и новые файлы
  const root = document.documentElement;
  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));
  const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* приватный режим */ } }
  };

  /* ---------------------------------------------------------
     Тексты. В обоих словарях одинаковый набор ключей.
     --------------------------------------------------------- */
  const I18N = {
    ru: {
      'doc.title': 'KaZzak моггает confused',
      'skip': 'Перейти к содержанию',
      'brand.label': 'KaZzak — в начало',
      'nav.label': 'Разделы',
      'nav.friends': 'Герои',
      'nav.notes': 'Записки',
      'nav.end': 'До завтра',
      'theme.label': 'Тёмная тема',
      'lang.label': 'Язык',

      'hero.kicker': 'Вечерняя история в картинках',
      'hero.title': 'KaZzak моггает confused',
      'hero.lead': 'Рыжий кот KaZzak выглядит лучше всех, даже когда просто сидит у окна. Зайчик confused пытается понять, как это работает, а мишка Тедди всё проспал.',
      'gloss.word': 'моггать',
      'gloss.text': 'выглядеть круче всех без малейших усилий.',
      'lamp.on': 'Зажечь лампу',
      'lamp.off': 'Погасить лампу',
      'hero.meet': 'Познакомиться с героями',
      'fig.no': 'Рис. 1',
      'fig.idle': 'Вечер на подоконнике. Героев можно нажимать — каждый ответит по-своему.',
      'fig.lit': 'Лампа горит. KaZzak тут же пересел поближе к свету: так он выглядит ещё лучше.',
      'fig.dark': 'Лампа погасла. В окне остались звёзды и огни города.',

      'act.kazzak': 'Погладить KaZzak',
      'act.confused': 'Успокоить confused',
      'act.teddy': 'Разбудить Тедди',
      'alt.kazzak': 'KaZzak — рыжий кот в зелёном платке',
      'alt.confused': 'confused — зайчик с планшетом и вопросами над головой',
      'alt.teddy': 'Тедди — плюшевый мишка с розовой бабочкой',

      'fr.kicker': 'Герои',
      'fr.title': 'Кто живёт на подоконнике',
      'fr.lede': 'Трое друзей, у каждого свой характер. Нажмите кнопку под героем — он отзовётся.',
      'f.mark': 'Примета',
      'f.wears': 'Носит',
      'f.loves': 'Любит',
      'f.carries': 'С собой',
      'f.place': 'Место',

      'kz.role': 'Главный герой',
      'kz.trait': 'Рыжий кот, который моггает без малейших усилий. Садится в самое тёплое место и смотрит так, будто уже всё решил.',
      'kz.mark': 'Надорванное ухо — память о споре с голубем',
      'kz.wears': 'Зелёный платок в жёлтый горошек',
      'kz.loves': 'Лампу, тёплый подоконник и когда им восхищаются',
      'btn.kazzak': 'Погладить KaZzak',
      'idle.kazzak': 'KaZzak делает вид, что ничего не ждёт.',

      'cf.role': 'Лучший друг',
      'cf.trait': 'Зайчик, которого KaZzak моггает каждый день. Он не обижается, а записывает вопросы: вдруг однажды поймёт, как это работает.',
      'cf.mark': 'Одно ухо загнуто, на нём пластырь',
      'cf.wears': 'Жёлтый комбинезон с большой пуговицей',
      'cf.carries': 'Планшет со списком вопросов и карандаш за ухом',
      'btn.confused': 'Успокоить confused',
      'idle.confused': 'У confused снова вопросы. Их видно прямо над головой.',

      'td.role': 'Сосед по подоконнику',
      'td.name': 'Тедди',
      'td.trait': 'Плюшевый мишка. Всё самое интересное случается, пока он спит. Просыпается ради чая и хороших новостей.',
      'td.mark': 'Заплатка-сердечко на животе',
      'td.wears': 'Розовую бабочку',
      'td.place': 'Жёлтая подушка у окна',
      'btn.teddy': 'Разбудить Тедди',
      'idle.teddy': 'Тедди спит и чему-то улыбается.',

      'no.kicker': 'Записки',
      'no.title': 'Записки на полях',
      'no.lede': 'Друзья оставляют друг другу записки и складывают их в стопку у окна. Возьмите верхнюю.',
      'no.btn': 'Взять записку',
      'no.again': 'Взять следующую',
      'no.none': 'Стопка пока нетронута.',
      'no.count': 'Прочитано {n} из {total}.',
      'no.lap': 'Это были все записки. Стопку сложили заново — можно читать по второму кругу.',
      'no.empty': 'Здесь появится записка от одного из друзей.',
      'no.from': 'Записку оставил {name}',

      'end.kicker': 'До завтра',
      'end.title': 'Слово KaZzak на прощание',
      'end.quote': 'Лампу оставлю включённой. Приходите ещё — я буду здесь и буду выглядеть отлично.',
      'end.top': 'Наверх',
      'foot.title': 'KaZzak моггает confused',
      'foot.line': 'Маленькая история на одной странице. Все иллюстрации нарисованы для этого сайта.',

      'name.kazzak': 'KaZzak',
      'name.confused': 'confused',
      'name.teddy': 'Тедди',

      'say.kazzak': [
        'KaZzak зажмурился и замурчал. Виду не подаёт, но доволен.',
        'Погладили — и KaZzak моггает ещё увереннее.',
        'KaZzak подставил макушку. У котов это высшая степень доверия.',
        'KaZzak мурчит так громко, что confused записал это в планшет.'
      ],
      'say.confused': [
        'confused выдохнул. Вопросов стало на один меньше.',
        'Вопросы исчезли. Ненадолго, но это уже успех.',
        'confused кивнул: «Понял. Кажется». Ухо даже чуть приподнялось.',
        'confused успокоился и вычеркнул из списка вопрос «А вдруг?»'
      ],
      'say.teddy': [
        'Тедди открыл глаза: «Я не спал. Я слушал». Потом снова уснул.',
        'Тедди проснулся, потянулся и спросил, не пора ли пить чай.',
        'Тедди обнял воздух, решив, что рядом кто-то есть. Почти угадал.',
        'Тедди сонно помахал лапой и пообещал больше ничего не пропускать.'
      ],
      'notes': [
        { by: 'kazzak', text: 'Не ищите во мне секрет. Секрет в подоконнике: он тёплый.' },
        { by: 'kazzak', text: 'confused, перестань записывать, как я сижу. Просто сиди рядом.' },
        { by: 'kazzak', text: 'Если лампа горит — я дома. Если не горит — я всё равно дома.' },
        { by: 'kazzak', text: 'Тедди, ты опять всё проспал. Ничего, я перескажу. Красиво.' },
        { by: 'confused', text: 'Вопрос №14: почему у KaZzak получается, а у меня нет? Ответа пока нет.' },
        { by: 'confused', text: 'Сегодня мне почти ничего не было непонятно. Почти.' },
        { by: 'confused', text: 'KaZzak сказал «просто сиди рядом». Сижу. Кажется, работает.' },
        { by: 'confused', text: 'Список вопросов закончился. Начинаю новый, на всякий случай.' },
        { by: 'teddy', text: 'Разбудите меня, когда будет чай. Или новости. Лучше чай.' },
        { by: 'teddy', text: 'Мне приснилось, что confused всё понял. Хороший был сон.' },
        { by: 'teddy', text: 'Я не храплю. Это подушка так дышит.' },
        { by: 'teddy', text: 'Если что-то пропустил — расскажите. Только тихо.' }
      ]
    },

    en: {
      'doc.title': 'KaZzak mogs confused',
      'skip': 'Skip to content',
      'brand.label': 'KaZzak — back to top',
      'nav.label': 'Sections',
      'nav.friends': 'Characters',
      'nav.notes': 'Notes',
      'nav.end': 'Good night',
      'theme.label': 'Dark theme',
      'lang.label': 'Language',

      'hero.kicker': 'An evening story in pictures',
      'hero.title': 'KaZzak mogs confused',
      'hero.lead': 'KaZzak the ginger cat looks better than everyone, even when he just sits by the window. confused the bunny is trying to work out how he does it, and Teddy the bear slept through all of it.',
      'gloss.word': 'to mog',
      'gloss.text': 'to look better than everyone without even trying.',
      'lamp.on': 'Turn on the lamp',
      'lamp.off': 'Turn off the lamp',
      'hero.meet': 'Meet the characters',
      'fig.no': 'Fig. 1',
      'fig.idle': 'An evening on the windowsill. Tap any character and they will answer in their own way.',
      'fig.lit': 'The lamp is on. KaZzak moved closer to the light at once: he looks even better there.',
      'fig.dark': 'The lamp is off. Only the stars and city lights are left in the window.',

      'act.kazzak': 'Pet KaZzak',
      'act.confused': 'Reassure confused',
      'act.teddy': 'Wake Teddy',
      'alt.kazzak': 'KaZzak, a ginger cat in a green scarf',
      'alt.confused': 'confused, a bunny with a clipboard and question marks above his head',
      'alt.teddy': 'Teddy, a teddy bear with a pink bow tie',

      'fr.kicker': 'Characters',
      'fr.title': 'Who lives on the windowsill',
      'fr.lede': 'Three friends, each with a character of their own. Press the button under a character and they will respond.',
      'f.mark': 'Sign',
      'f.wears': 'Wears',
      'f.loves': 'Loves',
      'f.carries': 'Carries',
      'f.place': 'Spot',

      'kz.role': 'The main character',
      'kz.trait': 'A ginger cat who mogs without even trying. He takes the warmest spot and looks as if he has already decided everything.',
      'kz.mark': 'A torn ear, a souvenir from an argument with a pigeon',
      'kz.wears': 'A green scarf with yellow polka dots',
      'kz.loves': 'The lamp, a warm windowsill and being admired',
      'btn.kazzak': 'Pet KaZzak',
      'idle.kazzak': 'KaZzak is pretending he isn’t waiting for anything.',

      'cf.role': 'The best friend',
      'cf.trait': 'The bunny KaZzak mogs every single day. He doesn’t mind. He writes down questions instead, hoping to figure out one day how it works.',
      'cf.mark': 'One ear is folded, with a plaster on it',
      'cf.wears': 'Yellow dungarees with one big button',
      'cf.carries': 'A clipboard full of questions and a pencil behind his ear',
      'btn.confused': 'Reassure confused',
      'idle.confused': 'confused has questions again. You can see them right above his head.',

      'td.role': 'The windowsill neighbour',
      'td.name': 'Teddy',
      'td.trait': 'A teddy bear. Everything interesting happens while he is asleep. He wakes up for tea and good news.',
      'td.mark': 'A heart-shaped patch on his tummy',
      'td.wears': 'A pink bow tie',
      'td.place': 'The yellow cushion by the window',
      'btn.teddy': 'Wake Teddy',
      'idle.teddy': 'Teddy is asleep and smiling at something.',

      'no.kicker': 'Notes',
      'no.title': 'Notes in the margins',
      'no.lede': 'The friends leave notes for each other and keep them in a pile by the window. Take the top one.',
      'no.btn': 'Take a note',
      'no.again': 'Take the next one',
      'no.none': 'Nobody has touched the pile yet.',
      'no.count': '{n} of {total} read.',
      'no.lap': 'That was every note. The pile has been stacked again, so you can read them a second time.',
      'no.empty': 'A note from one of the friends will appear here.',
      'no.from': 'Left by {name}',

      'end.kicker': 'Good night',
      'end.title': 'A parting word from KaZzak',
      'end.quote': 'I’ll leave the lamp on. Come back soon — I’ll be right here, looking great.',
      'end.top': 'Back to top',
      'foot.title': 'KaZzak mogs confused',
      'foot.line': 'A small story on a single page. Every illustration was drawn for this site.',

      'name.kazzak': 'KaZzak',
      'name.confused': 'confused',
      'name.teddy': 'Teddy',

      'say.kazzak': [
        'KaZzak closed his eyes and started purring. He won’t admit it, but he’s pleased.',
        'One pet later, KaZzak mogs with even more confidence.',
        'KaZzak offered the top of his head. For a cat, that is total trust.',
        'KaZzak is purring so loudly that confused wrote it down on his clipboard.'
      ],
      'say.confused': [
        'confused let out a breath. One question fewer.',
        'The questions are gone. Not for long, but it’s progress.',
        'confused nodded: “Got it. I think.” Even his ear lifted a little.',
        'confused calmed down and crossed “What if?” off his list.'
      ],
      'say.teddy': [
        'Teddy opened his eyes: “I wasn’t asleep. I was listening.” Then he fell asleep again.',
        'Teddy woke up, stretched and asked whether it was time for tea.',
        'Teddy hugged the air, sure that someone was next to him. Nearly right.',
        'Teddy waved a sleepy paw and promised not to miss anything again.'
      ],
      'notes': [
        { by: 'kazzak', text: 'Don’t look for my secret. The secret is the windowsill: it’s warm.' },
        { by: 'kazzak', text: 'confused, stop writing down how I sit. Just sit next to me.' },
        { by: 'kazzak', text: 'If the lamp is on, I’m home. If it’s off, I’m still home.' },
        { by: 'kazzak', text: 'Teddy, you slept through everything again. Don’t worry, I’ll retell it. Beautifully.' },
        { by: 'confused', text: 'Question 14: why does it work for KaZzak and not for me? No answer yet.' },
        { by: 'confused', text: 'Today almost nothing confused me. Almost.' },
        { by: 'confused', text: 'KaZzak said “just sit next to me”. I’m sitting. I think it works.' },
        { by: 'confused', text: 'I ran out of questions. Starting a new list, just in case.' },
        { by: 'teddy', text: 'Wake me up when there’s tea. Or news. Tea is better.' },
        { by: 'teddy', text: 'I dreamt that confused understood everything. It was a nice dream.' },
        { by: 'teddy', text: 'I don’t snore. That’s the cushion breathing.' },
        { by: 'teddy', text: 'If I missed something, tell me. Quietly.' }
      ]
    }
  };

  let lang = root.lang === 'en' ? 'en' : 'ru';

  /* Возвращает готовую фразу или null — ключ никогда не показывается посетителю */
  function t(key, vars) {
    let s = I18N[lang][key];
    if (s === undefined) s = I18N.ru[key];
    if (s === undefined) return null;
    if (vars && typeof s === 'string') s = s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
    return s;
  }

  function setText(el, key, vars) {
    const s = t(key, vars);
    if (typeof s === 'string') el.textContent = s;
  }

  /* ---------------------------------------------------------
     Иллюстрации: встраиваем SVG, чтобы герои могли реагировать
     --------------------------------------------------------- */
  const artCache = new Map();
  function loadArt(name) {
    if (!artCache.has(name)) {
      artCache.set(name, fetch(`art/${name}.svg?v=${VERSION}`)
        .then((r) => { if (!r.ok) throw new Error(r.status); return r.text(); })
        .then((txt) => {
          const doc = new DOMParser().parseFromString(txt, 'image/svg+xml');
          const svg = doc.documentElement;
          if (!svg || svg.nodeName.toLowerCase() !== 'svg') throw new Error('bad svg');
          return svg;
        }));
    }
    return artCache.get(name);
  }

  function mountArt(slot, name) {
    return loadArt(name).then((svg) => {
      const node = document.importNode(svg, true);
      node.setAttribute('aria-hidden', 'true');
      node.setAttribute('focusable', 'false');
      const title = node.querySelector('title');
      if (title) title.remove();
      slot.replaceChildren(node);
    }).catch(() => {
      // Без сервера (file://) — обычная картинка без анимации
      const img = new Image();
      img.src = `art/${name}.svg?v=${VERSION}`;
      img.alt = '';
      slot.replaceChildren(img);
    });
  }

  $$('[data-art]').forEach((slot) => mountArt(slot, slot.dataset.art));

  /* ---------------------------------------------------------
     Язык
     --------------------------------------------------------- */
  const sceneSay = $('#sceneSay');
  let sceneLine = { key: 'fig.idle' }; // либо { key }, либо { hero, i } — чтобы при смене языка показать ту же фразу
  const lamp = { on: false };
  const said = { kazzak: null, confused: null, teddy: null }; // индекс последней фразы

  function applyLang(next, persist) {
    lang = next === 'en' ? 'en' : 'ru';
    root.lang = lang;
    document.title = t('doc.title');

    $$('[data-i18n]').forEach((el) => setText(el, el.dataset.i18n));
    $$('[data-i18n-attr]').forEach((el) => {
      el.dataset.i18nAttr.split(';').forEach((pair) => {
        const [attr, key] = pair.split(':').map((x) => x.trim());
        const s = t(key);
        if (attr && typeof s === 'string') el.setAttribute(attr, s);
      });
    });
    $$('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));

    renderLamp();
    renderScene();
    Object.keys(said).forEach(renderReply);
    renderNote();
    if (persist) store.set('kz-lang', lang);
  }

  $$('[data-lang]').forEach((b) => b.addEventListener('click', () => applyLang(b.dataset.lang, true)));

  /* ---------------------------------------------------------
     Тема: по умолчанию светлая
     --------------------------------------------------------- */
  const themeBtn = $('#themeToggle');
  const themeMeta = $('meta[name="theme-color"]');
  function applyTheme(theme, persist) {
    root.setAttribute('data-theme', theme);
    themeBtn.setAttribute('aria-pressed', String(theme === 'dark'));
    themeMeta.setAttribute('content', theme === 'dark' ? '#241e19' : '#f5efe3');
    if (persist) store.set('kz-theme', theme);
  }
  themeBtn.addEventListener('click', () => {
    applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
  });
  applyTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light', false);

  /* ---------------------------------------------------------
     Лампа
     --------------------------------------------------------- */
  const scene = $('#scene');
  const lampBtn = $('#lampBtn');
  const lampLabel = $('#lampLabel');
  function renderScene() {
    if (sceneLine.hero) sceneSay.textContent = t(`say.${sceneLine.hero}`)[sceneLine.i];
    else setText(sceneSay, sceneLine.key);
  }

  function renderLamp() {
    scene.classList.toggle('is-lit', lamp.on);
    lampBtn.setAttribute('aria-pressed', String(lamp.on));
    setText(lampLabel, lamp.on ? 'lamp.off' : 'lamp.on');
  }
  lampBtn.addEventListener('click', () => {
    lamp.on = !lamp.on;
    renderLamp();
    sceneLine = { key: lamp.on ? 'fig.lit' : 'fig.dark' };
    renderScene();
    if (lamp.on) react('kazzak', 'is-purring', 1400);
  });

  /* ---------------------------------------------------------
     Реакции героев: одинаково на сцене, в разделе и в финале
     --------------------------------------------------------- */
  const REACTION = {
    kazzak: { cls: 'is-purring', ms: 1600 },
    confused: { cls: 'is-calm', ms: 4000 },   // через несколько секунд вопросы возвращаются
    teddy: { cls: 'is-awake', ms: 4000 }      // а Тедди снова засыпает
  };
  const timers = {};

  function react(hero, cls, ms) {
    const els = $$(`[data-hero-art="${hero}"]`);
    els.forEach((el) => {
      el.classList.remove(cls);
      void el.offsetWidth; // перезапуск анимации при повторном нажатии
      el.classList.add(cls);
    });
    clearTimeout(timers[hero + cls]);
    timers[hero + cls] = setTimeout(() => els.forEach((el) => el.classList.remove(cls)), ms);
  }

  function renderReply(hero) {
    const el = $(`[data-reply="${hero}"]`);
    if (!el) return;
    if (said[hero] === null) setText(el, `idle.${hero}`);
    else el.textContent = t(`say.${hero}`)[said[hero]];
  }

  function nextLine(hero) {
    const total = t(`say.${hero}`).length;
    const prev = said[hero];
    let i = Math.floor(Math.random() * total);
    if (total > 1 && i === prev) i = (i + 1) % total; // без повтора подряд
    return i;
  }

  function act(hero, from) {
    said[hero] = nextLine(hero);
    const { cls, ms } = REACTION[hero];
    react(hero, cls, ms);
    renderReply(hero);
    const reply = $(`[data-reply="${hero}"]`);
    reply.classList.remove('is-new'); void reply.offsetWidth; reply.classList.add('is-new');
    if (from === 'scene') {
      sceneLine = { hero, i: said[hero] };
      renderScene();
    }
  }

  $$('button[data-hero]').forEach((b) => {
    b.addEventListener('click', () => act(b.dataset.hero, b.classList.contains('actor') ? 'scene' : 'card'));
  });

  /* KaZzak иногда моргает */
  function blinkLoop() {
    setTimeout(() => {
      if (!calm() && !document.hidden) {
        const els = $$('[data-hero-art="kazzak"]');
        els.forEach((el) => el.classList.add('blink'));
        setTimeout(() => els.forEach((el) => el.classList.remove('blink')), 160);
      }
      blinkLoop();
    }, 3500 + Math.random() * 3500);
  }
  blinkLoop();

  /* ---------------------------------------------------------
     Записки: перемешанная стопка, без повторов до конца круга
     --------------------------------------------------------- */
  const noteEl = $('#note');
  const noteText = $('#noteText');
  const noteFrom = $('#noteFrom');
  const noteAuthor = $('#noteAuthor');
  const noteAvatar = $('#noteAvatar');
  const noteBtn = $('#noteBtn');
  const noteCount = $('#noteCount');
  const TOTAL = I18N.ru.notes.length;
  let pile = [];
  let current = null;
  let read = 0;
  let lapNotice = false;

  function shuffle() {
    pile = Array.from({ length: TOTAL }, (_, i) => i);
    for (let i = pile.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [pile[i], pile[j]] = [pile[j], pile[i]];
    }
    if (current !== null && pile[pile.length - 1] === current) pile.unshift(pile.pop()); // не повторять подряд
  }

  function renderNote() {
    if (current === null) {
      setText(noteText, 'no.empty');
      noteFrom.hidden = true;
      setText(noteCount, 'no.none');
      setText(noteBtn, 'no.btn');
      return;
    }
    const note = t('notes')[current];
    noteText.textContent = note.text;
    noteAuthor.textContent = t('no.from', { name: t(`name.${note.by}`) });
    noteFrom.hidden = false;
    setText(noteCount, lapNotice ? 'no.lap' : 'no.count', { n: read, total: TOTAL });
    setText(noteBtn, 'no.again');
  }

  noteBtn.addEventListener('click', () => {
    if (!pile.length) shuffle();
    lapNotice = read === TOTAL;          // начался второй круг
    if (lapNotice) read = 0;
    current = pile.pop();
    read += 1;
    const by = I18N.ru.notes[current].by;
    noteAvatar.className = `note__avatar note__avatar--${by}`;
    mountArt(noteAvatar, by);
    renderNote();
    noteEl.classList.remove('is-new'); void noteEl.offsetWidth; noteEl.classList.add('is-new');
  });

  /* ---------------------------------------------------------
     Старт
     --------------------------------------------------------- */
  applyLang(lang, false);
})();
