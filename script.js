/* KaZzak моггает confused — тексты RU/EN, тема, свидетели, милометр, записки, финал */
(() => {
  'use strict';

  const root = document.documentElement;
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduceMQ = matchMedia('(prefers-reduced-motion: reduce)');
  const fineMQ = matchMedia('(hover: hover) and (pointer: fine)');
  const calm = () => reduceMQ.matches;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* приватный режим */ } }
  };

  /* ---------------------------------------------------------
     Тексты. Главная фраза «KaZzak моггает confused» не переводится.
     --------------------------------------------------------- */
  const I18N = {
    ru: {
      'meta.title': 'KaZzak моггает confused',
      'meta.desc': 'Официальное заявление: KaZzak моггает confused. Подтверждено тремя свидетелями — котом, зайчихой и мишкой.',
      'skip': 'Перейти к содержимому',
      'brand.label': 'KaZzak — в начало страницы',
      'nav.label': 'Разделы',
      'nav.witnesses': 'Свидетели',
      'nav.cute': 'Милота',
      'nav.notes': 'Записки',
      'nav.final': 'Финал',
      'pet': 'Обнять котика',
      'theme.label': 'Тёмная тема',
      'lang.label': 'Язык',
      'menu.label': 'Меню',

      'hero.badge': 'Официальное заявление',
      'hero.lead': 'Новость подтверждена тремя свидетелями с подоконника: котом, зайчихой и мишкой. Спорить бесполезно — можно только поставить подпись.',
      'hero.cta': 'Подтвердить новость',
      'hero.more': 'Кто свидетели',
      'confirm.none': 'Подтверждений пока нет. Будь первым.',
      'confirm.count': 'Подтверждений от тебя: {n}. Свидетели довольны.',
      'stamp': 'Подтверждено',
      'scene.label': 'Свидетели на подоконнике: кот Рыжий, зайчиха Пуговка и Тедди',
      'scene.hint': 'Свидетелей можно нажимать — каждый отвечает по-своему.',
      'actor.cat': 'Погладить Рыжего',
      'actor.pugovka': 'Окликнуть Пуговку',
      'actor.teddy': 'Разбудить Тедди',
      'actor.yarn': 'Покатить клубок',
      'now.label': 'Сейчас:',
      'now.morning': 'Пуговка переписывает новость в блокнот. Уже третий раз.',
      'now.day': 'Рыжий занял солнечный квадрат и не двигается.',
      'now.evening': 'Тедди проснулся к чаю, услышал новость и одобрил.',
      'now.night': 'Все спят. Новость остаётся в силе.',
      'say.cat': ['Мрр. Подтверждаю.', 'KaZzak моггает confused. Я видел.', 'Продолжай гладить, это часть процедуры.', 'Мрр. Сомнений нет.'],
      'say.pugovka': ['Ой! Я как раз записывала новость.', 'Пункт «подтвердить» — выполнено!', 'Я всё зафиксировала. Три раза.', 'Подпись свидетеля поставлена!'],
      'say.teddy': ['…подтверждаю… ещё пять минут…', 'Мм? KaZzak опять моггает? Хорошо.', 'Хррр… печенье… подтверждаю…', 'Я не сплю. Я свидетельствую с закрытыми глазами.'],
      'say.yarn': ['Я не смотрю на клубок. Я на новость смотрю.', 'Клубок укатился. Новость осталась.'],
      'toast.pet': 'Котик обнят и мурчит наверху страницы.',

      'wi.eyebrow': 'Свидетели',
      'wi.title': 'Трое видели всё своими глазами',
      'wi.lede': 'Каждый дал показания. Нажми на портрет, чтобы задать свидетелю вопрос.',
      'name.cat': 'Рыжий',
      'name.pugovka': 'Пуговка',
      'name.teddy': 'Тедди',
      'facts.whereM': 'Где был',
      'facts.whereF': 'Где была',
      'facts.sign': 'Примета',
      'card.cat.btn': 'Погладить',
      'card.cat.role': 'Свидетель №1 · кот',
      'card.cat.quote': '«Видел лично. KaZzak даже не старался».',
      'card.cat.where': 'в солнечном квадрате на подоконнике',
      'card.cat.sign': 'надорванное ухо и зелёный платок',
      'card.pugovka.btn': 'Окликнуть',
      'card.pugovka.role': 'Свидетель №2 · зайчиха',
      'card.pugovka.quote': '«Записала в список: KaZzak моггает confused. Пункт выполнен».',
      'card.pugovka.where': 'у кружки, с планшетом и карандашом',
      'card.pugovka.sign': 'жёлтый сарафан с одной большой пуговицей',
      'card.teddy.btn': 'Разбудить',
      'card.teddy.role': 'Свидетель №3 · мишка',
      'card.teddy.quote': '«Проснулся ради такого. Подтверждаю и сплю дальше».',
      'card.teddy.where': 'на жёлтой подушке, почти спал',
      'card.teddy.sign': 'розовая бабочка и заплатка-сердечко',

      'cu.eyebrow': 'Уровень милоты',
      'cu.title': 'Насколько это мило?',
      'cu.lede': 'Милометр измеряет новость «KaZzak моггает confused». Прибор честный, но слегка влюблённый.',
      'lv.0': 'мило',
      'lv.1': 'очень мило',
      'lv.2': 'опасно мило',
      'lv.3': 'зашкаливает',
      'lv.none': 'ещё не измеряли',
      'cu.btn': 'Измерить милоту',
      'cu.busy': 'Измеряем…',
      'cu.again': 'Измерить ещё раз',
      'cu.hint': 'Нажми «Измерить милоту», и прибор покажет результат.',
      'verdict.1': 'Очень мило. Свидетели переглянулись и кивнули.',
      'verdict.2': 'Опасно мило. Рекомендуется смотреть маленькими порциями.',
      'verdict.3': 'Зашкаливает. Прибор покраснел, Пуговка записала рекорд.',
      'st.witnesses': 'свидетеля подтвердили',
      'st.confirm': 'подтверждений от гостей',
      'st.doubts': 'сомнений',

      'no.eyebrow': 'Записки',
      'no.title': 'Тёплое слово от свидетелей',
      'no.lede': 'Каждый раз — новая записка. Повторов подряд не бывает.',
      'no.from': 'От кого',
      'no.box': 'Ящик для записок',
      'no.placeholder': 'Здесь появится записка. Нажми «Получить записку».',
      'no.w.cat': 'коротко и по делу',
      'no.w.pugovka': 'списками и с заботой',
      'no.w.teddy': 'сонно, но мудро',
      'no.btn': 'Получить записку',
      'no.count': 'Прочитано: {n} из {total}',
      'no.all': 'Прочитаны все {total}. Дальше по второму кругу.',
      'notes.cat': [
        'Если не понимаешь, что делать, — сначала сядь. Я так решаю почти всё.',
        'Солнце переходит по полу медленно. Тебе тоже можно не торопиться.',
        'Я посмотрел на тебя сегодня и одобрил. Это редкость.',
        'Сделай одну маленькую вещь. Потом похвали себя, как будто поймал муху.',
        'Вдох. Выдох. Медленно моргни. Сработало? У меня всегда работает.',
        'Ты сегодня тоже немножко моггаешь. Я заметил.'
      ],
      'notes.pugovka': [
        'Я составила тебе список: 1. Попить воды. 2. Всё. Список выполнимый!',
        'Когда я путаюсь, записываю всё на листок, и в голове становится просторно. Попробуй.',
        'Пункт «быть идеальной» я вычеркнула. Тебе советую тоже.',
        'Сегодня сделано больше, чем кажется. Я считала.',
        'Если что-то потерялось — оно найдётся. Я нашла даже вторую варежку.',
        'Не обязательно знать весь план. Достаточно следующего шага.'
      ],
      'notes.teddy': [
        'Отдых — это не награда. Это часть плана. Хррр.',
        'Всё, что можно сделать потом, можно сделать потом.',
        'Чай вкуснее, если пить его не торопясь. Проверено.',
        'Я поспал и подумал: ты справляешься. Потом снова поспал.',
        'Плед, чашка, тихий вечер. Остальное подождёт.',
        'Если день не задался — завтра будет новый. Я видел много завтр.'
      ],

      'fi.eyebrow': 'Финал',
      'fi.title': 'Пусть так будет всегда',
      'fi.wish': 'Пусть у KaZzak всё получается без усилий, а у confused будет хороший день, тёплый чай и кто-нибудь рядом. Свидетели расходятся по подушкам.',
      'fi.btn': 'Поставить лапку',
      'fi.count0': 'Пока ни одной лапки.',
      'fi.count': 'Лапок поставлено: {n}. Рыжий доволен.',

      'ft.line': 'нарисовано вручную, без картинок из интернета.',
      'ft.top': 'Наверх'
    },

    en: {
      'meta.title': 'KaZzak моггает confused',
      'meta.desc': 'Official statement: KaZzak моггает confused. Confirmed by three witnesses — a cat, a bunny and a teddy bear.',
      'skip': 'Skip to content',
      'brand.label': 'KaZzak — back to top',
      'nav.label': 'Sections',
      'nav.witnesses': 'Witnesses',
      'nav.cute': 'Cuteness',
      'nav.notes': 'Notes',
      'nav.final': 'Finale',
      'pet': 'Hug the kitty',
      'theme.label': 'Dark theme',
      'lang.label': 'Language',
      'menu.label': 'Menu',

      'hero.badge': 'Official statement',
      'hero.lead': 'The news is confirmed by three witnesses from the windowsill: a cat, a bunny and a teddy bear. No point arguing — you can only add your signature.',
      'hero.cta': 'Confirm the news',
      'hero.more': 'Who are the witnesses',
      'confirm.none': 'No confirmations yet. Be the first.',
      'confirm.count': 'Your confirmations: {n}. The witnesses are pleased.',
      'stamp': 'Confirmed',
      'scene.label': 'Witnesses on the windowsill: Ginger the cat, Button the bunny and Teddy',
      'scene.hint': 'Tap the witnesses — each one answers in their own way.',
      'actor.cat': 'Pet Ginger',
      'actor.pugovka': 'Say hi to Button',
      'actor.teddy': 'Wake Teddy up',
      'actor.yarn': 'Roll the yarn',
      'now.label': 'Right now:',
      'now.morning': 'Button is copying the news into her notebook. Third time already.',
      'now.day': 'Ginger has claimed the square of sunshine and isn’t moving.',
      'now.evening': 'Teddy woke up for tea, heard the news and approved.',
      'now.night': 'Everyone’s asleep. The news still stands.',
      'say.cat': ['Prrr. Confirmed.', 'KaZzak моггает confused. I saw it.', 'Keep petting, it’s part of the procedure.', 'Prrr. No doubts.'],
      'say.pugovka': ['Oh! I was just writing down the news.', 'Item “confirm” — done!', 'I recorded everything. Three times.', 'Witness signature added!'],
      'say.teddy': ['…confirmed… five more minutes…', 'Mm? KaZzak is mogging again? Good.', 'Zzz… biscuit… confirmed…', 'I’m not asleep. I’m witnessing with my eyes closed.'],
      'say.yarn': ['I’m not looking at the yarn. I’m looking at the news.', 'The yarn rolled away. The news stayed.'],
      'toast.pet': 'The kitty got a hug and is purring at the top of the page.',

      'wi.eyebrow': 'Witnesses',
      'wi.title': 'Three of them saw it all',
      'wi.lede': 'Each one gave a statement. Tap a portrait to ask a witness a question.',
      'name.cat': 'Ginger',
      'name.pugovka': 'Button',
      'name.teddy': 'Teddy',
      'facts.whereM': 'Seen at',
      'facts.whereF': 'Seen at',
      'facts.sign': 'Look for',
      'card.cat.btn': 'Pet',
      'card.cat.role': 'Witness #1 · cat',
      'card.cat.quote': '“Saw it myself. KaZzak didn’t even try.”',
      'card.cat.where': 'the square of sunshine on the sill',
      'card.cat.sign': 'a nicked ear and a green scarf',
      'card.pugovka.btn': 'Say hi',
      'card.pugovka.role': 'Witness #2 · bunny',
      'card.pugovka.quote': '“Added to my list: KaZzak моггает confused. Item done.”',
      'card.pugovka.where': 'by the mug, with a clipboard and a pencil',
      'card.pugovka.sign': 'a yellow pinafore with one big button',
      'card.teddy.btn': 'Wake up',
      'card.teddy.role': 'Witness #3 · teddy bear',
      'card.teddy.quote': '“Woke up for this. Confirmed, going back to sleep.”',
      'card.teddy.where': 'the yellow cushion, nearly asleep',
      'card.teddy.sign': 'a pink bow tie and a heart patch',

      'cu.eyebrow': 'Cuteness level',
      'cu.title': 'How cute is it?',
      'cu.lede': 'The cute-o-meter measures the news “KaZzak моггает confused”. The device is honest, but slightly in love.',
      'lv.0': 'cute',
      'lv.1': 'very cute',
      'lv.2': 'dangerously cute',
      'lv.3': 'off the charts',
      'lv.none': 'not measured yet',
      'cu.btn': 'Measure the cuteness',
      'cu.busy': 'Measuring…',
      'cu.again': 'Measure again',
      'cu.hint': 'Press “Measure the cuteness” and the device will show the result.',
      'verdict.1': 'Very cute. The witnesses looked at each other and nodded.',
      'verdict.2': 'Dangerously cute. Best viewed in small portions.',
      'verdict.3': 'Off the charts. The device blushed, and Button wrote down a new record.',
      'st.witnesses': 'witnesses confirmed',
      'st.confirm': 'confirmations from guests',
      'st.doubts': 'doubts',

      'no.eyebrow': 'Notes',
      'no.title': 'A kind word from the witnesses',
      'no.lede': 'A new note every time. Never the same one twice in a row.',
      'no.from': 'From',
      'no.box': 'The note box',
      'no.placeholder': 'A note will appear here. Press “Get a note”.',
      'no.w.cat': 'short and to the point',
      'no.w.pugovka': 'in lists, with care',
      'no.w.teddy': 'sleepy but wise',
      'no.btn': 'Get a note',
      'no.count': 'Read: {n} of {total}',
      'no.all': 'All {total} read. Starting the second round.',
      'notes.cat': [
        'If you don’t know what to do, sit down first. That’s how I solve almost everything.',
        'Sunlight crosses the floor slowly. You’re allowed to take your time too.',
        'I looked at you today and approved. That’s rare.',
        'Do one small thing. Then praise yourself like you just caught a fly.',
        'Breathe in. Breathe out. Blink slowly. Did it work? It always works for me.',
        'You’re mogging a little today too. I noticed.'
      ],
      'notes.pugovka': [
        'I made you a list: 1. Drink some water. 2. That’s it. Very doable!',
        'When I get muddled, I write everything on a sheet of paper and my head clears up. Try it.',
        'I crossed out “be perfect”. I suggest you do the same.',
        'More got done today than it seems. I counted.',
        'If something is lost, it will turn up. I even found my other mitten.',
        'You don’t need the whole plan. Just the next step.'
      ],
      'notes.teddy': [
        'Rest isn’t a reward. It’s part of the plan. Zzz.',
        'Anything that can be done later can be done later.',
        'Tea tastes better when you drink it slowly. I checked.',
        'I had a nap and thought: you’re doing fine. Then I had another nap.',
        'A blanket, a mug, a quiet evening. The rest can wait.',
        'If today didn’t work out, there’s a new one tomorrow. I’ve seen lots of tomorrows.'
      ],

      'fi.eyebrow': 'Finale',
      'fi.title': 'May it always be this way',
      'fi.wish': 'May everything come easy to KaZzak, and may confused have a good day, warm tea and someone close by. The witnesses are heading back to their cushions.',
      'fi.btn': 'Leave a paw print',
      'fi.count0': 'No paw prints yet.',
      'fi.count': 'Paw prints left: {n}. Ginger approves.',

      'ft.line': 'drawn by hand, no pictures from the internet.',
      'ft.top': 'Back to top'
    }
  };

  /* Тексты блока «Главные герои» */
  Object.assign(I18N.ru, {
    'nav.heroes': 'Герои',
    'he.eyebrow': 'Главные герои',
    'he.title': 'KaZzak и confused можно погладить',
    'he.lede': 'А ещё поцеловать, обнять и похвалить. Каждый отвечает по-своему — и всё считается.',
    'he.kazzak.role': 'Тот, кто моггает',
    'he.confused.role': 'Тот, кого моггают',
    'he.kazzak.idle': 'KaZzak ждёт внимания, но виду не подаёт.',
    'he.confused.idle': 'confused немного растерянно смотрит. Самое время для нежностей.',
    'act.pet': 'Погладить',
    'act.kiss': 'Поцеловать',
    'act.praise': 'Похвалить',
    'act.hug': 'Обнять',
    'act.both': 'Обнять обоих',
    'st.pet': 'погладили',
    'st.kiss': 'поцеловали',
    'st.praise': 'похвалили',
    'st.hug': 'обняли',
    'both.none': 'Обнимашек на двоих пока не было.',
    'both.count': 'Обнимашек на двоих: {n}.',
    'r.kazzak.pet': ['KaZzak довольно щурится.', 'KaZzak делает вид, что ему всё равно. Ему не всё равно.', 'Погладили — и KaZzak моггает ещё увереннее.', 'KaZzak подставил макушку. Это высшая степень доверия.'],
    'r.kazzak.kiss': ['Чмок засчитан. KaZzak слегка покраснел.', 'KaZzak принял поцелуй с достоинством. И попросил ещё один.', 'Поцелуй доставлен. Свидетели отвернулись из вежливости.', 'Чмок в щёчку! Корона съехала набок.'],
    'r.kazzak.praise': ['«Ты лучший». KaZzak и так знал, но приятно.', 'Похвала принята. Моггинг +10.', 'KaZzak кивнул: «Справедливо».', 'Корона засияла чуть ярче.'],
    'r.confused.pet': ['confused перестаёт быть confused. Почти.', 'Погладили — и сразу стало понятнее.', 'confused тихонько мурлычет. Неожиданно, но мило.', 'confused подставляет голову. Ещё, пожалуйста.'],
    'r.confused.kiss': ['Чмок! Теперь confused смущается ещё сильнее.', 'Поцелуй в щёчку доставлен. confused улыбается.', 'confused покраснел до ушей и прячет улыбку.', 'От поцелуя вопросительный знак стал совсем маленьким.'],
    'r.confused.hug': ['Обнимашки засчитаны. Тепло и уютно.', 'Тедди тоже пришёл обниматься.', 'confused обняли — всё стало чуть менее запутанным.', 'Крепкие обнимашки. Растерянность отступает.'],
    'r.both': ['KaZzak и confused обнялись. Свидетели аплодируют лапками.', 'Обнимашки на двоих! Пуговка записала это в список.', 'Обняли обоих. Милометр зашкаливает.', 'Тедди прослезился от умиления.']
  });
  Object.assign(I18N.en, {
    'nav.heroes': 'Heroes',
    'he.eyebrow': 'Main characters',
    'he.title': 'You can pet KaZzak and confused',
    'he.lede': 'And kiss, hug and praise them too. Each one reacts in their own way — and it all counts.',
    'he.kazzak.role': 'The one who mogs',
    'he.confused.role': 'The one being mogged',
    'he.kazzak.idle': 'KaZzak wants attention but won’t show it.',
    'he.confused.idle': 'confused looks a little lost. Perfect time for some tenderness.',
    'act.pet': 'Pet',
    'act.kiss': 'Kiss',
    'act.praise': 'Praise',
    'act.hug': 'Hug',
    'act.both': 'Hug them both',
    'st.pet': 'petted',
    'st.kiss': 'kissed',
    'st.praise': 'praised',
    'st.hug': 'hugged',
    'both.none': 'No double hugs yet.',
    'both.count': 'Double hugs: {n}.',
    'r.kazzak.pet': ['KaZzak squints happily.', 'KaZzak pretends not to care. He cares.', 'One pet later, KaZzak mogs even harder.', 'KaZzak offers the top of his head. Maximum trust.'],
    'r.kazzak.kiss': ['Kiss counted. KaZzak blushes a little.', 'KaZzak accepts the kiss with dignity. And asks for another.', 'Kiss delivered. The witnesses politely looked away.', 'A kiss on the cheek! The crown slipped sideways.'],
    'r.kazzak.praise': ['“You’re the best.” KaZzak knew, but it’s nice to hear.', 'Praise accepted. Mogging +10.', 'KaZzak nods: “Fair.”', 'The crown shines a little brighter.'],
    'r.confused.pet': ['confused is becoming less confused. Almost.', 'One pet and everything is clearer.', 'confused is quietly purring. Unexpected, but cute.', 'confused leans in. More, please.'],
    'r.confused.kiss': ['Smooch! Now confused is even more flustered.', 'A kiss on the cheek, delivered. confused smiles.', 'confused blushes to the ears and hides a smile.', 'After the kiss, the question mark got really small.'],
    'r.confused.hug': ['Hug counted. Warm and cosy.', 'Teddy came over to join the hug.', 'confused got a hug — things feel a bit less tangled.', 'A big squeeze. The confusion is fading.'],
    'r.both': ['KaZzak and confused hugged. The witnesses clap their paws.', 'A double hug! Button added it to her list.', 'Hugged them both. The cute-o-meter is off the charts.', 'Teddy got teary from all the cuteness.']
  });

  let lang = root.lang === 'en' ? 'en' : 'ru';
  const dict = () => I18N[lang];

  function t(key, vars) {
    let s = dict()[key];
    if (s === undefined) s = I18N.ru[key];
    if (s === undefined) return key;
    if (vars) s = String(s).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
    return s;
  }
  const list = (key) => dict()[key] || I18N.ru[key] || [];

  const lastPick = {};
  function pick(key) {
    const arr = list(key);
    if (!arr.length) return '';
    let i;
    do { i = Math.floor(Math.random() * arr.length); } while (arr.length > 1 && i === lastPick[key]);
    lastPick[key] = i;
    return arr[i];
  }

  /* ---------------------------------------------------------
     Иллюстрации: локальные SVG встраиваются в страницу,
     чтобы персонажи могли моргать и реагировать.
     --------------------------------------------------------- */
  const artCache = {};
  function loadArt(name) {
    if (!artCache[name]) {
      artCache[name] = fetch(`art/${name}.svg`).then((r) => {
        if (!r.ok) throw new Error(r.status);
        return r.text();
      });
    }
    return artCache[name];
  }

  async function mountArt(slot) {
    const name = slot.dataset.art;
    try {
      const text = await loadArt(name);
      const doc = new DOMParser().parseFromString(text, 'image/svg+xml');
      const svg = doc.documentElement;
      if (!svg || svg.nodeName.toLowerCase() !== 'svg') throw new Error('bad svg');
      const title = svg.querySelector('title');
      if (title) title.remove();
      svg.setAttribute('aria-hidden', 'true');
      svg.setAttribute('focusable', 'false');
      slot.replaceChildren(document.importNode(svg, true));
    } catch (e) {
      // Без сервера (file://) fetch недоступен: показываем тот же файл картинкой.
      const img = new Image();
      img.src = `art/${name}.svg`;
      img.alt = '';
      img.decoding = 'async';
      slot.replaceChildren(img);
    }
  }

  const artReady = Promise.all($$('[data-art]').map(mountArt));

  /* ---------------------------------------------------------
     Тема
     --------------------------------------------------------- */
  const themeBtn = $('#themeToggle');
  const themeMeta = $('meta[name="theme-color"]');

  function applyTheme(theme, persist) {
    if (persist && !calm()) {
      root.classList.add('theme-anim');
      clearTimeout(applyTheme.t);
      applyTheme.t = setTimeout(() => root.classList.remove('theme-anim'), 400);
    }
    root.dataset.theme = theme;
    themeBtn.setAttribute('aria-pressed', String(theme === 'dark'));
    themeMeta.setAttribute('content', theme === 'dark' ? '#141110' : '#fcf3f3');
    if (persist) store.set('kz-theme', theme);
  }

  themeBtn.addEventListener('click', () => applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true));
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!store.get('kz-theme')) applyTheme(e.matches ? 'dark' : 'light', false);
  });
  applyTheme(root.dataset.theme === 'dark' ? 'dark' : 'light', false);

  /* ---------------------------------------------------------
     Язык
     --------------------------------------------------------- */
  function applyLang(next, persist) {
    lang = next;
    root.lang = next;
    $$('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-attr]').forEach((el) => {
      el.dataset.i18nAttr.split(';').forEach((pair) => {
        const [attr, key] = pair.split(':').map((s) => s && s.trim());
        if (attr && key) el.setAttribute(attr, t(key));
      });
    });
    document.title = t('meta.title');
    $('meta[name="description"]').setAttribute('content', t('meta.desc'));
    $$('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === next)));
    $$('.card__say').forEach((p) => { p.textContent = ''; });
    hideBubble();
    renderNow();
    renderConfirm();
    renderMeter();
    renderNote();
    renderPawCount();
    renderHeroes();
    if (persist) store.set('kz-lang', next);
  }

  $$('[data-lang]').forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.lang !== lang) applyLang(b.dataset.lang, true);
  }));

  /* ---------------------------------------------------------
     Меню на узких экранах, активный раздел, появление
     --------------------------------------------------------- */
  const topbar = $('#topbar');
  const menuBtn = $('#menuBtn');
  const nav = $('#siteNav');

  function setMenu(open) {
    topbar.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  }
  menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => { if (e.target.closest('a, button')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && topbar.classList.contains('is-open')) { setMenu(false); menuBtn.focus(); }
  });
  document.addEventListener('click', (e) => {
    if (topbar.classList.contains('is-open') && !topbar.contains(e.target)) setMenu(false);
  });
  matchMedia('(min-width: 1061px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

  const navLinks = $$('.nav__list a');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        navLinks.forEach((a) => {
          if (a.getAttribute('href') === `#${en.target.id}`) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['top', 'heroes', 'witnesses', 'cute', 'notes', 'final'].forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });

    const rio = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); rio.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    $$('.reveal').forEach((el) => rio.observe(el));
  } else {
    $$('.reveal').forEach((el) => el.classList.add('is-in'));
  }

  /* ---------------------------------------------------------
     Тост
     --------------------------------------------------------- */
  const toastEl = $('#toast');
  let toastTimer;
  function toast(text) {
    toastEl.textContent = text;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), 3200);
  }

  /* ---------------------------------------------------------
     Сцена со свидетелями
     --------------------------------------------------------- */
  const scene = $('#scene');
  const bubble = $('#bubble');
  const actors = {
    cat: $('.actor--cat'),
    pugovka: $('.actor--pugovka'),
    teddy: $('.actor--teddy'),
    yarn: $('.actor--yarn')
  };
  let bubbleTimer;

  function say(who, text) {
    bubble.textContent = text;
    bubble.className = `bubble bubble--${who} is-on`;
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(hideBubble, 3800);
  }
  function hideBubble() { bubble.classList.remove('is-on'); }

  function react(el, cls, ms) {
    if (!el) return;
    el.classList.remove(cls);
    void el.offsetWidth; // перезапуск анимации
    el.classList.add(cls);
    clearTimeout(el[`_${cls}`]);
    el[`_${cls}`] = setTimeout(() => el.classList.remove(cls), ms);
  }

  function inView(el) {
    const r = el.getBoundingClientRect();
    return r.bottom > 60 && r.top < window.innerHeight - 40;
  }

  function hearts() {
    if (calm()) return;
    const present = $$('.heart', scene).length;
    const n = Math.min(5, 10 - present);
    for (let i = 0; i < n; i += 1) {
      const h = document.createElement('span');
      h.className = 'heart';
      h.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><use href="#i-heart"/></svg>';
      h.style.left = `${44 + Math.random() * 12}%`;
      h.style.top = `${24 + Math.random() * 8}%`;
      h.style.setProperty('--dx', `${(Math.random() - .5) * 160}%`);
      h.style.setProperty('--r', `${(Math.random() - .5) * 40}deg`);
      h.style.animationDelay = `${i * 110}ms`;
      const done = () => h.remove();
      h.addEventListener('animationend', done, { once: true });
      setTimeout(done, 2400);
      scene.appendChild(h);
    }
  }

  function petCat(fromOutside) {
    react(actors.cat, 'is-purring', 1900);
    say('cat', pick('say.cat'));
    hearts();
    if (fromOutside && !inView(scene)) toast(t('toast.pet'));
  }

  function wakeTeddy(el) {
    react(el, 'is-awake', 2400);
    if (el === actors.teddy) react(scene, 'teddy-awake', 2400);
  }

  actors.cat.addEventListener('click', () => petCat(false));
  actors.pugovka.addEventListener('click', () => {
    react(actors.pugovka, 'is-startled', 1300);
    say('pugovka', pick('say.pugovka'));
  });
  actors.teddy.addEventListener('click', () => {
    wakeTeddy(actors.teddy);
    say('teddy', pick('say.teddy'));
  });
  actors.yarn.addEventListener('click', () => {
    if (!calm()) react(actors.yarn, 'is-rolling', 2400);
    react(actors.cat, 'is-watching', 2400);
    say('yarn', pick('say.yarn'));
  });
  $$('[data-pet]').forEach((b) => b.addEventListener('click', () => petCat(true)));

  // Подтвердить новость: штамп на сцене, сердечки, счётчик.
  const confirmCount = $('#confirmCount');
  const statConfirm = $('#statConfirm');
  const sceneStamp = $('#sceneStamp');
  let confirms = 0;

  function renderConfirm() {
    confirmCount.textContent = confirms ? t('confirm.count', { n: confirms }) : t('confirm.none');
    statConfirm.textContent = String(confirms);
  }

  $('#confirmBtn').addEventListener('click', () => {
    confirms += 1;
    react(sceneStamp, 'is-on', 1900);
    react(actors.cat, 'is-purring', 1900);
    react(actors.pugovka, 'is-startled', 1300);
    hearts();
    renderConfirm();
    if (!inView(scene)) toast(t('stamp'));
  });

  // Взгляд кота следует за курсором (только мышь и без ограничения движения).
  let eyeFrame = 0;
  let lastPointer = null;
  function trackEyes() {
    eyeFrame = 0;
    if (!lastPointer) return;
    $$('.actor--cat .ct-pupil').forEach((p) => {
      const r = p.getBoundingClientRect();
      const dx = lastPointer.x - (r.left + r.width / 2);
      const dy = lastPointer.y - (r.top + r.height / 2);
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d / 260);
      p.style.transform = `translate(${(dx / d) * 3.2 * k}px, ${(dy / d) * 2.2 * k}px)`;
    });
  }
  window.addEventListener('pointermove', (e) => {
    if (!fineMQ.matches || calm()) return;
    lastPointer = { x: e.clientX, y: e.clientY };
    if (!eyeFrame) eyeFrame = requestAnimationFrame(trackEyes);
  }, { passive: true });

  // Редкие мелочи: кот моргает, Пуговка шевелит ухом.
  function idleLoop() {
    const wait = 3800 + Math.random() * 4200;
    setTimeout(() => {
      if (!document.hidden && !calm()) {
        $$('.art-cat').forEach((svg) => {
          const host = svg.parentElement;
          host.classList.add('blink');
          setTimeout(() => host.classList.remove('blink'), 170);
        });
        if (Math.random() < .35) $$('.art-pugovka').forEach((svg) => react(svg.parentElement, 'twitch', 900));
        if (Math.random() < .2) $$('.art-cat').forEach((svg) => react(svg.parentElement, 'twitch-k', 500));
      }
      idleLoop();
    }, wait);
  }
  artReady.then(idleLoop);

  // Подпись «сейчас» зависит от времени суток.
  const nowText = $('#nowText');
  function renderNow() {
    const h = new Date().getHours();
    const key = h >= 6 && h < 11 ? 'now.morning' : h >= 11 && h < 17 ? 'now.day' : h >= 17 && h < 23 ? 'now.evening' : 'now.night';
    nowText.textContent = t(key);
  }
  setInterval(renderNow, 10 * 60 * 1000);

  /* ---------------------------------------------------------
     Портреты свидетелей
     --------------------------------------------------------- */
  const portraitReactions = {
    cat: (el) => react(el, 'is-purring', 1900),
    pugovka: (el) => react(el, 'is-startled', 1300),
    teddy: (el) => wakeTeddy(el)
  };
  $$('.portrait').forEach((btn) => {
    btn.addEventListener('click', () => {
      const who = btn.dataset.react;
      portraitReactions[who](btn);
      $('.card__say', btn.closest('.card')).textContent = pick(`say.${who}`);
    });
  });

  /* ---------------------------------------------------------
     Милометр
     --------------------------------------------------------- */
  const meter = $('#meter');
  const meterFill = $('#meterFill');
  const meterValue = $('#meterValue');
  const meterLevel = $('#meterLevel');
  const meterBtn = $('#meterBtn');
  const meterLabel = $('#meterLabel');
  const verdict = $('#verdict');
  const scaleItems = $$('.meter__scale li');
  const meterState = { phase: 'idle', value: 0 };
  let countFrame = 0;
  let meterTimer = 0;

  const levelOf = (v) => (v >= 100 ? 3 : v >= 80 ? 2 : v >= 55 ? 1 : 0);

  function renderMeter() {
    const v = meterState.value;
    const measured = meterState.phase === 'done';
    const lv = levelOf(v);
    meter.setAttribute('aria-valuenow', String(Math.min(v, 100)));
    meter.setAttribute('aria-valuetext', measured ? `${v}% — ${t(`lv.${lv}`)}` : t('lv.none'));
    meter.classList.toggle('is-max', measured && lv === 3);
    meterLevel.textContent = measured ? t(`lv.${lv}`) : t('lv.none');
    meterLevel.classList.toggle('is-max', measured && lv === 3);
    scaleItems.forEach((li, i) => li.classList.toggle('is-on', measured && i === lv));
    if (meterState.phase !== 'busy') meterValue.textContent = `${measured ? v : 0}%`;

    meterBtn.classList.toggle('is-busy', meterState.phase === 'busy');
    if (meterState.phase === 'busy') {
      meterBtn.setAttribute('aria-disabled', 'true');
      meterLabel.textContent = t('cu.busy');
    } else {
      meterBtn.removeAttribute('aria-disabled');
      meterLabel.textContent = t(meterState.phase === 'done' ? 'cu.again' : 'cu.btn');
    }
    verdict.classList.toggle('is-result', measured);
    verdict.textContent = measured ? t(`verdict.${Math.max(1, lv)}`) : t('cu.hint');
  }

  meterBtn.addEventListener('click', () => {
    if (meterState.phase === 'busy') return;
    // Результат всегда высокий: новость слишком милая.
    const roll = Math.random();
    const target = roll < .35 ? 100 + Math.floor(Math.random() * 21) : roll < .75 ? 86 + Math.floor(Math.random() * 14) : 72 + Math.floor(Math.random() * 8);
    meterState.phase = 'busy';
    renderMeter();

    meterFill.style.transition = 'none';
    meterFill.style.width = '0%';
    void meterFill.offsetWidth;
    meterFill.style.transition = '';
    meterFill.style.width = `${Math.min(target, 100)}%`;

    const duration = calm() ? 0 : 1200;
    const start = performance.now();
    cancelAnimationFrame(countFrame);
    const finish = () => {
      if (meterState.phase !== 'busy') return;
      cancelAnimationFrame(countFrame);
      clearTimeout(meterTimer);
      meterState.phase = 'done';
      meterState.value = target;
      renderMeter();
    };
    if (!duration) { finish(); return; }
    const step = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      meterValue.textContent = `${Math.round(target * eased)}%`;
      if (p < 1) countFrame = requestAnimationFrame(step);
      else finish();
    };
    countFrame = requestAnimationFrame(step);
    // Если вкладка в фоне и кадры не идут, результат всё равно появится.
    meterTimer = setTimeout(finish, duration + 120);
  });

  /* ---------------------------------------------------------
     Записки
     --------------------------------------------------------- */
  const AUTHORS = ['cat', 'pugovka', 'teddy'];
  const NOTES = [];
  AUTHORS.forEach((a) => { for (let i = 0; i < 6; i += 1) NOTES.push({ author: a, i }); });
  const noteEl = $('#note');
  const noteText = $('#noteText');
  const noteAuthor = $('#noteAuthor');
  const noteNo = $('#noteNo');
  const noteAvatar = $('#noteAvatar');
  const noteCount = $('#noteCount');
  const notes = { current: -1, read: new Set(), bag: [], lap: false };
  let avatarFor = 'box';

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function setAvatar(who) {
    if (avatarFor === who) return;
    avatarFor = who;
    noteAvatar.className = `avatar avatar--${who}`;
    if (who === 'box') {
      noteAvatar.innerHTML = '<svg class="ico" focusable="false"><use href="#i-note"/></svg>';
    } else {
      const slot = document.createElement('span');
      slot.dataset.art = who;
      noteAvatar.replaceChildren(slot);
      mountArt(slot);
    }
  }

  function renderNote() {
    const total = NOTES.length;
    if (notes.current < 0) {
      setAvatar('box');
      noteAuthor.textContent = t('no.box');
      noteNo.textContent = '№ —';
      noteText.textContent = t('no.placeholder');
    } else {
      const n = NOTES[notes.current];
      setAvatar(n.author);
      noteAuthor.textContent = t(`name.${n.author}`);
      noteNo.textContent = `№ ${String(notes.current + 1).padStart(2, '0')}`;
      noteText.textContent = list(`notes.${n.author}`)[n.i];
    }
    noteCount.textContent = notes.read.size === total && notes.lap
      ? t('no.all', { total })
      : t('no.count', { n: notes.read.size, total });
  }

  $('#noteBtn').addEventListener('click', () => {
    if (notes.read.size === NOTES.length) {
      notes.read.clear();
      notes.lap = false;
    }
    if (!notes.bag.length) {
      notes.bag = shuffle(NOTES.map((_, i) => i).filter((i) => !notes.read.has(i) && i !== notes.current));
      if (!notes.bag.length) notes.bag = shuffle(NOTES.map((_, i) => i).filter((i) => i !== notes.current));
    }
    notes.current = notes.bag.pop();
    notes.read.add(notes.current);
    if (notes.read.size === NOTES.length) notes.lap = true;
    renderNote();
    if (!calm()) {
      noteEl.classList.remove('is-new');
      void noteEl.offsetWidth;
      noteEl.classList.add('is-new');
    }
  });

  /* ---------------------------------------------------------
     Финал: лапки
     --------------------------------------------------------- */
  const paws = $('#paws');
  const pawCount = $('#pawCount');
  let pawTotal = 0;
  const MAX_PAWS = 9;

  function renderPawCount() {
    pawCount.textContent = pawTotal ? t('fi.count', { n: pawTotal }) : t('fi.count0');
  }

  $('#pawBtn').addEventListener('click', () => {
    pawTotal += 1;
    const p = document.createElement('span');
    p.className = 'paw';
    p.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><use href="#i-paw"/></svg>';
    // Лапки ложатся по кругу вокруг кота.
    const a = Math.random() * Math.PI * 2;
    const r = 40 + Math.random() * 8;
    p.style.left = `${50 + Math.cos(a) * r}%`;
    p.style.top = `${50 + Math.sin(a) * r}%`;
    p.style.setProperty('--r', `${Math.round((a * 180) / Math.PI + 90)}deg`);
    paws.appendChild(p);
    const live = $$('.paw:not(.is-old)', paws);
    if (live.length > MAX_PAWS) {
      const old = live[0];
      old.classList.add('is-old');
      setTimeout(() => old.remove(), calm() ? 0 : 450);
    }
    react($('.final__cat'), 'is-purring', 1900);
    renderPawCount();
  });

  /* ---------------------------------------------------------
     Главные герои: погладить, поцеловать, обнять, похвалить
     --------------------------------------------------------- */
  const FX_ICON = { pet: 'i-paw', kiss: 'i-kiss', praise: 'i-star', hug: 'i-heart' };
  const REACT_CLASS = { pet: 'is-pet', kiss: 'is-kissed', praise: 'is-praised', hug: 'is-hugged' };
  const heroes = {};
  $$('.hcard').forEach((card) => {
    const person = card.dataset.person;
    heroes[person] = { card, counts: {}, said: null, acts: $$('.chip', card).map((c) => c.dataset.act) };
    heroes[person].acts.forEach((a) => { heroes[person].counts[a] = 0; });
  });
  let bothCount = 0;
  let bothSaid = null;

  function burst(card, act, n = 6) {
    if (calm()) return;
    const top = $('.hcard__top', card);
    const mono = $('.mono', card);
    if ($$('.fx', card).length > 12) return;
    const cr = card.getBoundingClientRect();
    const mr = mono.getBoundingClientRect();
    for (let i = 0; i < n; i += 1) {
      const f = document.createElement('span');
      f.className = 'fx';
      f.innerHTML = `<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><use href="#${FX_ICON[act]}"/></svg>`;
      f.style.left = `${mr.left - cr.left + mr.width / 2 - 11 + (Math.random() - .5) * 50}px`;
      f.style.top = `${mr.top - cr.top + mr.height / 3}px`;
      f.style.setProperty('--dx', `${(Math.random() - .5) * 120}px`);
      f.style.setProperty('--r', `${(Math.random() - .5) * 50}deg`);
      f.style.animationDelay = `${i * 70}ms`;
      const done = () => f.remove();
      f.addEventListener('animationend', done, { once: true });
      setTimeout(done, 2000);
      card.appendChild(f);
    }
  }

  function renderHeroes() {
    Object.keys(heroes).forEach((person) => {
      const h = heroes[person];
      const name = person === 'kazzak' ? 'KaZzak' : 'confused';
      $$('.chip', h.card).forEach((c) => c.setAttribute('aria-label', `${t(`act.${c.dataset.act}`)} ${name}`));
      $('.hcard__say', h.card).textContent = h.said ? list(`r.${person}.${h.said.act}`)[h.said.i] : t(`he.${person}.idle`);
      $('.hcard__stats', h.card).textContent = h.acts.map((a) => `${t(`st.${a}`)}: ${h.counts[a]}`).join(' · ');
    });
    $('#bothSay').textContent = bothCount
      ? `${list('r.both')[bothSaid]} ${t('both.count', { n: bothCount })}`
      : t('both.none');
  }

  function doAct(person, act, chip) {
    const h = heroes[person];
    h.counts[act] += 1;
    pick(`r.${person}.${act}`);
    h.said = { act, i: lastPick[`r.${person}.${act}`] };
    react(h.card, REACT_CLASS[act], act === 'kiss' ? 1800 : 1100);
    if (chip) react(chip, 'is-pop', 400);
    burst(h.card, act);
    renderHeroes();
  }

  $$('.hcard').forEach((card) => {
    card.addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (chip) doAct(card.dataset.person, chip.dataset.act, chip);
    });
  });

  $('#hugBoth').addEventListener('click', () => {
    bothCount += 1;
    pick('r.both');
    bothSaid = lastPick['r.both'];
    Object.keys(heroes).forEach((person) => {
      const h = heroes[person];
      if ('hug' in h.counts) h.counts.hug += 1;
      react(h.card, 'is-hugged', 1100);
      burst(h.card, 'hug', 5);
    });
    renderHeroes();
  });

  /* ---------------------------------------------------------
     Старт
     --------------------------------------------------------- */
  applyLang(lang, false);
})();
