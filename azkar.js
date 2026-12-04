// =============================================
// الهدى — قسم الأذكار (شكل جديد)
// شبكة فئات + شاشة قراءة كاملة بضغطة على الشاشة
// =============================================
(function () {
  'use strict';

  const STORAGE_KEY = 'alhoda-azkar-progress';

  function $(id) { return document.getElementById(id); }

  function readMap() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {}; } catch (e) { return {}; }
  }

  function writeMap(map) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
    try { azkarProgressMap = map; } catch (e) {}
  }

  function remainingOf(itemId, item) {
    const map = readMap();
    return map[itemId] === undefined ? item.count : map[itemId];
  }

  function categoryStats(catKey) {
    const cat = azkarDatabase[catKey];
    if (!cat) return { done: 0, total: 0, percent: 0 };
    let done = 0;
    cat.items.forEach((item, i) => {
      if (remainingOf(`${catKey}_${i}`, item) === 0) done++;
    });
    const total = cat.items.length;
    return { done: done, total: total, percent: total ? Math.round((done / total) * 100) : 0 };
  }

  function totalZekrCount(catKey) {
    const cat = azkarDatabase[catKey];
    if (!cat) return 0;
    return cat.items.reduce((sum, item) => sum + (item.count || 1), 0);
  }

  // ---------- شاشة الفئات ----------
  window.showAzkarCategories = function () {
    const catsContainer = $('azkar-categories-container');
    const detailContainer = $('azkar-detail-container');
    if (!catsContainer || !detailContainer) return;

    closeReader();
    catsContainer.style.display = 'grid';
    detailContainer.style.display = 'none';
    catsContainer.innerHTML = '';

    // بطاقة "أذكار اليوم" (الصباح / المساء / النوم)
    const dayKeys = ['morning', 'evening', 'sleep'].filter((k) => azkarDatabase[k]);
    let dayDone = 0;
    dayKeys.forEach((k) => { if (categoryStats(k).percent === 100) dayDone++; });

    const today = document.createElement('div');
    today.className = 'azkar-today-card';
    today.innerHTML = `
      <div class="azkar-today-head">
        <span class="azkar-today-count">${dayDone} من ${dayKeys.length}</span>
        <span class="azkar-today-title">أذكار اليوم</span>
      </div>
      <div class="azkar-today-row"></div>
    `;
    const todayRow = today.querySelector('.azkar-today-row');
    dayKeys.forEach((key) => {
      const cat = azkarDatabase[key];
      const stats = categoryStats(key);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'azkar-today-item';
      btn.innerHTML = `
        <span class="azkar-today-ring" style="--p:${stats.percent}">
          <span class="azkar-today-ico">${cat.icon}</span>
        </span>
        <span class="azkar-today-lbl">${cat.title.replace('أذكار ', '')}</span>
      `;
      btn.addEventListener('click', () => openAzkarCategory(key));
      todayRow.appendChild(btn);
    });
    catsContainer.appendChild(today);

    // زر تصفير كل الأذكار (ضغطة تانية للتأكيد)
    const resetAllBtn = document.createElement('button');
    resetAllBtn.className = 'azkar-reset-all';
    resetAllBtn.id = 'azkar-reset-all';
    resetAllBtn.type = 'button';
    resetAllBtn.innerHTML = '[[i:reset]] تصفير كل الأذكار';
    let resetAllArmed = false;
    let resetAllTimer = null;
    resetAllBtn.addEventListener('click', () => {
      if (!resetAllArmed) {
        resetAllArmed = true;
        resetAllBtn.classList.add('armed');
        resetAllBtn.textContent = 'متأكد؟ دوس تاني للتصفير';
        clearTimeout(resetAllTimer);
        resetAllTimer = setTimeout(() => {
          resetAllArmed = false;
          resetAllBtn.classList.remove('armed');
          resetAllBtn.innerHTML = '[[i:reset]] تصفير كل الأذكار';
        }, 3500);
        return;
      }
      clearTimeout(resetAllTimer);
      resetAllArmed = false;
      writeMap({});
      if (typeof triggerVibration === 'function') triggerVibration(40);
      showAzkarCategories();
    });
    catsContainer.appendChild(resetAllBtn);

    Object.entries(azkarDatabase).forEach(([key, cat]) => {
      const stats = categoryStats(key);
      const card = document.createElement('button');
      card.className = 'azkar-card';
      card.innerHTML = `
        <span class="azkar-card-icon">${cat.icon}</span>
        <span class="azkar-card-title">${cat.title}</span>
        <span class="azkar-card-bar"><span style="width:${stats.percent}%"></span></span>
      `;
      card.addEventListener('click', () => openAzkarCategory(key));
      catsContainer.appendChild(card);
    });
  };

  // ---------- شاشة القراءة ----------
  let readerCategory = null;
  let readerIndex = 0;
  let isAnimating = false;

  function ensureReader() {
    let overlay = $('azkar-reader');
    if (overlay) return overlay;
    overlay = document.createElement('div');
    overlay.id = 'azkar-reader';
    overlay.className = 'azkar-reader';
    overlay.innerHTML = `
      <div class="azkar-reader-top">
        <button class="azkar-reader-back" onclick="closeAzkarReader()" aria-label="رجوع">[[i:arrow-right]]</button>
        <div class="azkar-reader-title" id="azkar-reader-title">أذكار</div>
        <div class="azkar-reader-counter" id="azkar-reader-counter">١ من ١</div>
      </div>
      <div class="azkar-reader-progress"><span id="azkar-reader-progress-fill"></span></div>
      <div class="azkar-reader-body" id="azkar-reader-body">
        <div class="azkar-reader-card" id="azkar-reader-card">
          <div class="azkar-reader-text" id="azkar-reader-text"></div>
          <div class="azkar-reader-fadl" id="azkar-reader-fadl"></div>
        </div>
        <div class="azkar-reader-done" id="azkar-reader-done">
          <div class="azkar-done-emoji">[[i:check]]</div>
          <div class="azkar-done-title">خلصت الأذكار</div>
          <div class="azkar-done-sub">تقبّل الله [[i:heart]]</div>
          <button class="azkar-done-btn" onclick="resetAzkarCategory()">[[i:reset]] ابدأ من جديد</button>
        </div>
      </div>
      <div class="azkar-reader-bottom">
        <div class="azkar-tap-row">
          <button class="azkar-reset-btn" id="azkar-reset-one" type="button" aria-label="تصفير عداد هذا الذكر">[[i:reset]]<span>تصفير</span></button>
          <div class="azkar-tap-circle" id="azkar-tap-circle" role="button" aria-label="سبّح">
            <span id="azkar-tap-count">1</span>
          </div>
          <button class="azkar-reset-btn" id="azkar-reset-cat" type="button" aria-label="تصفير كل أذكار الفئة">[[i:reset]]<span>الكل</span></button>
        </div>
        <div class="azkar-next-line" id="azkar-next-line"></div>
      </div>
      <div class="azkar-toast" id="azkar-toast"></div>
    `;
    document.body.appendChild(overlay);

    const resetOneBtn = overlay.querySelector('#azkar-reset-one');
    if (resetOneBtn) resetOneBtn.addEventListener('click', (e) => { e.stopPropagation(); resetCurrentZekr(); });
    const resetCatBtn = overlay.querySelector('#azkar-reset-cat');
    if (resetCatBtn) resetCatBtn.addEventListener('click', (e) => { e.stopPropagation(); armResetCategory(); });

    const body = overlay.querySelector('#azkar-reader-body');
    let touchStartX = null;
    let tapBlockedUntil = 0;
    body.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
    body.addEventListener('touchend', (e) => {
      if (touchStartX === null) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      touchStartX = null;
      if (Math.abs(dx) < 60) return;
      tapBlockedUntil = Date.now() + 500;
      if (dx < 0) goNext(); else goPrev();
    }, { passive: true });

    // منع قائمة النسخ/البحث بتاعة المتصفح (شكل جوجل) جوه شاشة الأذكار
    const blockSelection = (e) => { e.preventDefault(); };
    overlay.addEventListener('contextmenu', blockSelection);
    overlay.addEventListener('selectstart', blockSelection);
    overlay.addEventListener('dragstart', blockSelection);

    // أي دوسة في أي حتة على الشاشة تتحسب تسبيحة
    overlay.addEventListener('click', (e) => {
      if (e.target.closest('button, a, input, select, textarea')) return;
      if (Date.now() < tapBlockedUntil) return;
      azkarTap();
    });
    return overlay;
  }

  function openAzkarCategory(catKey) {
    readerCategory = catKey;
    const cat = azkarDatabase[catKey];
    if (!cat) return;

    // ابدأ من أول ذكر لسه ما خلصش
    readerIndex = 0;
    const map = readMap();
    for (let i = 0; i < cat.items.length; i++) {
      if (map[`${catKey}_${i}`] !== 0) { readerIndex = i; break; }
      if (i === cat.items.length - 1) readerIndex = 0;
    }

    const overlay = ensureReader();
    overlay.classList.add('open');
    document.body.classList.add('azkar-reader-open');
    const title = $('azkar-reader-title');
    if (title) title.textContent = cat.title;
    renderReader();
  }

  window.closeAzkarReader = closeReader;

  function closeReader() {
    const overlay = $('azkar-reader');
    const wasOpen = !!(overlay && overlay.classList.contains('open'));
    if (overlay) overlay.classList.remove('open');
    document.body.classList.remove('azkar-reader-open');
    if (wasOpen) {
      disarmResetCat();
      try { window.showAzkarCategories(); } catch (e) {}
    }
  }

  window.resetAzkarCategory = function () {
    if (!readerCategory) return;
    const map = readMap();
    azkarDatabase[readerCategory].items.forEach((item, i) => { map[`${readerCategory}_${i}`] = item.count; });
    writeMap(map);
    readerIndex = 0;
    renderReader();
    showAzkarCategories();
    openAzkarCategory(readerCategory);
  };

  // ---------- التصفير (إعادة العدادات لتبدأ من جديد) ----------
  let azkarToastTimer = null;
  function flashAzkarToast(msg) {
    const t = $('azkar-toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(azkarToastTimer);
    azkarToastTimer = setTimeout(() => t.classList.remove('show'), 1500);
  }

  function resetCurrentZekr() {
    if (!readerCategory) return;
    const item = currentItem();
    if (!item) return;
    const map = readMap();
    map[`${readerCategory}_${readerIndex}`] = item.count;
    writeMap(map);
    if (typeof triggerVibration === 'function') triggerVibration(40);
    renderReader();
    flashAzkarToast('تم تصفير العداد');
  }

  let resetCatArmed = false;
  let resetCatTimer = null;
  function disarmResetCat() {
    resetCatArmed = false;
    clearTimeout(resetCatTimer);
    const btn = $('azkar-reset-cat');
    if (btn) {
      btn.classList.remove('armed');
      btn.innerHTML = '[[i:reset]]<span>الكل</span>';
    }
  }

  function armResetCategory() {
    const btn = $('azkar-reset-cat');
    if (!resetCatArmed) {
      resetCatArmed = true;
      if (btn) {
        btn.classList.add('armed');
        btn.innerHTML = '[[i:reset]]<span>متأكد؟</span>';
      }
      clearTimeout(resetCatTimer);
      resetCatTimer = setTimeout(disarmResetCat, 3500);
      return;
    }
    disarmResetCat();
    if (!readerCategory) return;
    const map = readMap();
    azkarDatabase[readerCategory].items.forEach((item, i) => { map[`${readerCategory}_${i}`] = item.count; });
    writeMap(map);
    readerIndex = 0;
    if (typeof triggerVibration === 'function') triggerVibration(40);
    renderReader();
    flashAzkarToast('تم تصفير كل أذكار الفئة');
  }

  function currentItem() {
    if (!readerCategory) return null;
    const cat = azkarDatabase[readerCategory];
    if (!cat) return null;
    return cat.items[readerIndex] || null;
  }

  function renderReader() {
    if (!readerCategory) return;
    const cat = azkarDatabase[readerCategory];
    const item = currentItem();
    const total = cat.items.length;
    const stats = categoryStats(readerCategory);

    const counterEl = $('azkar-reader-counter');
    if (counterEl) counterEl.textContent = `${readerIndex + 1} من ${total}`;
    const fill = $('azkar-reader-progress-fill');
    if (fill) fill.style.width = `${stats.percent}%`;

    const doneBox = $('azkar-reader-done');
    const cardBox = $('azkar-reader-card');
    const bottom = document.querySelector('.azkar-reader-bottom');

    const allDone = cat.items.every((it, i) => remainingOf(`${readerCategory}_${i}`, it) === 0);

    if (!item || allDone) {
      if (doneBox) doneBox.classList.add('show');
      if (cardBox) cardBox.style.display = 'none';
      if (bottom) bottom.style.display = 'none';
      return;
    }

    if (doneBox) doneBox.classList.remove('show');
    if (cardBox) cardBox.style.display = 'block';
    if (bottom) bottom.style.display = 'flex';

    const textEl = $('azkar-reader-text');
    if (textEl) textEl.textContent = item.text;
    const fadlEl = $('azkar-reader-fadl');
    if (fadlEl) {
      fadlEl.textContent = item.fadhyl ? ` ${item.fadhyl}` : '';
      fadlEl.style.display = item.fadhyl ? 'block' : 'none';
    }

    const countEl = $('azkar-tap-count');
    const remaining = remainingOf(`${readerCategory}_${readerIndex}`, item);
    if (countEl) countEl.textContent = remaining;
    const circle = $('azkar-tap-circle');
    if (circle) circle.classList.toggle('done', remaining === 0);

    const nextEl = $('azkar-next-line');
    if (nextEl) {
      const next = cat.items[readerIndex + 1];
      nextEl.textContent = next ? `التالي: ${next.text.slice(0, 70)}…` : 'آخر ذكر في الفئة';
    }
  }

  function animateSwap(direction, cb) {
    const card = $('azkar-reader-card');
    if (!card) { cb(); return; }
    card.classList.add(direction === 'next' ? 'flip-out-next' : 'flip-out-prev');
    setTimeout(() => {
      cb();
      card.classList.remove('flip-out-next', 'flip-out-prev');
      card.classList.add(direction === 'next' ? 'flip-in-next' : 'flip-in-prev');
      setTimeout(() => card.classList.remove('flip-in-next', 'flip-in-prev'), 220);
    }, 170);
  }

  window.azkarTap = function (event) {
    if (!readerCategory || isAnimating) return;
    const item = currentItem();
    if (!item) return;
    const itemId = `${readerCategory}_${readerIndex}`;
    const map = readMap();
    const current = map[itemId] === undefined ? item.count : map[itemId];
    if (current <= 0) {
      // خلص الذكر ده: انتقل للي بعده
      goNext();
      return;
    }
    if (typeof triggerVibration === 'function') triggerVibration(70);
    map[itemId] = current - 1;
    writeMap(map);

    const countEl = $('azkar-tap-count');
    if (countEl) countEl.textContent = current - 1;
    const circle = $('azkar-tap-circle');
    if (circle) {
      circle.classList.add('pulse');
      setTimeout(() => circle.classList.remove('pulse'), 160);
    }
    const fill = $('azkar-reader-progress-fill');
    if (fill) fill.style.width = `${categoryStats(readerCategory).percent}%`;

    if (current - 1 === 0) {
      setTimeout(() => goNext(), 320);
    }
  };

  function goNext() {
    if (isAnimating) return;
    const cat = azkarDatabase[readerCategory];
    if (!cat) return;
    if (readerIndex >= cat.items.length - 1) {
      renderReader();
      return;
    }
    isAnimating = true;
    animateSwap('next', () => {
      readerIndex++;
      renderReader();
      isAnimating = false;
    });
  }

  function goPrev() {
    if (isAnimating || !readerCategory) return;
    if (readerIndex <= 0) return;
    isAnimating = true;
    animateSwap('prev', () => {
      readerIndex--;
      renderReader();
      isAnimating = false;
    });
  }

  // توافق مع الدوال القديمة اللي بينادي عليها باقي الكود
  window.openAzkarCategory = openAzkarCategory;
  window.renderAzkarList = function (catKey) {
    if (catKey && catKey !== readerCategory) readerCategory = catKey;
    renderReader();
  };
  window.updateAzkarProgress = function () {};
  window.decrementZkr = function (itemId) {
    if (!itemId) return;
    const parts = itemId.split('_');
    const catKey = parts[0];
    const idx = parseInt(parts[1], 10);
    readerCategory = catKey;
    readerIndex = idx;
    azkarTap();
  };
  window.resetZkrCount = function (itemId, maxCount, catKey) {
    const map = readMap();
    map[itemId] = maxCount;
    writeMap(map);
    if (readerCategory === catKey) renderReader();
    else showAzkarCategories();
  };

  // إغلاق بالزر Esc على الكمبيوتر
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeReader();
  });
})();
