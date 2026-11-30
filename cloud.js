// =============================================
// الهدى — طبقة السحابة
// حساب جوجل + حفظ التقدم لكل حساب + المجتمع أونلاين + سجل النشاط
// =============================================
(function () {
  'use strict';

  const SYNC_KEYS = [
    'alhoda-tasbeeh',
    'alhoda-quran-read',
    'alhoda-quran-goal',
    'alhoda-azkar-progress',
    'alhoda-quran-bookmark',
    'alhoda-theme'
  ];

  let db = null;
  let cloudUser = null;
  let cloudReady = false;
  let unsubPosts = null;
  let unsubGroups = null;
  let unsubGroup = null;
  let unsubDaily = null;

  let pushTimer = null;
  let applyingRemote = false;

  // ---------- أدوات صغيرة ----------
  function $(id) { return document.getElementById(id); }

  function readLocalProgress() {
    const progress = {};
    progress.tasbeeh = parseInt(localStorage.getItem('alhoda-tasbeeh') || '0') || 0;
    progress.quranRead = parseInt(localStorage.getItem('alhoda-quran-read') || '0') || 0;
    progress.quranGoal = parseInt(localStorage.getItem('alhoda-quran-goal') || '5') || 5;
    try { progress.azkar = JSON.parse(localStorage.getItem('alhoda-azkar-progress') || '{}'); } catch (e) { progress.azkar = {}; }
    try { progress.bookmark = JSON.parse(localStorage.getItem('alhoda-quran-bookmark') || 'null'); } catch (e) { progress.bookmark = null; }
    progress.theme = localStorage.getItem('alhoda-theme') || 'dark';
    return progress;
  }

  function applyRemoteProgress(progress) {
    if (!progress) return;
    applyingRemote = true;
    try {
      if (typeof progress.tasbeeh === 'number') localStorage.setItem('alhoda-tasbeeh', String(progress.tasbeeh));
      if (typeof progress.quranRead === 'number') localStorage.setItem('alhoda-quran-read', String(progress.quranRead));
      if (typeof progress.quranGoal === 'number') localStorage.setItem('alhoda-quran-goal', String(progress.quranGoal));
      if (progress.azkar) localStorage.setItem('alhoda-azkar-progress', JSON.stringify(progress.azkar));
      if (progress.bookmark) localStorage.setItem('alhoda-quran-bookmark', JSON.stringify(progress.bookmark));
      if (progress.theme) localStorage.setItem('alhoda-theme', progress.theme);
    } finally {
      applyingRemote = false;
    }
    // إعادة تحميل الشاشات اللي بتعتمد على التقدم
    try { if (typeof initTheme === 'function') initTheme(); } catch (e) {}
    try { if (typeof initProgress === 'function') { tasbeehValue = parseInt(localStorage.getItem('alhoda-tasbeeh') || '0') || 0; quranPagesRead = parseInt(localStorage.getItem('alhoda-quran-read') || '0') || 0; quranGoal = parseInt(localStorage.getItem('alhoda-quran-goal') || '5') || 5; initProgress(); } } catch (e) {}
    try { if (typeof azkarProgressMap !== 'undefined') { azkarProgressMap = JSON.parse(localStorage.getItem('alhoda-azkar-progress') || '{}'); } } catch (e) {}
    try { if (typeof currentAzkarCategory !== 'undefined' && currentAzkarCategory) renderAzkarList(currentAzkarCategory); } catch (e) {}
    try { if (typeof checkBookmarkUI === 'function') checkBookmarkUI(); } catch (e) {}
  }

  function progressTimestamp() {
    return parseInt(localStorage.getItem('alhoda-sync-ts') || '0') || 0;
  }

  function schedulePush() {
    if (!cloudUser || !db || applyingRemote) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(pushProgress, 1200);
  }

  function pushProgress() {
    if (!cloudUser || !db) return Promise.resolve();
    const progress = readLocalProgress();
    localStorage.setItem('alhoda-sync-ts', String(Date.now()));
    return db.collection('users').doc(cloudUser.uid).set({
      name: cloudUser.displayName || '',
      email: cloudUser.email || '',
      photo: cloudUser.photoURL || '',
      progress: progress,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true }).catch((e) => console.warn('progress push failed', e));
  }

  // ---------- اعتراض الحفظ المحلي ----------
  const nativeSetItem = Storage.prototype.setItem;
  Storage.prototype.setItem = function (key, value) {
    nativeSetItem.call(this, key, value);
    if (SYNC_KEYS.indexOf(key) !== -1 && cloudUser && !applyingRemote) schedulePush();
  };

  // ---------- سجل النشاط اليومي ----------
  function todayKey() {
    return new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  }

  const pendingDaily = { tasbeeh: 0, quranPages: 0, azkarCompleted: 0, posts: 0 };
  let dailyTimer = null;

  function bumpDaily(field, amount) {
    if (!cloudUser || !db) return;
    pendingDaily[field] = (pendingDaily[field] || 0) + (amount || 1);
    clearTimeout(dailyTimer);
    dailyTimer = setTimeout(flushDaily, 4000);
  }

  function flushDaily() {
    if (!cloudUser || !db) { Object.keys(pendingDaily).forEach(k => pendingDaily[k] = 0); return; }
    const deltas = {};
    let has = false;
    Object.keys(pendingDaily).forEach((k) => {
      if (pendingDaily[k] > 0) { deltas[k] = firebase.firestore.FieldValue.increment(pendingDaily[k]); has = true; pendingDaily[k] = 0; }
    });
    if (!has) return;
    deltas.updatedAt = firebase.firestore.FieldValue.serverTimestamp();
    db.collection('users').doc(cloudUser.uid).collection('daily').doc(todayKey())
      .set(deltas, { merge: true })
      .catch((e) => console.warn('daily bump failed', e));
  }

  window.addEventListener('beforeunload', () => { if (cloudUser) { flushDaily(); } });

  // ---------- ربط دوال التطبيق بالسجل ----------
  function hookAfter(name, fn) {
    const original = window[name];
    if (typeof original !== 'function') return;
    window[name] = function () {
      const result = original.apply(this, arguments);
      try { fn.apply(this, arguments); } catch (e) {}
      return result;
    };
  }

  function installHooks() {
    hookAfter('countTasbeeh', () => bumpDaily('tasbeeh', 1));
    hookAfter('logQuranPageRead', () => bumpDaily('quranPages', 1));
    hookAfter('decrementZkr', (itemId) => {
      let map = {};
      try { map = azkarProgressMap || {}; } catch (e) { map = {}; }
      if (map[itemId] === 0) bumpDaily('azkarCompleted', 1);
    });
  }

  // ---------- حالة الاتصال ----------
  function setStatus(message, tone) {
    const bar = $('cloud-status-bar');
    if (!bar) return;
    if (!message) { bar.style.display = 'none'; bar.textContent = ''; return; }
    bar.style.display = 'block';
    bar.textContent = message;
    bar.dataset.tone = tone || 'warn';
  }

  // ---------- المجتمع: المنشورات ----------
  function timeAgo(ts) {
    if (!ts) return 'الآن';
    const seconds = Math.floor((Date.now() - ts) / 1000);
    if (seconds < 60) return 'الآن';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `منذ ${minutes} دقيقة`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `منذ ${hours} ساعة`;
    const days = Math.floor(hours / 24);
    if (days < 30) return `منذ ${days} يوم`;
    return new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'long' }).format(new Date(ts));
  }

  function renderPostCard(post) {
    const liked = cloudUser && Array.isArray(post.likedBy) && post.likedBy.indexOf(cloudUser.uid) !== -1;
    const mine = cloudUser && post.uid === cloudUser.uid;
    const card = document.createElement('div');
    card.className = 'post-card';
    const author = post.author || 'مستخدم الهدى';
    card.innerHTML = `
      <div class="post-header">
        <div class="post-avatar">${(author || 'U').charAt(0)}</div>
        <div>
          <div class="post-author">${escapeHtml(author)}</div>
          <div class="post-time">${timeAgo(post.createdAt)}</div>
        </div>
      </div>
      <div class="post-content">${escapeHtml(post.text || '')}</div>
      ${post.image ? `<img src="${post.image}" class="post-image" alt="">` : ''}
      <div class="post-actions">
        <span class="post-like ${liked ? 'liked' : ''}" data-post="${post.id}">${liked ? '❤️' : '🤍'} إعجاب (${post.likeCount || 0})</span>
        ${mine ? `<span class="post-delete" data-delete="${post.id}">🗑️ حذف</span>` : ''}
      </div>
    `;
    const likeEl = card.querySelector('.post-like');
    if (likeEl) likeEl.addEventListener('click', () => toggleLike(post.id, liked));
    const delEl = card.querySelector('.post-delete');
    if (delEl) delEl.addEventListener('click', () => deletePost(post.id));
    return card;
  }

  function escapeHtml(text) {
    return String(text == null ? '' : text)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function listenPosts() {
    if (unsubPosts) { unsubPosts(); unsubPosts = null; }
    if (!db) return;
    unsubPosts = db.collection('posts').orderBy('createdAt', 'desc').limit(30)
      .onSnapshot((snap) => {
        const container = $('community-feed-container');
        if (!container) return;
        container.innerHTML = '';
        if (snap.empty) {
          container.innerHTML = '<div class="empty-state">لا توجد منشورات بعد، كن أول من يشارك فائدة إيمانية!</div>';
          return;
        }
        snap.forEach((doc) => {
          const data = doc.data();
          data.id = doc.id;
          data.createdAt = data.createdAt && data.createdAt.toMillis ? data.createdAt.toMillis() : Date.now();
          container.appendChild(renderPostCard(data));
        });
      }, (err) => {
        console.warn('posts listener error', err);
        const container = $('community-feed-container');
        if (container) container.innerHTML = '<div class="empty-state">تعذر تحميل المنشورات دلوقتي. جرّب تحدّث الصفحة.</div>';
        setStatus('المجتمع أونلاين مش شغال: ' + friendlyError(err), 'warn');
      });
  }

  function toggleLike(postId, liked) {
    if (!requireSignIn()) return;
    const ref = db.collection('posts').doc(postId);
    if (liked) {
      ref.update({
        likedBy: firebase.firestore.FieldValue.arrayRemove(cloudUser.uid),
        likeCount: firebase.firestore.FieldValue.increment(-1)
      }).catch((e) => console.warn(e));
    } else {
      ref.update({
        likedBy: firebase.firestore.FieldValue.arrayUnion(cloudUser.uid),
        likeCount: firebase.firestore.FieldValue.increment(1)
      }).catch((e) => console.warn(e));
    }
  }

  function deletePost(postId) {
    if (!cloudUser) return;
    if (!confirm('تحذف المنشور؟')) return;
    db.collection('posts').doc(postId).delete().catch((e) => alert('تعذر الحذف: ' + friendlyError(e)));
  }

  // ---------- المجتمع: المنشورات (إنشاء) ----------
  window.openCreatePostModal = function () {
    if (!requireSignIn()) return;
    const modal = $('post-modal');
    if (modal) modal.style.display = 'flex';
  };

  window.closeCreatePostModal = function () {
    const modal = $('post-modal');
    if (modal) modal.style.display = 'none';
  };

  window.previewPostImage = function (e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      const img = new Image();
      img.onload = () => {
        const maxSide = 900;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
        window.__pendingPostImage = dataUrl.length < 700000 ? dataUrl : '';
        const preview = $('post-img-preview');
        if (preview) { preview.src = dataUrl; preview.style.display = 'block'; }
      };
      img.src = evt.target.result;
    };
    reader.readAsDataURL(file);
  };

  window.submitCommunityPost = function () {
    if (!requireSignIn()) return;
    const textEl = $('post-text-input');
    const text = textEl ? textEl.value.trim() : '';
    const image = window.__pendingPostImage || '';
    if (!text && !image) { alert('اكتب حاجة أو ارفق صورة الأول 🙂'); return; }
    const btn = $('post-submit-btn');
    if (btn) { btn.disabled = true; btn.textContent = 'بيتنشر...'; }
    db.collection('posts').add({
      uid: cloudUser.uid,
      author: cloudUser.displayName || 'مستخدم الهدى',
      photo: cloudUser.photoURL || '',
      text: text.slice(0, 2000),
      image: image,
      likedBy: [],
      likeCount: 0,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    }).then(() => {
      if (textEl) textEl.value = '';
      window.__pendingPostImage = '';
      const preview = $('post-img-preview');
      if (preview) { preview.style.display = 'none'; preview.src = ''; }
      window.closeCreatePostModal();
      bumpDaily('posts', 1);
    }).catch((e) => {
      alert('تعذر النشر: ' + friendlyError(e));
    }).finally(() => {
      if (btn) { btn.disabled = false; btn.textContent = 'نشر الآن 🚀'; }
    });
  };

  // ---------- المجتمع: المجموعات ----------
  const GROUP_EMOJIS = ['📿', '🌱', '☀️', '📖', '🕌', '🤝', '🌙', '✨'];

  function listenGroups() {
    if (unsubGroups) { unsubGroups(); unsubGroups = null; }
    if (!db) return;
    unsubGroups = db.collection('groups').orderBy('tasbeehTotal', 'desc').limit(20)
      .onSnapshot((snap) => {
        const container = $('community-groups-list');
        if (!container) return;
        container.innerHTML = '';
        if (snap.empty) {
          const hint = document.createElement('div');
          hint.className = 'empty-state small';
          hint.textContent = 'مفيش مجموعات لسه. اعمل أول مجموعة تسبيح مع أصحابك.';
          container.appendChild(hint);
          return;
        }
        snap.forEach((doc) => {
          const g = doc.data();
          g.id = doc.id;
          const card = document.createElement('div');
          card.className = 'group-badge-card';
          card.innerHTML = `
            <span class="group-emoji">${escapeHtml(g.emoji || '📿')}</span>
            <span class="group-name">${escapeHtml(g.name || 'مجموعة')}</span>
            <span class="group-count">${formatNumber(g.tasbeehTotal || 0)} تسبيحة · ${g.memberCount || 1} عضو</span>
          `;
          card.addEventListener('click', () => openGroup(g.id));
          container.appendChild(card);
        });
      }, (err) => {
        console.warn('groups listener error', err);
        setStatus('المجتمع أونلاين مش شغال: ' + friendlyError(err), 'warn');
      });
  }

  function formatNumber(n) {
    return new Intl.NumberFormat('ar-EG').format(n || 0);
  }

  window.openCreateGroupModal = function () {
    if (!requireSignIn()) return;
    const modal = $('create-group-modal');
    if (modal) modal.style.display = 'flex';
  };

  window.closeCreateGroupModal = function () {
    const modal = $('create-group-modal');
    if (modal) modal.style.display = 'none';
  };

  window.createGroup = function () {
    if (!requireSignIn()) return;
    const nameEl = $('group-name-input');
    const emojiEl = $('group-emoji-select');
    const phraseEl = $('group-phrase-input');
    const name = (nameEl && nameEl.value.trim()) || '';
    if (name.length < 2) { alert('اكتب اسم للمجموعة (حرفين على الأقل)'); return; }
    const btn = $('create-group-btn');
    if (btn) btn.disabled = true;
    db.collection('groups').add({
      name: name.slice(0, 60),
      emoji: (emojiEl && emojiEl.value) || '📿',
      phrase: (phraseEl && phraseEl.value.trim()) || 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ',
      ownerUid: cloudUser.uid,
      ownerName: cloudUser.displayName || 'مستخدم الهدى',
      members: [cloudUser.uid],
      memberCount: 1,
      tasbeehTotal: 0,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    }).then(() => {
      if (nameEl) nameEl.value = '';
      if (phraseEl) phraseEl.value = '';
      window.closeCreateGroupModal();
      alert('اتعملت المجموعة 🎉 ابعت اللينك لأصحابك.');
    }).catch((e) => alert('تعذر إنشاء المجموعة: ' + friendlyError(e)))
      .finally(() => { if (btn) btn.disabled = false; });
  };

  let currentGroupId = null;
  let currentGroupData = null;
  let pendingGroupTaps = 0;
  let groupTapTimer = null;
  let myGroupCount = 0;

  function renderMyGroupCount() {
    const el = $('group-my-count');
    if (el) el.textContent = formatNumber(myGroupCount + pendingGroupTaps);
  }

  window.openGroup = function (groupId) {
    if (!requireSignIn()) return;
    currentGroupId = groupId;
    const modal = $('group-modal');
    if (modal) modal.style.display = 'flex';
    if (unsubGroup) { unsubGroup(); unsubGroup = null; }
    myGroupCount = 0;
    pendingGroupTaps = 0;
    renderMyGroupCount();
    db.collection('groups').doc(groupId).collection('contrib').doc(cloudUser.uid).get()
      .then((doc) => {
        myGroupCount = doc.exists ? (doc.data().count || 0) : 0;
        renderMyGroupCount();
      }).catch(() => {});
    unsubGroup = db.collection('groups').doc(groupId).onSnapshot((doc) => {
      if (!doc.exists) { window.closeGroupModal(); return; }
      const g = doc.data();
      currentGroupData = g;
      const titleEl = $('group-modal-title');
      if (titleEl) titleEl.textContent = `${g.emoji || '📿'} ${g.name}`;
      const totalEl = $('group-total');
      if (totalEl) totalEl.textContent = formatNumber(g.tasbeehTotal || 0);
      const phraseEl = $('group-phrase');
      if (phraseEl) phraseEl.textContent = g.phrase || 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ';
      const membersEl = $('group-members');
      if (membersEl) membersEl.textContent = `${g.memberCount || 1} عضو`;
      const joinBtn = $('group-join-btn');
      const isMember = Array.isArray(g.members) && g.members.indexOf(cloudUser.uid) !== -1;
      if (joinBtn) {
        joinBtn.textContent = isMember ? '✅ انت عضو' : '➕ انضم للمجموعة';
        joinBtn.disabled = isMember;
      }
      const tapBtn = $('group-tap-btn');
      if (tapBtn) tapBtn.disabled = !isMember;
    }, (err) => {
      console.warn('group listener error', err);
      alert('تعذر فتح المجموعة: ' + friendlyError(err));
    });
  };

  window.closeGroupModal = function () {
    const modal = $('group-modal');
    if (modal) modal.style.display = 'none';
    if (unsubGroup) { unsubGroup(); unsubGroup = null; }
    currentGroupId = null;
    currentGroupData = null;
    pendingGroupTaps = 0;
    myGroupCount = 0;
  };

  window.joinGroup = function () {
    if (!requireSignIn() || !currentGroupId) return;
    db.collection('groups').doc(currentGroupId).update({
      members: firebase.firestore.FieldValue.arrayUnion(cloudUser.uid),
      memberCount: firebase.firestore.FieldValue.increment(1)
    }).catch((e) => alert('تعذر الانضمام: ' + friendlyError(e)));
  };

  window.groupTasbeehTap = function () {
    if (!cloudUser || !currentGroupId) return;
    if (typeof triggerVibration === 'function') triggerVibration();
    pendingGroupTaps++;
    renderMyGroupCount();
    clearTimeout(groupTapTimer);
    groupTapTimer = setTimeout(flushGroupTaps, 800);
  };

  function flushGroupTaps() {
    if (!cloudUser || !currentGroupId || pendingGroupTaps <= 0) return;
    const delta = pendingGroupTaps;
    pendingGroupTaps = 0;
    myGroupCount += delta;
    renderMyGroupCount();
    const groupId = currentGroupId;
    db.collection('groups').doc(groupId).update({
      tasbeehTotal: firebase.firestore.FieldValue.increment(delta)
    }).catch((e) => console.warn('group tap failed', e));
    db.collection('groups').doc(groupId).collection('contrib').doc(cloudUser.uid).set({
      name: cloudUser.displayName || 'مستخدم الهدى',
      count: firebase.firestore.FieldValue.increment(delta),
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true }).catch((e) => console.warn('contrib failed', e));
    bumpDaily('tasbeeh', delta);
  }

  // ---------- السجل ----------
  window.openHistory = function () {
    if (typeof showSection === 'function') showSection('history');
    renderHistory();
  };

  function renderHistory() {
    const body = $('history-body');
    if (!body) return;
    if (!cloudUser || !db) {
      body.innerHTML = `
        <div class="empty-state">
          سجلك بيتحفظ مع حساب جوجل.<br>
          <button class="google-auth-btn" onclick="openAuthModal()" style="margin-top:12px;">🔑 سجّل دخول بجوجل</button>
        </div>`;
      return;
    }
    body.innerHTML = '<div class="empty-state">بيتحمّل...</div>';
    if (unsubDaily) { unsubDaily(); unsubDaily = null; }
    const dailyCol = db.collection('users').doc(cloudUser.uid).collection('daily');
    const dayKeys = [];
    for (let i = 0; i < 14; i++) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      dayKeys.push(new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit' }).format(d));
    }
    const daysByKey = {};

    function paintHistory() {
      const days = dayKeys
        .map((k) => daysByKey[k])
        .filter(Boolean)
        .sort((a, b) => String(b.day).localeCompare(String(a.day)));
      if (!days.length) {
        body.innerHTML = '<div class="empty-state">لسه مفيش نشاط مسجّل. ابدأ سبحة أو صفحة قرآن وهتلاقيها هنا.</div>';
        return;
      }
          const today = days[0] && days[0].day === todayKey() ? days[0] : { tasbeeh: 0, quranPages: 0, azkarCompleted: 0, posts: 0 };
          let html = `
            <div class="history-today">
              <div class="history-today-title">النهاردة</div>
              <div class="history-stats">
                <div class="history-stat"><span class="history-num">${formatNumber(today.tasbeeh || 0)}</span><span class="history-lbl">تسبيحة</span></div>
                <div class="history-stat"><span class="history-num">${formatNumber(today.quranPages || 0)}</span><span class="history-lbl">صفحة قرآن</span></div>
                <div class="history-stat"><span class="history-num">${formatNumber(today.azkarCompleted || 0)}</span><span class="history-lbl">ذكر مكتمل</span></div>
                <div class="history-stat"><span class="history-num">${formatNumber(today.posts || 0)}</span><span class="history-lbl">منشور</span></div>
              </div>
            </div>
            <div class="history-list-title">آخر ١٤ يوم</div>
            <div class="history-list">
          `;
          days.forEach((d) => {
            const label = new Intl.DateTimeFormat('ar-EG', { weekday: 'long', day: 'numeric', month: 'short' }).format(new Date(d.day + 'T12:00:00'));
            html += `
              <div class="history-row">
                <div class="history-row-day">${label}</div>
                <div class="history-row-chips">
                  <span>📿 ${formatNumber(d.tasbeeh || 0)}</span>
                  <span>📖 ${formatNumber(d.quranPages || 0)}</span>
                  <span>✨ ${formatNumber(d.azkarCompleted || 0)}</span>
                </div>
              </div>`;
          });
          html += '</div>';
          body.innerHTML = html;
    }

    // بنقرا كل يوم لوحده بدل استعلام مرتب — أسرع ومش محتاج فهارس
    Promise.all(dayKeys.slice(1).map((k) => dailyCol.doc(k).get()
      .then((doc) => { if (doc.exists) daysByKey[k] = Object.assign({ day: k }, doc.data()); })
      .catch(() => null)))
      .then(() => {
        paintHistory();
        unsubDaily = dailyCol.doc(dayKeys[0]).onSnapshot((doc) => {
          if (doc.exists) daysByKey[dayKeys[0]] = Object.assign({ day: dayKeys[0] }, doc.data());
          paintHistory();
        }, (err) => {
          console.warn('history error', err);
          if (!Object.keys(daysByKey).length) {
            body.innerHTML = '<div class="empty-state">تعذر تحميل السجل: ' + escapeHtml(friendlyError(err)) + '</div>';
          }
        });
      });
  }

  // ---------- تسجيل الدخول ----------
  function requireSignIn() {
    if (cloudUser) return true;
    if (typeof openAuthModal === 'function') openAuthModal();
    return false;
  }

  function friendlyError(err) {
    const code = (err && (err.code || '')) || '';
    if (code.indexOf('permission-denied') !== -1) return 'قواعد الأمان في Firebase مش مسمحالة بالكتابة.';
    if (code.indexOf('unavailable') !== -1) return 'مشكلة اتصال، جرّب تاني.';
    if (code.indexOf('failed-precondition') !== -1) return 'قاعدة البيانات محتاجة تفعيل (Firestore).';
    if (code.indexOf('unauthenticated') !== -1) return 'محتاج تسجّل دخول تاني.';
    return (err && err.message) ? String(err.message).slice(0, 120) : 'خطأ غير معروف.';
  }

  function refreshAuthSurfaces() {
    const signedIn = !!cloudUser;
    const banner = $('community-auth-banner');
    if (banner) banner.style.display = signedIn ? 'none' : 'block';
    const postBtn = $('create-post-btn');
    const groupBtn = $('create-group-btn-top');
    if (postBtn) postBtn.classList.toggle('needs-auth', !signedIn);
    if (groupBtn) groupBtn.classList.toggle('needs-auth', !signedIn);
    const historyCta = $('history-signin-cta');
    if (historyCta) historyCta.style.display = signedIn ? 'none' : 'block';
  }

  function onSignedIn(user) {
    cloudUser = user;
    refreshAuthSurfaces();
    setStatus('', 'ok');
    listenPosts();
    listenGroups();
    if ($('view-history') && $('view-history').classList.contains('active-view')) renderHistory();
    // مزامنة التقدم: الأحدث يفوز
    db.collection('users').doc(user.uid).get().then((doc) => {
      const data = doc.exists ? doc.data() : null;
      const remote = data && data.progress ? data.progress : null;
      const remoteTs = data && data.updatedAt && data.updatedAt.toMillis ? data.updatedAt.toMillis() : 0;
      const localTs = progressTimestamp();
      if (remote && remoteTs > localTs) {
        applyRemoteProgress(remote);
        localStorage.setItem('alhoda-sync-ts', String(remoteTs));
      } else {
        pushProgress();
      }
    }).catch((e) => {
      console.warn('progress pull failed', e);
      setStatus('حفظ التقدم محتاج تفعيل Firestore: ' + friendlyError(e), 'warn');
    });
  }

  function onSignedOut() {
    cloudUser = null;
    refreshAuthSurfaces();
    if (unsubPosts) { unsubPosts(); unsubPosts = null; }
    if (unsubGroups) { unsubGroups(); unsubGroups = null; }
    if (unsubDaily) { unsubDaily(); unsubDaily = null; }
    const feed = $('community-feed-container');
    if (feed) feed.innerHTML = '<div class="empty-state">سجّل دخول بجوجل تشوف منشورات المجتمع وتشارك.</div>';
    if (unsubPosts) { unsubPosts(); unsubPosts = null; }
    const groups = $('community-groups-list');
    if (groups) groups.innerHTML = '<div class="empty-state small">سجّل دخول عشان تعمل مجموعة تسبيح مع أصحابك.</div>';
    renderHistory();
  }

  // ---------- الإقلاع ----------
  function boot() {
    installHooks();
    refreshAuthSurfaces();

    if (typeof firebase === 'undefined' || !firebase.firestore) {
      setStatus('مكتبة قاعدة البيانات مش محمّلة، المجتمع والتقدم مش هيشتغلوا.', 'warn');
      renderHistory();
      return;
    }
    try {
      db = firebase.firestore();
      db.enablePersistence({ synchronizeTabs: true }).catch(() => {});
      cloudReady = true;
    } catch (e) {
      setStatus('تعذر تشغيل قاعدة البيانات: ' + friendlyError(e), 'warn');
      renderHistory();
      return;
    }

    if (firebase.auth) {
      firebase.auth().onAuthStateChanged((user) => {
        if (user) onSignedIn(user); else onSignedOut();
      });
    } else {
      onSignedOut();
    }
    onSignedOut();

    // حالة محلية موجودة من قبل (وضع قديم) بدون Firebase
    renderHistory();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
