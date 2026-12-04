// =============================================
// الهدى — إضافات: القصص (أدعية وأحاديث)، اختصارات الرئيسية، شاشة المزيد
// كل النصوص من مصادر مسماة داخل البطاقة نفسها
// =============================================
(function () {
  'use strict';

  function $(id) { return document.getElementById(id); }
  function el(tag, cls, html) {
    var d = document.createElement(tag);
    if (cls) d.className = cls;
    if (html !== undefined) d.innerHTML = html;
    return d;
  }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  // ---------------------------------------------------------
  // 1) محتوى القصص: أدعية وأحاديث بمصادرها
  // ---------------------------------------------------------
  var STORIES = [
    {
      key: 'dua',
      title: 'أدعية',
      icon: '[[i:hands]]',
      slides: [
        { text: 'لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ', note: 'دعاء الكرب — رواه البخاري (٦٣٤٥) ومسلم (٢٧٣٠)' },
        { text: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى', note: 'رواه مسلم (٢٧٢١)' },
        { text: 'اللَّهُمَّ أَصْلِحْ لِي دِينِي الَّذِي هُوَ عِصْمَةُ أَمْرِي، وَأَصْلِحْ لِي دُنْيَايَ الَّتِي فِيهَا مَعَاشِي، وَأَصْلِحْ لِي آخِرَتِي الَّتِي فِيهَا مَعَادِي، وَاجْعَلِ الْحَيَاةَ زِيَادَةً لِي فِي كُلِّ خَيْرٍ، وَاجْعَلِ الْمَوْتَ رَاحَةً لِي مِنْ كُلِّ شَرٍّ', note: 'رواه مسلم (٢٧٢٠)' },
        { text: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ زَوَالِ نِعْمَتِكَ، وَتَحَوُّلِ عَافِيَتِكَ، وَفُجَاءَةِ نِقْمَتِكَ، وَجَمِيعِ سَخَطِكَ', note: 'رواه مسلم (٢٧٣٩)' },
        { text: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا', note: 'رواه ابن ماجه (٩٢٥) وصحّحه الألباني' },
        { text: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ', note: 'سورة البقرة، الآية ٢٠١' }
      ]
    },
    {
      key: 'hadith',
      title: 'أحاديث',
      icon: '[[i:scroll]]',
      slides: [
        { text: 'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى', note: 'رواه البخاري (١)' },
        { text: 'مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ، وَمَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيُكْرِمْ جَارَهُ', note: 'رواه البخاري (٦٠١٨)' },
        { text: 'لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ', note: 'رواه البخاري (١٣) ومسلم (٤٥)' },
        { text: 'مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ', note: 'رواه مسلم (٢٦٩٩)' },
        { text: 'اتَّقِ اللَّهَ حَيْثُمَا كُنْتَ، وَأَتْبِعِ السَّيِّئَةَ الْحَسَنَةَ تَمْحُهَا، وَخَالِقِ النَّاسَ بِخُلُقٍ حَسَنٍ', note: 'رواه الترمذي (١٩٨٧) وحسّنه' }
      ]
    },
    {
      key: 'ruqya',
      title: 'الرقية',
      icon: '[[i:leaf]]',
      slides: [
        { text: 'بِسْمِ اللَّهِ أَرْقِيكَ مِنْ كُلِّ شَيْءٍ يُؤْذِيكَ، وَمِنْ شَرِّ كُلِّ نَفْسٍ أَوْ عَيْنِ حَاسِدٍ، اللَّهُ يَشْفِيكَ، بِسْمِ اللَّهِ أَرْقِيكَ', note: 'رواه مسلم (٢١٨٦)' },
        { text: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّةِ مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ', note: 'رواه البخاري (٣٣٧١)' },
        { text: 'اللَّهُمَّ رَبَّ النَّاسِ، أَذْهِبِ الْبَاسَ، اشْفِ أَنْتَ الشَّافِي، لَا شَافِيَ إِلَّا أَنْتَ', note: 'رواه البخاري (٥٦٧٥)' }
      ]
    }
  ];

  // ---------------------------------------------------------
  // 2) شريط القصص في أعلى الرئيسية
  // ---------------------------------------------------------
  function buildStories() {
    var host = $('view-home');
    if (!host || $('home-stories')) return;

    var wrap = el('div', 'home-stories');
    wrap.id = 'home-stories';

    var head = el('div', 'home-stories-head', '<span class="home-stories-title">قصص اليوم</span><span class="home-stories-hint">اضغط للقراءة</span>');
    wrap.appendChild(head);

    var row = el('div', 'home-stories-row');
    STORIES.forEach(function (st, i) {
      var b = el('button', 'story-item');
      b.type = 'button';
      b.innerHTML = '<span class="story-ring"><span class="story-ico">' + st.icon + '</span></span><span class="story-lbl">' + esc(st.title) + '</span>';
      b.addEventListener('click', function () { openStories(i); });
      row.appendChild(b);
    });
    wrap.appendChild(row);
    host.insertBefore(wrap, host.firstChild);
  }

  // ---------------------------------------------------------
  // 3) شاشة القصص (ملء الشاشة، swipe + ضغط)
  // ---------------------------------------------------------
  var storyState = { idx: 0, slide: 0, timer: null, paused: false };

  function ensureStoryViewer() {
    var v = $('story-viewer');
    if (v) return v;
    v = el('div', 'story-viewer');
    v.id = 'story-viewer';
    v.innerHTML = '' +
      '<div class="story-bars" id="story-bars"></div>' +
      '<div class="story-top">' +
        '<span class="story-src" id="story-src"></span>' +
        '<button class="story-close" type="button" aria-label="إغلاق" id="story-close">[[i:x]]</button>' +
      '</div>' +
      '<div class="story-body" id="story-body">' +
        '<div class="story-text" id="story-text"></div>' +
        '<div class="story-note" id="story-note"></div>' +
      '</div>' +
      '<div class="story-foot">' +
        '<button class="story-nav" type="button" id="story-prev">‹</button>' +
        '<span class="story-pos" id="story-pos"></span>' +
        '<button class="story-nav" type="button" id="story-next">›</button>' +
      '</div>';
    document.body.appendChild(v);

    v.querySelector('#story-close').addEventListener('click', closeStories);
    v.querySelector('#story-prev').addEventListener('click', function () { stepStory(-1); });
    v.querySelector('#story-next').addEventListener('click', function () { stepStory(1); });

    // ضغط على يمين/يسار الشاشة للتنقل
    v.querySelector('#story-body').addEventListener('click', function (e) {
      var r = v.getBoundingClientRect();
      var x = e.clientX - r.left;
      if (x < r.width / 2) stepStory(-1); else stepStory(1);
    });

    var touchX = null;
    v.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
    v.addEventListener('touchend', function (e) {
      if (touchX === null) return;
      var dx = e.changedTouches[0].clientX - touchX;
      touchX = null;
      if (Math.abs(dx) < 50) return;
      stepStory(dx < 0 ? 1 : -1);
    }, { passive: true });

    return v;
  }

  function openStories(idx) {
    storyState.idx = idx;
    storyState.slide = 0;
    var v = ensureStoryViewer();
    v.classList.add('open');
    document.body.classList.add('story-open');
    renderStory();
  }

  function closeStories() {
    var v = $('story-viewer');
    if (v) v.classList.remove('open');
    document.body.classList.remove('story-open');
    clearTimeout(storyState.timer);
  }

  function stepStory(dir) {
    var st = STORIES[storyState.idx];
    if (!st) return;
    var next = storyState.slide + dir;
    if (next < 0) {
      if (storyState.idx > 0) { storyState.idx--; storyState.slide = STORIES[storyState.idx].slides.length - 1; }
      else { storyState.slide = 0; }
    } else if (next >= st.slides.length) {
      if (storyState.idx < STORIES.length - 1) { storyState.idx++; storyState.slide = 0; }
      else { closeStories(); return; }
    } else {
      storyState.slide = next;
    }
    renderStory();
  }

  function renderStory() {
    var st = STORIES[storyState.idx];
    if (!st) return;
    var slide = st.slides[storyState.slide];

    var bars = $('story-bars');
    bars.innerHTML = '';
    st.slides.forEach(function (_, i) {
      var b = el('span', 'story-bar' + (i < storyState.slide ? ' done' : (i === storyState.slide ? ' active' : '')));
      bars.appendChild(b);
    });

    $('story-src').textContent = st.title;
    $('story-text').textContent = slide.text;
    $('story-note').textContent = slide.note || '';
    $('story-pos').textContent = (storyState.slide + 1) + ' من ' + st.slides.length;

    clearTimeout(storyState.timer);
    storyState.timer = setTimeout(function () { stepStory(1); }, 14000);
  }

  // ---------------------------------------------------------
  // 4) اختصارات الرئيسية
  // ---------------------------------------------------------
  var SHORTCUTS = [
    { label: 'المسبحة', icon: '[[i:tasbeeh]]', action: function () { showSection('tasbeeh'); } },
    { label: 'كيف تشعر؟', icon: '[[i:smile]]', action: function () { openMoodSheet(); } },
    { label: 'أذكار المسلم', icon: '[[i:moon]]', action: function () { showSection('azkar'); } },
    { label: 'القرآن', icon: '[[i:book]]', action: function () { showSection('quran'); } },
    { label: 'القبلة', icon: '[[i:compass]]', action: function () { showSection('qibla'); } }
  ];

  function buildShortcuts() {
    var host = $('view-home');
    if (!host || $('home-shortcuts')) return;
    var wrap = el('div', 'home-shortcuts');
    wrap.id = 'home-shortcuts';
    wrap.appendChild(el('div', 'home-shortcuts-head', '<span class="home-shortcuts-title">اختصارات</span>'));
    var row = el('div', 'home-shortcuts-row');
    SHORTCUTS.forEach(function (s) {
      var b = el('button', 'shortcut-item');
      b.type = 'button';
      b.innerHTML = '<span class="shortcut-ico">' + s.icon + '</span><span class="shortcut-lbl">' + esc(s.label) + '</span>';
      b.addEventListener('click', s.action);
      row.appendChild(b);
    });
    wrap.appendChild(row);
    var stories = $('home-stories');
    if (stories && stories.nextSibling) host.insertBefore(wrap, stories.nextSibling);
    else host.insertBefore(wrap, host.firstChild);
  }

  // ---------------------------------------------------------
  // 5) كيف تشعر؟ — دعاء بحسب الحال
  // ---------------------------------------------------------
  var MOODS = [
    { label: 'حزين', dua: 'اللَّهُمَّ إِنِّي عَبْدُكَ، ابْنُ عَبْدِكَ، ابْنُ أَمَتِكَ، نَاصِيَتِي بِيَدِكَ، مَاضٍ فِيَّ حُكْمُكَ، عَدْلٌ فِيَّ قَضَاؤُكَ، أَسْأَلُكَ بِكُلِّ اسْمٍ هُوَ لَكَ، سَمَّيْتَ بِهِ نَفْسَكَ، أَوْ أَنْزَلْتَهُ فِي كِتَابِكَ، أَوْ عَلَّمْتَهُ أَحَدًا مِنْ خَلْقِكَ، أَوِ اسْتَأْثَرْتَ بِهِ فِي عِلْمِ الْغَيْبِ عِنْدَكَ، أَنْ تَجْعَلَ الْقُرْآنَ رَبِيعَ قَلْبِي، وَنُورَ صَدْرِي، وَجَلَاءَ حُزْنِي، وَذَهَابَ هَمِّي', src: 'رواه أحمد (٣٧١٢) وصحّحه الألباني' },
    { label: 'خايف', dua: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ', src: 'سورة آل عمران، الآية ١٧٣' },
    { label: 'محتاج رزق', dua: 'اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ', src: 'رواه الترمذي (٣٥٦٣) وحسّنه' },
    { label: 'متعب', dua: 'اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ', src: 'رواه أبو داود (١٥٢٢) وصحّحه الألباني' },
    { label: 'قلق', dua: 'لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ', src: 'رواه البخاري (٦٣٤٥) ومسلم (٢٧٣٠)' },
    { label: 'ممتن', dua: 'اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ', src: 'رواه أبو داود (١٥٢٢)' }
  ];

  function ensureSheet(id, title) {
    var s = $(id);
    if (s) return s;
    s = el('div', 'xsheet');
    s.id = id;
    s.innerHTML = '<div class="xsheet-card">' +
      '<div class="xsheet-head"><span>' + title + '</span><button class="xsheet-close" type="button">[[i:x]]</button></div>' +
      '<div class="xsheet-body"></div></div>';
    document.body.appendChild(s);
    s.addEventListener('click', function (e) { if (e.target === s) closeSheet(id); });
    s.querySelector('.xsheet-close').addEventListener('click', function () { closeSheet(id); });
    return s;
  }
  function openSheet(id) { var s = $(id); if (s) { s.classList.add('open'); document.body.classList.add('story-open'); } }
  function closeSheet(id) { var s = $(id); if (s) { s.classList.remove('open'); document.body.classList.remove('story-open'); } }

  function openMoodSheet() {
    var s = ensureSheet('mood-sheet', 'كيف تشعر الآن؟');
    var body = s.querySelector('.xsheet-body');
    body.innerHTML = '<div class="mood-chips"></div><div class="mood-result" id="mood-result"></div>';
    var chips = body.querySelector('.mood-chips');
    MOODS.forEach(function (m) {
      var b = el('button', 'mood-chip', esc(m.label));
      b.type = 'button';
      b.addEventListener('click', function () {
        Array.prototype.forEach.call(chips.children, function (c) { c.classList.remove('active'); });
        b.classList.add('active');
        body.querySelector('#mood-result').innerHTML = '<div class="mood-dua">' + esc(m.dua) + '</div><div class="mood-src">' + esc(m.src) + '</div>';
      });
      chips.appendChild(b);
    });
    openSheet('mood-sheet');
  }

  // ---------------------------------------------------------
  // 6) الرقية الشرعية
  // ---------------------------------------------------------
  var RUQYA = [
    { t: 'سورة الفاتحة', s: 'تُقرأ كاملة — وهي أعظم رقية (رواه البخاري ٥٠٠٧ في قصة الصحابي الذي رقى بالفاتحة)' },
    { t: 'آية الكرسي', s: 'سورة البقرة، الآية ٢٥٥' },
    { t: 'آخر آيتين من سورة البقرة', s: 'سورة البقرة، الآيتان ٢٨٥ و٢٨٦' },
    { t: 'سورتا الفلق والناس', s: 'المعوذتان — يُقرآن ثلاثًا مع الإخلاص (رواه أبو داود ١٥٢٣)' },
    { t: 'دعاء الرقية', s: 'بِسْمِ اللَّهِ أَرْقِيكَ مِنْ كُلِّ شَيْءٍ يُؤْذِيكَ، وَمِنْ شَرِّ كُلِّ نَفْسٍ أَوْ عَيْنٍ حَاسِدٍ، اللَّهُ يَشْفِيكَ، بِسْمِ اللَّهِ أَرْقِيكَ — رواه مسلم (٢١٨٦)' }
  ];

  function openRuqya() {
    var s = ensureSheet('ruqya-sheet', 'الرقية الشرعية');
    var body = s.querySelector('.xsheet-body');
    body.innerHTML = '';
    RUQYA.forEach(function (r) {
      var d = el('div', 'ruqya-item');
      d.innerHTML = '<div class="ruqya-title">' + esc(r.t) + '</div><div class="ruqya-src">' + esc(r.s) + '</div>';
      body.appendChild(d);
    });
    var note = el('div', 'ruqya-foot', 'اقرأها على نفسك أو على من ترقي، واجعلها بيقين وتوكل على الله.');
    body.appendChild(note);
    openSheet('ruqya-sheet');
  }

  // ---------------------------------------------------------
  // 7) متعقب العادات (يُحفظ لكل يوم)
  // ---------------------------------------------------------
  var HABITS = ['ورد القرآن', 'أذكار الصباح', 'أذكار المساء', 'الصلاة على النبي ﷺ', 'استغفار ١٠٠ مرة'];
  var HABIT_KEY = 'alhoda-habits';

  function todayKey() {
    var d = new Date();
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  }
  function readHabits() {
    try { return JSON.parse(localStorage.getItem(HABIT_KEY) || '{}') || {}; } catch (e) { return {}; }
  }
  function openHabits() {
    var s = ensureSheet('habits-sheet', 'متعقب العادات');
    var body = s.querySelector('.xsheet-body');
    var all = readHabits();
    var today = all[todayKey()] || {};
    body.innerHTML = '<div class="habit-date">' + new Date().toLocaleDateString('ar-EG') + '</div>';
    HABITS.forEach(function (h, i) {
      var row = el('button', 'habit-row' + (today[i] ? ' done' : ''));
      row.type = 'button';
      row.innerHTML = '<span class="habit-check">' + (today[i] ? '[[i:check]]' : '') + '</span><span class="habit-lbl">' + esc(h) + '</span>';
      row.addEventListener('click', function () {
        var a = readHabits();
        var t = a[todayKey()] || {};
        t[i] = !t[i];
        a[todayKey()] = t;
        localStorage.setItem(HABIT_KEY, JSON.stringify(a));
        row.classList.toggle('done', !!t[i]);
        row.querySelector('.habit-check').innerHTML = t[i] ? ICO.check : '';
      });
      body.appendChild(row);
    });
    openSheet('habits-sheet');
  }

  // ---------------------------------------------------------
  // 8) الإعدادات
  // ---------------------------------------------------------
  function openSettings() {
    var s = ensureSheet('settings-sheet', 'الإعدادات');
    var body = s.querySelector('.xsheet-body');
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    body.innerHTML = '' +
      '<div class="set-row"><span class="set-lbl">الوضع الليلي</span><button class="set-btn" id="set-theme">' + (isDark ? 'مفعّل' : 'مغلق') + '</button></div>' +
      '<div class="set-row"><span class="set-lbl">إشعارات الذكر والدعاء</span><button class="set-btn" id="set-notif">تفعيل</button></div>' +
      '<div class="set-note">الهدى — نسخة الويب. تُحفظ إعداداتك على جهازك.</div>';
    body.querySelector('#set-theme').addEventListener('click', function () {
      if (typeof toggleTheme === 'function') toggleTheme();
      else {
        var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        try { localStorage.setItem('theme', next); } catch (e) {}
      }
      var d = document.documentElement.getAttribute('data-theme') === 'dark';
      body.querySelector('#set-theme').textContent = d ? 'مفعّل' : 'مغلق';
    });
    body.querySelector('#set-notif').addEventListener('click', function () {
      if (typeof requestNotificationPermission === 'function') requestNotificationPermission();
    });
    openSheet('settings-sheet');
  }

  // ---------------------------------------------------------
  // 9) شاشة المزيد
  // ---------------------------------------------------------
  var MORE_ITEMS = [
    { label: 'الإعدادات', icon: '[[i:gear]]', run: openSettings },
    { label: 'المسبحة', icon: '[[i:tasbeeh]]', run: function () { showSection('tasbeeh'); } },
    { label: 'كيف تشعر؟', icon: '[[i:smile]]', run: openMoodSheet },
    { label: 'أذكار المسلم', icon: '[[i:moon]]', run: function () { showSection('azkar'); } },
    { label: 'متعقب العادات', icon: '[[i:calendar]]', run: openHabits },
    { label: 'اتجاه القبلة', icon: '[[i:compass]]', run: function () { showSection('qibla'); } },
    { label: 'أذكاري', icon: '[[i:home]]', run: function () { showSection('home'); } },
    { label: 'احصائيات', icon: '[[i:chart]]', run: function () { if (typeof openHistory === 'function') openHistory(); } },
    { label: 'الحمد', icon: '[[i:hands]]', run: function () { openTasbeehWith('الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ'); } },
    { label: 'استغفار', icon: '[[i:leaf]]', run: function () { openTasbeehWith('أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ'); } },
    { label: 'الرقية الشرعية', icon: '[[i:shield]]', run: openRuqya },
    { label: 'الأحاديث', icon: '[[i:scroll]]', run: function () { showSection('hadith'); } }
  ];

  function openTasbeehWith(phrase) {
    showSection('tasbeeh');
    var box = $('tasbeeh-select-box');
    if (box) {
      var found = false;
      Array.prototype.forEach.call(box.options, function (o) { if (o.value === phrase) found = true; });
      if (!found) {
        var opt = document.createElement('option');
        opt.value = phrase;
        opt.textContent = phrase;
        box.appendChild(opt);
      }
      box.value = phrase;
      if (typeof changeTasbeehPhrase === 'function') changeTasbeehPhrase();
      else {
        var disp = $('tasbeeh-phrase');
        if (disp) disp.textContent = phrase;
      }
    }
  }

  function buildMoreGrid() {
    var sheet = $('more-sheet');
    if (!sheet) return;
    var grid = sheet.querySelector('.more-sheet-grid');
    if (!grid) return;
    grid.innerHTML = '';
    grid.classList.add('more-grid-new');
    MORE_ITEMS.forEach(function (m) {
      var b = el('button', 'more-tile');
      b.type = 'button';
      b.innerHTML = '<span class="more-tile-ico">' + m.icon + '</span><span class="more-tile-lbl">' + esc(m.label) + '</span>';
      b.addEventListener('click', function () {
        if (typeof closeMoreSheet === 'function') closeMoreSheet();
        setTimeout(function () { m.run(); }, 60);
      });
      grid.appendChild(b);
    });
  }

  // ---------------------------------------------------------
  // 10) تشغيل
  // ---------------------------------------------------------
  function boot() {
    try { buildStories(); } catch (e) {}
    try { buildShortcuts(); } catch (e) {}
    try { buildMoreGrid(); } catch (e) {}
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.openStories = openStories;
  window.closeStories = closeStories;
  window.openMoodSheet = openMoodSheet;
  window.openRuqya = openRuqya;
  window.openHabits = openHabits;
  window.openSettings = openSettings;
})();
