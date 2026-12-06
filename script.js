// =============================================
// الهدى - التطبيق الإسلامي الشامل
// Script.js - النسخة النهائية الموحدة
// =============================================

// =============================================
// التهيئة وتسجيل الـ Service Worker
// =============================================
// =============================================
// نظام الأيقونات الخطية (SVG) بدل الإيموجي
// =============================================
var ICO = {
  sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.2v2.4M12 19.4v2.4M4.6 4.6l1.7 1.7M17.7 17.7l1.7 1.7M2.2 12h2.4M19.4 12h2.4M4.6 19.4l1.7-1.7M17.7 6.3l1.7-1.7"/></svg>',
  moon: '<svg viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
  book: '<svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
  'book-open': '<svg viewBox="0 0 24 24"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
  bell: '<svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>',
  mic: '<svg viewBox="0 0 24 24"><path d="M12 1.8a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0v-8a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3.2M8 22.2h8"/></svg>',
  compass: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.6"/><path d="M16.2 7.8l-2.1 6.4-6.4 2.1 2.1-6.4z"/></svg>',
  users: '<svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></svg>',
  chart: '<svg viewBox="0 0 24 24"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>',
  key: '<svg viewBox="0 0 24 24"><path d="M20.5 3.5l-2 2M13.4 10.6a5.2 5.2 0 1 1-7.4 7.4 5.2 5.2 0 0 1 7.4-7.4zm0 0l2.6-2.6m0 0l2.5 2.5L21.5 7l-2.5-2.5"/></svg>',
  logout: '<svg viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>',
  heart: '<svg viewBox="0 0 24 24"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1L12 21l7.7-7.6 1.1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
  comment: '<svg viewBox="0 0 24 24"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.2A8.4 8.4 0 0 1 3.6 8.5 8.4 8.4 0 0 1 12 0.1h.5A8.4 8.4 0 0 1 21 8.5z"/></svg>',
  clipboard: '<svg viewBox="0 0 24 24"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/></svg>',
  refresh: '<svg viewBox="0 0 24 24"><path d="M22 4.5v5.5h-5.5M2 19.5V14h5.5"/><path d="M4.2 9.2a8.6 8.6 0 0 1 14.1-3.2L22 10M2 14l3.7 4a8.6 8.6 0 0 0 14.1-3.2"/></svg>',
  reset: '<svg viewBox="0 0 24 24"><path d="M2 4.5v5.5h5.5"/><path d="M4.6 14.8a8.6 8.6 0 1 0 2-9.3L2 10"/></svg>',
  volume: '<svg viewBox="0 0 24 24"><path d="M11 5L6 9H2v6h4l5 4z"/><path d="M19.1 4.9a10 10 0 0 1 0 14.2M15.5 8.5a5 5 0 0 1 0 7"/></svg>',
  bookmark: '<svg viewBox="0 0 24 24"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
  clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.6"/><path d="M12 6.5V12l3.6 2"/></svg>',
  bed: '<svg viewBox="0 0 24 24"><path d="M2 20v-9a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v9M2 16h20M6 9V5.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2V9"/></svg>',
  sunrise: '<svg viewBox="0 0 24 24"><path d="M16.5 17.5a4.5 4.5 0 0 0-9 0M12 2.5v6M4.2 9.8l1.5 1.5M19.8 9.8l-1.5 1.5M1.5 17.5h2M20.5 17.5h2M2.5 21.5h19M8.5 5.5l3.5-3 3.5 3"/></svg>',
  mosque: '<svg viewBox="0 0 24 24"><path d="M4 21v-7.5a8 8 0 0 1 16 0V21"/><path d="M12 2.5v2.2M9 21v-4a3 3 0 0 1 6 0v4M2 21h20"/></svg>',
  kaaba: '<svg viewBox="0 0 24 24"><path d="M12 2.2l9 4.6v10.4l-9 4.6-9-4.6V6.8z"/><path d="M12 11.6l9-4.6M12 11.6v10.2M12 11.6L3 7"/></svg>',
  tasbeeh: '<svg viewBox="0 0 24 24"><circle cx="12" cy="3.6" r="1.8"/><circle cx="18.4" cy="7.4" r="1.8"/><circle cx="19.6" cy="14.4" r="1.8"/><circle cx="14.6" cy="19.8" r="1.8"/><circle cx="7.6" cy="19.2" r="1.8"/><circle cx="4.4" cy="13.2" r="1.8"/><circle cx="6.6" cy="6.8" r="1.8"/></svg>',
  home: '<svg viewBox="0 0 24 24"><path d="M3 9.8L12 3l9 6.8V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M9 21v-8h6v8"/></svg>',
  gear: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.2"/><path d="M19.1 14.6a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5v.2a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H2.8a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3h.1a1.6 1.6 0 0 0 1-1.5V2.8a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8v.1a1.6 1.6 0 0 0 1.5 1h.2a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/></svg>',
  calendar: '<svg viewBox="0 0 24 24"><rect x="3" y="4.5" width="18" height="17" rx="2"/><path d="M16 2.5v4M8 2.5v4M3 10h18"/></svg>',
  shield: '<svg viewBox="0 0 24 24"><path d="M12 21.6s8-4 8-9.8V5.4L12 2.4 4 5.4v6.4c0 5.8 8 9.8 8 9.8z"/></svg>',
  scroll: '<svg viewBox="0 0 24 24"><path d="M14 2.5H6a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8.5z"/><path d="M14 2.5v6h6M15.5 13H8.5M15.5 17H8.5M10.5 9H8.5"/></svg>',
  hands: '<svg viewBox="0 0 24 24"><path d="M7.5 11.5V6.2a1.9 1.9 0 0 1 3.8 0v5M11.3 11.2V4.8a1.9 1.9 0 0 1 3.8 0v6.6M15.1 11.4V7.6a1.9 1.9 0 0 1 3.8 0v8.2a5.6 5.6 0 0 1-5.6 5.6h-1.2a5.6 5.6 0 0 1-4.6-2.4l-3-4.4a1.9 1.9 0 0 1 2.9-2.4l1.9 1.9"/></svg>',
  leaf: '<svg viewBox="0 0 24 24"><path d="M4 20C4 10.5 10.5 4 20 4c0 9.5-6.5 16-16 16z"/><path d="M4 20c2.5-6.5 6.5-10.5 12.5-12.5"/></svg>',
  smile: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.6"/><path d="M8 14.2s1.6 2.2 4 2.2 4-2.2 4-2.2M9 9.2h.01M15 9.2h.01"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="M20 6.5L9.2 17.3l-5.2-5.2"/></svg>',
  x: '<svg viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg>',
  'arrow-right': '<svg viewBox="0 0 24 24"><path d="M4.5 12h15M13 5.5l6.5 6.5-6.5 6.5"/></svg>',
  'corner-up-left': '<svg viewBox="0 0 24 24"><path d="M9 14L4 9l5-5"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/></svg>',
  layers: '<svg viewBox="0 0 24 24"><path d="M12 2.5L2.5 7.2 12 12l9.5-4.8z"/><path d="M2.5 16.8L12 21.5l9.5-4.7M2.5 12L12 16.8 21.5 12"/></svg>',
  target: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.6"/><circle cx="12" cy="12" r="5.6"/><circle cx="12" cy="12" r="1.8"/></svg>',
  timer: '<svg viewBox="0 0 24 24"><circle cx="12" cy="14" r="7.6"/><path d="M12 10.2v3.8M9 2.4h6"/></svg>',
  info: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.6"/><path d="M12 16.5V11M12 7.8h.01"/></svg>',
  search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7.6"/><path d="M21 21l-4.4-4.4"/></svg>',
  pen: '<svg viewBox="0 0 24 24"><path d="M12 20.5h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7.5 18.5l-4 1 1-4z"/></svg>',
  plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  camera: '<svg viewBox="0 0 24 24"><path d="M22.5 19a2 2 0 0 1-2 2h-17a2 2 0 0 1-2-2V8.5a2 2 0 0 1 2-2h3.7l1.8-2.8h6l1.8 2.8h3.7a2 2 0 0 1 2 2z"/><circle cx="11.5" cy="13.5" r="3.6"/></svg>',
  send: '<svg viewBox="0 0 24 24"><path d="M21.5 2.5L10.8 13.2M21.5 2.5l-6.8 19-3.9-8.3-8.3-3.9z"/></svg>',
  smartphone: '<svg viewBox="0 0 24 24"><rect x="5.5" y="2" width="13" height="20" rx="2.2"/><path d="M12 18.2h.01"/></svg>',
  sprout: '<svg viewBox="0 0 24 24"><path d="M12 21.5V11"/><path d="M12 11C12 6 8.2 3.6 4 3.6c0 5 3.2 7.4 8 7.4z"/><path d="M12 13.2c0-4 3.2-6.2 8-6.2 0 4-3.2 6.2-8 6.2z"/></svg>',
  pin: '<svg viewBox="0 0 24 24"><path d="M20 10.4c0 6-8 11.6-8 11.6s-8-5.6-8-11.6a8 8 0 1 1 16 0z"/><circle cx="12" cy="10.2" r="2.8"/></svg>',
  flag: '<svg viewBox="0 0 24 24"><path d="M4.5 21V3.5M4.5 4.2h11l-1.6 3.6 1.6 3.6h-11"/></svg>',
  sparkle: '<svg viewBox="0 0 24 24"><path d="M12 3.2l2.1 5.4 5.4 2.1-5.4 2.1-2.1 5.4-2.1-5.4L4.5 10.7l5.4-2.1z"/></svg>',
  stop: '<svg viewBox="0 0 24 24"><rect x="5" y="5" width="14" height="14" rx="2.2"/></svg>'
};

var ICO_RE = /\[\[i:([a-z-]+)\]\]/g;

function ico(name) { return ICO[name] || ''; }

function hydrateIcons(root) {
  var host = root || document.body;
  if (!host) return;
  var walker = document.createTreeWalker(host, NodeFilter.SHOW_TEXT, null);
  var jobs = [];
  var n;
  while ((n = walker.nextNode())) {
    if (n.nodeValue && n.nodeValue.indexOf('[[i:') !== -1) jobs.push(n);
  }
  for (var j = 0; j < jobs.length; j++) {
    var node = jobs[j];
    var txt = node.nodeValue;
    var frag = document.createDocumentFragment();
    var last = 0;
    var m;
    ICO_RE.lastIndex = 0;
    while ((m = ICO_RE.exec(txt))) {
      if (m.index > last) frag.appendChild(document.createTextNode(txt.slice(last, m.index)));
      var span = document.createElement('span');
      span.className = 'ico';
      span.innerHTML = ico(m[1]);
      frag.appendChild(span);
      last = m.index + m[0].length;
    }
    if (last < txt.length) frag.appendChild(document.createTextNode(txt.slice(last)));
    if (node.parentNode) node.parentNode.replaceChild(frag, node);
  }
}

(function () {
  var pending = false;
  function scan() { pending = false; try { hydrateIcons(document.body); } catch (e) {} }
  function schedule() { if (pending) return; pending = true; if (window.requestAnimationFrame) requestAnimationFrame(scan); else setTimeout(scan, 16); }
  function start() {
    scan();
    if (!window.MutationObserver || !document.body) return;
    var mo = new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var mu = muts[i];
        if (mu.type === 'characterData') {
          if (mu.target.nodeValue && mu.target.nodeValue.indexOf('[[i:') !== -1) { schedule(); return; }
        } else if (mu.addedNodes && mu.addedNodes.length) { schedule(); return; }
      }
    });
    mo.observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    let alhudaSwRefreshing = false;
    let alhudaPendingApply = false;

    function alhudaActiveSwVersion() {
      return new Promise((resolve) => {
        const c = navigator.serviceWorker.controller;
        if (!c) return resolve(null);
        let done = false;
        const finish = (v) => { if (!done) { done = true; resolve(v); } };
        setTimeout(() => finish(null), 1500);
        try {
          const ch = new MessageChannel();
          ch.port1.onmessage = (ev) => finish(ev.data && ev.data.version ? ev.data.version : null);
          c.postMessage({ type: 'GET_VERSION' }, [ch.port2]);
        } catch (e) { finish(null); }
      });
    }

    async function alhudaServerSwVersion() {
      try {
        const res = await fetch('./sw.js?v=' + Date.now(), { cache: 'no-store' });
        if (!res.ok) return null;
        const txt = await res.text();
        const m = txt.match(/CACHE_VERSION\s*=\s*['\"]([^'\"]+)['\"]/);
        return m ? m[1] : null;
      } catch (e) { return null; }
    }

    function hideAlhudaUpdateBar() {
      const b = document.getElementById('alhuda-update-bar');
      if (b) b.remove();
    }

    function alhudaUpdateBar(reg) {
      if (document.getElementById('alhuda-update-bar')) return;
      const bar = document.createElement('div');
      bar.id = 'alhuda-update-bar';
      bar.className = 'update-bar';
      bar.innerHTML = '<span>نسخة جديدة من الهدى جاهزة</span><button type="button">تحديث الآن</button>';
      bar.querySelector('button').addEventListener('click', async () => {
        const btn = bar.querySelector('button');
        btn.textContent = 'جاري التحديث…';
        alhudaPendingApply = true;
        try { if (reg.waiting) reg.waiting.postMessage('SKIP_WAITING'); } catch (e) {}
        try { await reg.update(); } catch (e) {}
        setTimeout(() => { if (!alhudaSwRefreshing) { alhudaSwRefreshing = true; location.reload(); } }, 2500);
      });
      document.body.appendChild(bar);
    }

    async function alhudaCheckSwVersion(reg) {
      const active = await alhudaActiveSwVersion();
      const server = await alhudaServerSwVersion();
      if (!server || !active) return;
      if (active === server) { hideAlhudaUpdateBar(); return; }
      alhudaUpdateBar(reg);
    }

    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (alhudaSwRefreshing) return;
      alhudaSwRefreshing = true;
      location.reload();
    });

    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then((reg) => {
        window.__alhudaSW = reg;
        setTimeout(() => { alhudaCheckSwVersion(reg); }, 1200);
        reg.addEventListener('updatefound', () => {
          const worker = reg.installing;
          if (!worker) return;
          worker.addEventListener('statechange', () => {
            if (worker.state !== 'installed' || !navigator.serviceWorker.controller) return;
            if (alhudaPendingApply) { try { worker.postMessage('SKIP_WAITING'); } catch (e) {} }
            alhudaCheckSwVersion(reg);
          });
        });
        const alhudaCheck = () => { reg.update().catch(() => {}); alhudaCheckSwVersion(reg); };
        setInterval(alhudaCheck, 10 * 60 * 1000);
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'visible') alhudaCheck();
        });
        window.addEventListener('focus', alhudaCheck);
      }).catch((e) => console.warn('Service worker registration failed:', e));
    });
  }
    // =============================================
  // Firebase Configuration
  // =============================================
  const firebaseConfig = {
    apiKey: "AIzaSyAfudlKiDcmaMi3fh7azialxwfkYMoe7TY",
    authDomain: "alhuda-2523a.firebaseapp.com",
    projectId: "alhuda-2523a",
    storageBucket: "alhuda-2523a.firebasestorage.app",
    messagingSenderId: "285845785253",
    appId: "1:285845785253:web:6d8ee569233ac834c39b4c",
    measurementId: "G-5BG313389X"
  };
  
  let firebaseAuth = null;
  if (typeof firebase !== 'undefined' && firebase.initializeApp) {
    try {
      firebase.initializeApp(firebaseConfig);
      firebaseAuth = firebase.auth();
      if (typeof firebaseAuth.setLanguage === 'function') firebaseAuth.setLanguage('ar');
      console.log("Firebase initialized successfully.");
    } catch (e) {
      console.error("Firebase init error:", e);
    }
  }
  
  // =============================================
  // 0. الوضع الداكن (Dark Mode)
  // =============================================
  function initTheme() {
    const savedTheme = localStorage.getItem('alhoda-theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    const btn = document.getElementById('theme-btn');
    if (btn) btn.innerHTML = savedTheme === 'dark' ? ICO.sun : ICO.moon;
  }
  
  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('alhoda-theme', next);
    const btn = document.getElementById('theme-btn');
    if (btn) btn.innerHTML = next === 'dark' ? ICO.sun : ICO.moon;
    triggerVibration();
  }
  
  // =============================================
  // 1. التاريخ والبيانات المتجددة يومياً
  // =============================================
  const palestineDuas = [
    "اللهم حرر فلسطين والمسجد الأقصى من كيد المعتدين وكن لهم عوناً ونصيراً",
    "اللهم انصرهم وارزقهم القوة والصبر وأنزل عليهم من رحماتك وداوِ جرحاهم",
    "اللهم إني أستودعك بيت المقدس وأهل القُدس وكُل فلسطين فكن لهم حافظاً",
    "اللهم إنا نسألك لأهل فلسطين النّصر والتمكين والسكينة عاجلاً غير آجل"
  ];
  
  const dailyHadiths = [
    "«إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى» (رواه البخاري ومسلم)",
    "«مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا، سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ» (رواه مسلم)",
    "«المُؤْمِنُ القَوِيُّ خَيْرٌ وَأَحَبُّ إِلى اللَّهِ مِنَ المُؤْمِنِ الضَّعِيفِ، وفي كُلٍّ خَيْرٌ» (رواه مسلم)",
    "«مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ، وَمَا زَادَ اللَّهُ عَبْدًا بِعَفْوٍ إِلاَّ عِزًّا» (رواه مسلم)"
  ];
  
  const dailyQuranVerses = [
    "«فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ»",
    "«رَبَّنَآ أَفْرِغْ عَلَيْنَا صَبْراً وَثَبِّتْ أَقْدَامَنَا وَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ»",
    "«حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ»",
    "«إِنَّ مَعَ الْعُسْرِ يُسْرًا»"
  ];
  
  function initDatesAndNames() {
    const now = new Date();
    const gregFormatter = new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' });
    const gregDate = gregFormatter.format(now);
  
    let hijriDate = '';
    try {
      const hijriFormatter = new Intl.DateTimeFormat('ar-TN-u-ca-islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric' });
      hijriDate = hijriFormatter.format(now);
    } catch (e) {
      hijriDate = '1447 هـ';
    }
  
    const dateEl = document.getElementById('date-display');
    if (dateEl) dateEl.textContent = `${hijriDate} | ${gregDate}`;
  
    const namesOfAllah = [
      { name: "الرَّحْمَنُ", desc: "كثير الرحمة وهو اسم يتضمن صفة الرحمة العامة لجميع الخلائق." },
      { name: "الرَّحِيمُ", desc: "المنعم بألطاف الرحمة والخاص بالمؤمنين في الآخرة." },
      { name: "الْمَلِكُ", desc: "الذي له الملك الظاهر والباطن، المتصرف في خلقه بكل أمر." },
      { name: "الْقُدُّوسُ", desc: "المنزه عن كل نقص وعيب، المطهَر المطلق." },
      { name: "السَّلاَمُ", desc: "الذي سلم من كل عيب، ونشر السلام بين عباده." },
      { name: "الْمُؤْمِنُ", desc: "الذي صدق عباده وعده، وأمّنهم من خوفه." },
      { name: "الْعَزِيزُ", desc: "القوي الذي لا يُغلب، وله العزة والغلبة الكاملة." },
      { name: "الْحَكِيمُ", desc: "الذي يضع الأشياء في مواضعها الصحيحة بعلمه وحكمته." },
      { name: "الْخَالِقُ", desc: "الذي خلق كل شيء وبرأه وأوجد من العدم." },
      { name: "الْغَفَّارُ", desc: "الذي يغفر الذنوب ويستر العيوب ولو تكررت." }
    ];
  
    const startOfYear = new Date(now.getFullYear(), 0, 0);
    const diff = now - startOfYear;
    const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));
  
    const dailyName = namesOfAllah[dayOfYear % namesOfAllah.length];
    const dailyPalestine = palestineDuas[dayOfYear % palestineDuas.length];
    const dailyHadith = dailyHadiths[dayOfYear % dailyHadiths.length];
    const dailyVerse = dailyQuranVerses[dayOfYear % dailyQuranVerses.length];
  
    const nameEl = document.getElementById('allah-name-display');
    const descEl = document.getElementById('allah-name-desc');
    if (nameEl) nameEl.textContent = dailyName.name;
    if (descEl) descEl.textContent = dailyName.desc;
  
    const palEl = document.getElementById('palestine-duaa-text');
    if (palEl) palEl.textContent = dailyPalestine;
  
    const hadithEl = document.getElementById('daily-hadith-content');
    if (hadithEl) hadithEl.textContent = dailyHadith;
  
    const verseEl = document.getElementById('daily-verse-content');
    if (verseEl) verseEl.textContent = dailyVerse;
  }
  
  // =============================================
  // 2. التنقل والاهتزاز
  // =============================================
  function triggerVibration(duration) {
    if ("vibrate" in navigator) {
      try { navigator.vibrate(duration || 35); } catch(e){}
    }
  }
  
  function showSection(sectionId) {
    if (typeof navPushState === 'function') navPushState();
    triggerVibration();
  
    document.querySelectorAll('.view-section').forEach(sec => sec.classList.remove('active-view'));
    const target = document.getElementById('view-' + sectionId);
    if (target) target.classList.add('active-view');
  
    document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
    const navBtn = document.getElementById('nav-' + sectionId);
    if (navBtn) navBtn.classList.add('active');
  
    document.querySelectorAll('.bottom-nav button').forEach(btn => btn.classList.remove('active-bottom'));
    const bottomBtn = document.querySelector(`.bottom-nav button[data-section="${sectionId}"]`);
    if (bottomBtn) bottomBtn.classList.add('active-bottom');
  
    window.scrollTo({ top: 0, behavior: 'smooth' });
  
    if (sectionId === 'qibla') renderQiblaUI();
    if (sectionId === 'azkar') showAzkarCategories();
  }
  
  // =============================================
  // 3. التذكير والدعاء
  // =============================================
  function triggerSalawatAudio() {
    triggerVibration();
    alert(' اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى نَبِيِّنَا مُحَمَّدٍ ﷺ');
  }
  
  function triggerPalestineDuaa() {
    triggerVibration();
    const palText = document.getElementById('palestine-duaa-text')?.textContent || 'اللهم انصر إخواننا في فلسطين';
    alert(palText);
  }
  
  // =============================================
  // 4. مواقيت الصلاة والأذان
  // =============================================
  const prayerNames = { Fajr: 'الفجر', Sunrise: 'الشروق', Dhuhr: 'الظهر', Asr: 'العصر', Maghrib: 'المغرب', Isha: 'العشاء' };
  let todayPrayerTimes = null;
  let autoAzanEnabled = true;
  let currentAzanVoice = 'makkah';
  let locationPermissionAsked = false;
  
  const azanAudioMap = {
    makkah: 'https://cdn.islamic.network/quran/audio/128/ar.husary/1.mp3',
    madinah: 'https://cdn.islamic.network/quran/audio/128/ar.husary/1.mp3',

    qatami: 'https://cdn.islamic.network/quran/audio/128/ar.husary/1.mp3',
    abdulbasit: 'https://cdn.islamic.network/quran/audio/128/ar.abdulbasitmurattal/1.mp3'
  };
  
  function changeAzanVoice(voice) {
    if (voice === 'afasy') voice = 'makkah';
    currentAzanVoice = voice;
  }
  function toggleAutoAzan(enabled) { autoAzanEnabled = enabled; }
  
  function prayerDateKey() {
    return new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  }
  
  function formatPrayerTime(value) {
    const match = String(value).match(/(\d{1,2}):(\d{2})/);
    if (!match) return '--:--';
    const date = new Date();
    date.setHours(Number(match[1]), Number(match[2]), 0, 0);
    return new Intl.DateTimeFormat('ar-EG', { hour: 'numeric', minute: '2-digit', hour12: true }).format(date);
  }
  
  function updatePrayerDisplay(timings, message) {
    todayPrayerTimes = timings;
    const bindings = { Fajr: 'fajr', Sunrise: 'sunrise', Dhuhr: 'dhuhr', Asr: 'asr', Maghrib: 'maghrib', Isha: 'isha' };
    Object.entries(bindings).forEach(([apiName, elementName]) => {
      const el = document.getElementById(`time-${elementName}`);
      if (el) el.textContent = formatPrayerTime(timings[apiName]);
    });
    updateNextPrayer(message);
  }
  
  function updateNextPrayer(prefix = '') {
    if (!todayPrayerTimes) return;
    const now = new Date();
    const ordered = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
    
    let next = ordered.find(name => {
      const match = String(todayPrayerTimes[name]).match(/(\d{1,2}):(\d{2})/);
      if (!match) return false;
      const time = new Date();
      time.setHours(Number(match[1]), Number(match[2]), 0, 0);
      return time > now;
    });
  
    const nextEl = document.getElementById('next-prayer-text');
    if (nextEl) {
      nextEl.textContent = next
        ? `${prefix ? `${prefix} · ` : ''}القادمة: ${prayerNames[next]} ${formatPrayerTime(todayPrayerTimes[next])}`
        : `${prefix ? `${prefix} · ` : ''}انتهت مواقيت اليوم`;
    }
  }
  
  async function fetchPrayerTimesFromAPI(lat, lng) {
    const date = prayerDateKey().split('-').reverse().join('-');
    const url = `https://api.aladhan.com/v1/timings/${date}?latitude=${lat}&longitude=${lng}&method=5`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('تعذر جلب المواقيت');
    const payload = await response.json();
    const timings = payload.data.timings;
    localStorage.setItem('alhoda-prayer-times', JSON.stringify({ date: prayerDateKey(), timings }));
    updatePrayerDisplay(timings, 'موقعك المعتمد');
  }
  
  //  الإصلاح المهم: طلب الموقع مرة واحدة فقط
  function loadPrayerTimesForUser() {
    const cached = JSON.parse(localStorage.getItem('alhoda-prayer-times') || 'null');
    if (cached?.date === prayerDateKey()) {
      updatePrayerDisplay(cached.timings, 'حسب موقعك المحفوظ');
      return;
    }
  
    const cachedCoords = JSON.parse(localStorage.getItem('alhoda-user-coords') || 'null');
    if (cachedCoords) {
      fetchPrayerTimesFromAPI(cachedCoords.lat, cachedCoords.lng).catch(() => {});
      return;
    }
  
    // لو المستخدم رفض قبل كده، منطلبش تاني
    if (localStorage.getItem('alhoda-location-denied') === 'true') return;
    if (!navigator.geolocation) return;
    if (locationPermissionAsked) return;
    locationPermissionAsked = true;
  
    navigator.geolocation.getCurrentPosition(
      pos => {
        const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        localStorage.setItem('alhoda-user-coords', JSON.stringify(coords));
        fetchPrayerTimesFromAPI(coords.lat, coords.lng).catch(() => {});
      },
      () => {
        localStorage.setItem('alhoda-location-denied', 'true');
      },
      { timeout: 10000, maximumAge: 86400000 }
    );
  }
  
  // =============================================
  // 5. اتجاه القبلة
  // =============================================
  var KAABA = { lat: 21.4224779, lng: 39.8251832 };
  var qiblaBearingDeg = null;
  var compassHeading = null;
  var compassBound = false;
  var compassAligned = false;

  function qiblaBearing(lat, lng) {
    var toRad = Math.PI / 180;
    var p1 = lat * toRad, p2 = KAABA.lat * toRad;
    var dl = (KAABA.lng - lng) * toRad;
    var y = Math.sin(dl) * Math.cos(p2);
    var x = Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dl);
    return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
  }

  function buildCompassRose() {
    var rose = document.getElementById('compass-rose');
    if (!rose || rose.getAttribute('data-built')) return;
    var html = '';
    for (var i = 0; i < 72; i++) {
      var cls = 'cpt-tick';
      if (i % 18 === 0) cls += ' major';
      else if (i % 6 === 0) cls += ' mid';
      html += '<span class="' + cls + '" style="transform: rotate(' + (i * 5) + 'deg)"></span>';
    }
    html += '<span class="cpt-card cpt-n">ش</span>';
    html += '<span class="cpt-card cpt-e">ق</span>';
    html += '<span class="cpt-card cpt-s">ج</span>';
    html += '<span class="cpt-card cpt-w">غ</span>';
    html += '<span class="qibla-mark" id="qibla-mark"><span class="qibla-mark-ico">[[i:kaaba]]</span></span>';
    rose.innerHTML = html;
    rose.setAttribute('data-built', '1');
  }

  function paintCompass() {
    buildCompassRose();
    var rose = document.getElementById('compass-rose');
    var mark = document.getElementById('qibla-mark');
    var angleText = document.getElementById('qibla-angle-text');
    var stateEl = document.getElementById('qibla-state');
    var wrap = document.getElementById('compass-wrapper');
    if (!rose || !mark) return;

    var hasHeading = compassHeading !== null && !isNaN(compassHeading);
    if (qiblaBearingDeg !== null) {
      mark.style.transform = 'rotate(' + qiblaBearingDeg.toFixed(1) + 'deg)';
    }
    rose.style.transform = 'rotate(' + (hasHeading ? (-compassHeading).toFixed(1) : 0) + 'deg)';

    var diff = qiblaBearingDeg === null ? null : ((qiblaBearingDeg - (hasHeading ? compassHeading : 0) + 540) % 360) - 180;
    compassAligned = diff !== null && Math.abs(diff) <= 5;
    if (wrap) wrap.classList.toggle('aligned', compassAligned);

    if (angleText) {
      if (qiblaBearingDeg === null) {
        angleText.innerHTML = '[[i:pin]] نحتاج موقعك لحساب اتجاه القبلة';
      } else if (hasHeading) {
        angleText.innerHTML = '[[i:compass]] القبلة ' + Math.round(qiblaBearingDeg) + '° · اتجاه هاتفك ' + Math.round(compassHeading) + '°';
      } else {
        angleText.innerHTML = '[[i:compass]] زاوية القبلة من الشمال: ' + Math.round(qiblaBearingDeg) + '°';
      }
    }
    if (stateEl) {
      if (compassAligned) {
        stateEl.className = 'qibla-state aligned';
        stateEl.textContent = 'أنت في اتجاه القبلة';
      } else if (hasHeading && qiblaBearingDeg !== null) {
        stateEl.className = 'qibla-state';
        stateEl.textContent = 'لفّ الهاتف حتى تصطف علامة الكعبة مع أعلى الشاشة';
      } else {
        stateEl.className = 'qibla-state muted';
        stateEl.textContent = 'البوصلة المغناطيسية غير متاحة على هذا الجهاز — استخدم الزاوية من الشمال';
      }
    }
  }

  function onCompassOrientation(e) {
    var h = null;
    if (typeof e.webkitCompassHeading === 'number' && !isNaN(e.webkitCompassHeading)) {
      h = e.webkitCompassHeading;
    } else if (e.absolute === true && typeof e.alpha === 'number' && !isNaN(e.alpha)) {
      h = (360 - e.alpha) % 360;
    }
    if (h === null) return;
    compassHeading = h;
    paintCompass();
  }

  function bindCompassSensors() {
    if (compassBound) return;
    compassBound = true;
    if (window.DeviceOrientationEvent) {
      window.addEventListener('deviceorientationabsolute', onCompassOrientation, true);
      window.addEventListener('deviceorientation', onCompassOrientation, true);
    }
  }

  function renderQiblaUI() {
    buildCompassRose();
    var cached = null;
    try { cached = JSON.parse(localStorage.getItem('alhoda-user-coords') || 'null'); } catch (e) {}
    if (cached && typeof cached.lat === 'number') {
      qiblaBearingDeg = qiblaBearing(cached.lat, cached.lng);
    }
    paintCompass();
  }

  function initQiblaCompass() {
    buildCompassRose();
    var stateEl = document.getElementById('qibla-state');
    function afterLocation() {
      if (window.DeviceOrientationEvent && typeof window.DeviceOrientationEvent.requestPermission === 'function') {
        window.DeviceOrientationEvent.requestPermission().then(function (res) {
          if (res === 'granted') bindCompassSensors();
          else if (stateEl) { stateEl.className = 'qibla-state muted'; stateEl.textContent = 'لم يُسمح بالوصول لحساسات الحركة — فعّلها من إعدادات المتصفح'; }
        }).catch(function () {
          if (stateEl) { stateEl.className = 'qibla-state muted'; stateEl.textContent = 'لم يُسمح بالوصول لحساسات الحركة — فعّلها من إعدادات المتصفح'; }
        });
      } else {
        bindCompassSensors();
      }
      setTimeout(paintCompass, 700);
    }
    if (!navigator.geolocation) {
      if (stateEl) stateEl.textContent = 'المتصفح لا يدعم تحديد الموقع';
      return;
    }
    navigator.geolocation.getCurrentPosition(function (pos) {
      var coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      localStorage.setItem('alhoda-user-coords', JSON.stringify(coords));
      qiblaBearingDeg = qiblaBearing(coords.lat, coords.lng);
      paintCompass();
      afterLocation();
    }, function () {
      var cached = null;
      try { cached = JSON.parse(localStorage.getItem('alhoda-user-coords') || 'null'); } catch (e) {}
      if (cached && typeof cached.lat === 'number') {
        qiblaBearingDeg = qiblaBearing(cached.lat, cached.lng);
        paintCompass();
      } else if (stateEl) {
        stateEl.className = 'qibla-state muted';
        stateEl.textContent = 'لم نتمكن من قراءة موقعك — اسمح بالوصول للموقع ثم أعد المحاولة';
      }
      afterLocation();
    }, { enableHighAccuracy: true, timeout: 12000, maximumAge: 600000 });
  }

  try { window.qiblaBearing = qiblaBearing; } catch (e) {}
  try { window.__setCompassHeading = function (h) { compassHeading = h; paintCompass(); }; } catch (e) {}

  // =============================================
// 6. القرآن الكريم + صوت ياسر الدوسري + صوت الآية
// =============================================
const surahNames = [
    "الفاتحة", "البقرة", "آل عمران", "النساء", "المائدة", "الأنعام", "الأعراف", "الأنفال", "التوبة", "يونس",
    "هود", "يوسف", "الرعد", "إبراهيم", "الحجر", "النحل", "الإسراء", "الكهف", "مريم", "طه",
    "الأنبياء", "الحج", "المؤمنون", "النور", "الفرقان", "الشعراء", "النمل", "القصص", "العنكبوت", "الروم",
    "لقمان", "السجدة", "الأحزاب", "سبأ", "فاطر", "يس", "الصافات", "ص", "الزمر", "غافر",
    "فصلت", "الشورى", "الزخرف", "الدخان", "الجاثية", "الأحقاف", "محمد", "الفتح", "الحجرات", "ق",
    "الذاريات", "الطور", "النجم", "القمر", "الرحمن", "الواقعة", "الحديد", "المجادلة", "الحشر", "الممتحنة",
    "الصف", "الجمعة", "المنافقون", "التغابن", "الطلاق", "التحريم", "الملك", "القلم", "الحاقة", "المعارج",
    "نوح", "الجن", "المزمل", "المدثر", "القيامة", "الإنسان", "المرسلات", "النبأ", "النازعات", "عبس",
    "التكوير", "الانفطار", "الطففين", "الانشقاق", "البروج", "الطارق", "الأعلى", "الغاشية", "الفجر", "البلد",
    "الشمس", "الليل", "الضحى", "الشرح", "التين", "العلق", "القدر", "البينة", "الزلزلة", "العاديات",
    "القارعة", "التكاثر", "العصر", "الهمزة", "الفيل", "قريش", "الماعون", "الكوثر", "الكافرون", "النصر",
    "المسد", "الإخلاص", "الفلق", "الناس"
  ];
  
  let currentSurahNum = 1;
  let currentSurahName = "الفاتحة";
  let selectedAyahForTafsir = 1;
  
  function renderSurahGrid(filter = "") {
    const quranContainer = document.getElementById('quran-surah-list');
    if (!quranContainer) return;
    quranContainer.innerHTML = "";
    surahNames.forEach((name, index) => {
      if (filter && !name.includes(filter)) return;
      const surahNum = index + 1;
      const card = document.createElement('div');
      card.className = 'surah-card-item';
      card.innerHTML = `<div class="surah-num">سورة ${surahNum}</div><div class="surah-title-ar">${name}</div>`;
      card.onclick = () => openSurah(surahNum, name);
      quranContainer.appendChild(card);
    });
  }
  
  function filterSurahs(val) { renderSurahGrid(val.trim()); }
  
  // =============================================
  // عرض المصحف - صفحات مصحف التجويد الملون (604 صفحة)
  // =============================================
  const MUSHAF_IMG_BASE = 'https://cdn.jsdelivr.net/gh/jahedev/tajweed-quran-pages@master/hafs/tajweed-';
  const SURAH_START_PAGE = [1, 2, 50, 77, 106, 128, 151, 177, 187, 208, 221, 235, 249, 255, 262, 267, 282, 293, 305, 312, 322, 332, 342, 350, 359, 367, 377, 385, 396, 404, 411, 415, 418, 428, 434, 440, 446, 453, 458, 467, 477, 483, 489, 496, 499, 502, 507, 511, 515, 518, 520, 523, 526, 528, 531, 534, 537, 542, 545, 549, 551, 553, 554, 556, 558, 560, 562, 564, 566, 568, 570, 572, 574, 575, 577, 578, 580, 582, 583, 585, 586, 587, 587, 589, 590, 591, 591, 592, 593, 594, 595, 595, 596, 596, 597, 597, 598, 598, 599, 599, 600, 600, 601, 601, 601, 602, 602, 602, 603, 603, 603, 604, 604, 604];
  const PAGE_JUZ = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30];
  const PAGE_SURAH = [1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 19, 19, 19, 19, 19, 19, 19, 19, 20, 20, 20, 20, 20, 20, 20, 20, 20, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 23, 23, 23, 23, 23, 23, 23, 23, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 25, 25, 25, 25, 25, 25, 25, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 27, 27, 27, 27, 27, 27, 27, 27, 27, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 29, 29, 29, 29, 29, 29, 29, 29, 30, 30, 30, 30, 30, 30, 31, 31, 31, 31, 32, 32, 32, 33, 33, 33, 33, 33, 33, 33, 33, 33, 33, 34, 34, 34, 34, 34, 34, 34, 35, 35, 35, 35, 35, 35, 36, 36, 36, 36, 36, 37, 37, 37, 37, 37, 37, 37, 38, 38, 38, 38, 38, 38, 39, 39, 39, 39, 39, 39, 39, 39, 39, 40, 40, 40, 40, 40, 40, 40, 40, 40, 41, 41, 41, 41, 41, 41, 42, 42, 42, 42, 42, 42, 42, 43, 43, 43, 43, 43, 43, 44, 44, 44, 45, 45, 45, 45, 46, 46, 46, 46, 47, 47, 47, 47, 48, 48, 48, 48, 48, 49, 49, 50, 50, 50, 51, 51, 51, 52, 52, 53, 53, 53, 54, 54, 54, 55, 55, 55, 56, 56, 56, 57, 57, 57, 57, 58, 58, 58, 58, 59, 59, 59, 60, 60, 60, 61, 62, 62, 63, 64, 64, 65, 65, 66, 66, 67, 67, 67, 68, 68, 69, 69, 70, 70, 71, 72, 72, 73, 73, 74, 74, 75, 76, 76, 77, 78, 78, 79, 80, 81, 82, 83, 83, 85, 86, 87, 89, 89, 91, 92, 95, 97, 98, 100, 103, 106, 109, 112];
  const JUZ_ORDINALS = ['الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن','التاسع','العاشر','الحادي عشر','الثاني عشر','الثالث عشر','الرابع عشر','الخامس عشر','السادس عشر','السابع عشر','الثامن عشر','التاسع عشر','العشرون','الحادي والعشرون','الثاني والعشرون','الثالث والعشرون','الرابع والعشرون','الخامس والعشرون','السادس والعشرون','السابع والعشرون','الثامن والعشرون','التاسع والعشرون','الثلاثون'];
  let mushafPage = 1;
  let surahViewMode = 'mushaf';

  function toArabicDigits(n) { return String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[+d]); }
  function mushafImgUrl(p) { return MUSHAF_IMG_BASE + String(p).padStart(3, '0') + '.jpg'; }

  const mushafPageCache = {};

  async function renderMushafPage() {
    const box = document.getElementById('mushaf-text-page');
    if (!box) return;
    const sIdx = PAGE_SURAH[mushafPage - 1] || currentSurahNum;
    const surahLabel = document.getElementById('mushaf-surah-label');
    if (surahLabel) surahLabel.innerText = 'سورة ' + (surahNames[sIdx - 1] || currentSurahName);
    const juzLabel = document.getElementById('mushaf-juz-label');
    if (juzLabel) juzLabel.innerText = 'الجزء ' + JUZ_ORDINALS[(PAGE_JUZ[mushafPage - 1] || 1) - 1];
    const numEl = document.getElementById('mushaf-page-num');
    if (numEl) numEl.innerText = toArabicDigits(mushafPage);
    if (mushafPageCache[mushafPage]) { box.innerHTML = mushafPageCache[mushafPage]; return; }
    box.innerHTML = '<div class="mushaf-loading">جاري تحميل الصفحة...</div>';
    try {
      const res = await fetch('https://api.qurancdn.com/api/qdc/verses/by_page/' + mushafPage + '?language=ar&words=false&fields=text_uthmani_tajweed&per_page=50');
      if (!res.ok) throw new Error('page fetch failed');
      const data = await res.json();
      let html = '';
      (data.verses || []).forEach(v => {
        const parts = v.verse_key.split(':');
        const sNum = +parts[0], aNum = +parts[1];
        if (aNum === 1) {
          html += '<div class="mushaf-surah-banner">﴿ سورة ' + (surahNames[sNum - 1] || '') + ' ﴾</div>';
          if (sNum !== 1 && sNum !== 9) html += '<div class="mushaf-bismillah">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>';
        }
        html += '<span class="mush-ayah" data-s="' + sNum + '" data-a="' + aNum + '">' + v.text_uthmani_tajweed + '</span> ';
      });
      mushafPageCache[mushafPage] = html;
      if (document.getElementById('mushaf-page-num') && toArabicDigits(mushafPage) === document.getElementById('mushaf-page-num').innerText) box.innerHTML = html;
    } catch (e) {
      box.innerHTML = '<div class="mushaf-loading">تعذر تحميل الصفحة، تحقق من الإنترنت ثم قلّب للصفحة مرة أخرى.</div>';
    }
  }

  // النقر على آية داخل صفحة المصحف يفتح ورقة التفسير
  let sheetAyah = { s: 1, a: 1 };
  document.addEventListener('click', function (e) {
    const ay = e.target.closest && e.target.closest('.mush-ayah');
    if (!ay) return;
    triggerVibration();
    openAyahSheet(+ay.dataset.s, +ay.dataset.a);
  });

  window.openAyahSheet = function (sNum, aNum) {
    if (typeof navPushState === 'function') navPushState();
    sheetAyah = { s: sNum, a: aNum };
    currentSurahNum = sNum;
    currentSurahName = surahNames[sNum - 1] || currentSurahName;
    const t = document.getElementById('ayah-sheet-title');
    if (t) t.innerText = 'سورة ' + currentSurahName + ' - الآية ' + toArabicDigits(aNum);
    const b = document.getElementById('ayah-sheet-body');
    if (b) b.innerHTML = '';
    document.getElementById('ayah-sheet').style.display = 'flex';
  };
  window.closeAyahSheet = function () { document.getElementById('ayah-sheet').style.display = 'none'; };
  window.ayahSheetTafsir = async function (key) {
    const b = document.getElementById('ayah-sheet-body');
    b.innerHTML = '<div class="mushaf-loading">جاري تحميل التفسير...</div>';
    try {
      const map = await loadSurahTafsir(sheetAyah.s, key);
      const txt = (map && map[String(sheetAyah.a)]) || 'لا يوجد تفسير لهذه الآية في هذا الكتاب.';
      b.innerHTML = '<div class="sheet-book-title">' + TAFSIR_BOOKS[key].name + '</div><div class="sheet-book-text"></div>';
      b.querySelector('.sheet-book-text').innerText = txt;
    } catch (e) { b.innerHTML = '<div class="mushaf-loading">تعذر تحميل التفسير، تحقق من الإنترنت.</div>'; }
  };
  // فتح تفسير الآية بالضغط على الآية، وحفظ الآية بعلامة
  window.ayahBlockTap = function (ev, s, a) {
    if (ev && ev.target && ev.target.closest && ev.target.closest('.ayah-bm')) return;
    openAyahSheet(s, a);
  };

  window.toggleAyahBookmark = function (ev, s, a) {
    if (ev) { ev.stopPropagation(); ev.preventDefault(); }
    let map = {};
    try { map = JSON.parse(localStorage.getItem('alhoda-ayah-bookmarks') || '{}') || {}; } catch (e) {}
    const k = s + ':' + a;
    if (map[k]) delete map[k];
    else map[k] = { s: s, a: a, at: Date.now() };
    localStorage.setItem('alhoda-ayah-bookmarks', JSON.stringify(map));
    if (ev && ev.target && ev.target.closest) {
      const btn = ev.target.closest('.ayah-bm');
      if (btn) btn.classList.toggle('on', !!map[k]);
    }
    if (typeof triggerVibration === 'function') triggerVibration(30);
  };

  window.ayahSheetListen = function () { playAyahAudio(sheetAyah.s, sheetAyah.a); };
  window.ayahSheetBooks = function () { closeAyahSheet(); openTafsirModal(sheetAyah.s, sheetAyah.a); };

  window.mushafNextPage = function () { triggerVibration(); if (mushafPage < 604) { mushafPage++; renderMushafPage(); } };
  window.mushafPrevPage = function () { triggerVibration(); if (mushafPage > 1) { mushafPage--; renderMushafPage(); } };

  window.setSurahViewMode = function (mode) {
    surahViewMode = mode;
    const mushafView = document.getElementById('mushaf-view');
    const textContent = document.getElementById('surah-text-content');
    const inlineTgl = document.getElementById('inline-tafsir-toggle');
    const hint = document.getElementById('surah-hint-bar');
    const btnM = document.getElementById('view-mode-mushaf');
    const btnT = document.getElementById('view-mode-tafsir');
    if (btnM) btnM.classList.toggle('active', mode === 'mushaf');
    if (btnT) btnT.classList.toggle('active', mode === 'tafsir');
    if (mushafView) mushafView.style.display = 'none';
    if (textContent) textContent.style.display = 'block';
    if (inlineTgl) inlineTgl.style.display = '';
    if (hint) hint.innerHTML = '[[i:info]] اضغط على أي آية للاستماع أو لقراءة تفسيرها، واضغط على علامة الحفظ لحفظ الآية';
  };

  // تقليب صفحات المصحف بالسحب على الموبايل
  document.addEventListener('touchstart', function (e) {
    if (surahViewMode !== 'mushaf') return;
    if (!e.target.closest || !e.target.closest('#mushaf-view')) return;
    window.__mushafTouchX = e.touches[0].clientX;
  }, { passive: true });
  document.addEventListener('touchend', function (e) {
    if (window.__mushafTouchX === undefined) return;
    const dx = e.changedTouches[0].clientX - window.__mushafTouchX;
    window.__mushafTouchX = undefined;
    if (Math.abs(dx) < 60) return;
    if (dx < 0) window.mushafNextPage(); else window.mushafPrevPage();
  }, { passive: true });

  async function openSurah(id, name, noPush) {
    if (!noPush && typeof navPushState === 'function') navPushState();
    currentSurahNum = id;
    currentSurahName = name;
    inlineTafsirOn = false;
    const inlineTgl = document.getElementById('inline-tafsir-toggle');
    if (inlineTgl) inlineTgl.classList.remove('active');
  
    document.getElementById('surah-list-container').style.display = 'none';
    document.getElementById('surah-reading-container').style.display = 'block';
    document.getElementById('quran-back-btn').style.display = 'inline-block';
    document.getElementById('quran-header-title').innerHTML = `[[i:book]] سورة ${name}`;
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
    updateAudioSource();
    mushafPage = SURAH_START_PAGE[id - 1] || 1;
    setSurahViewMode('mushaf');
  
    const textDisplay = document.getElementById('surah-text-content');
    textDisplay.innerText = "جاري تحميل الآيات المباركة...";
    syncTajweedModeUI();
  
    try {
      const [data, tjRules] = await Promise.all([
        fetch(`https://api.alquran.cloud/v1/surah/${id}`).then(r => r.json()),
        (tajweedOn() ? fetchTajweedChapter(id).catch(() => null) : Promise.resolve(null))
      ]);
      let surahHtml = "";
      
      if (id !== 1 && id !== 9) {
        surahHtml += `<div class="quran-bismillah">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>`;
      }

      let bmMap = {};
      try { bmMap = JSON.parse(localStorage.getItem('alhoda-ayah-bookmarks') || '{}') || {}; } catch (e) {}

      data.data.ayahs.forEach(a => {
        let text = a.text;
        let dropped = 0;
        if (id !== 1 && id !== 9 && a.numberInSurah === 1) {
          // شيل البسملة من أول آية (بأي شكل من أشكال الرسم العثماني)
          const bare = text.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '');
          if (bare.indexOf('بسم') === 0) {
            const before = countBaseLetters(text);
            text = text.replace(/^\S+\s+\S+\s+\S+\s+\S+\s*/, '');
            dropped = 0; // أحكام التجويد منشورة لكل آية بدون البسملة، والنص بعد الحذف يطابقها
          }
        }
        const rules = (tjRules && tajweedOn()) ? tjRules[a.numberInSurah] : null;
        const shown = rules ? colorizeAyah(text, rules, dropped) : escapeAyahHtml(text);
        const marked = bmMap[id + ':' + a.numberInSurah] ? ' on' : '';

        surahHtml += `
          <div class="ayah-block" id="ayah-card-${id}-${a.numberInSurah}" onclick="ayahBlockTap(event, ${id}, ${a.numberInSurah})">
            <button class="ayah-bm${marked}" type="button" aria-label="حفظ الآية" onclick="toggleAyahBookmark(event, ${id}, ${a.numberInSurah})">[[i:bookmark]]</button>
            <div class="ayah-block-text">${shown}<span class="ayah-rosette">${toArabicDigits(a.numberInSurah)}</span></div>
          </div>`;
      });
  
      textDisplay.innerHTML = surahHtml;
      setTimeout(function () { try { updateQuranPosition(); } catch (e) {} }, 300);
    } catch (err) {
      textDisplay.innerText = "تعذر تحميل الآيات، يرجى التحقق من الاتصال بالإنترنت.";
    }
  }
  
  // =============================================
  // زر الرجوع في الموبايل: يرجع خطوة جوّه الموقع زي التطبيقات
  // =============================================
  let alhudaBackDepth = 0;
  function navPushState() {
    if (window.__navSilent || !window.__alhudaStarted) return;
    // سجل واحد بس محفوظ دايمًا: أول ضغطة رجوع تتفهم جوّه الموقع
    if (alhudaBackDepth > 0) return;
    alhudaBackDepth++;
    try { history.pushState({ alhuda: alhudaBackDepth }, ''); } catch (e) {}
  }
  window.navPushState = navPushState;

  function visibleOverlays() {
    return Array.prototype.slice.call(document.querySelectorAll('.modal-overlay'))
      .filter(m => m.style.display && m.style.display !== 'none');
  }

  function closeTopmostOverlay() {
    if (document.getElementById('qword-menu')) { closeWordMenu(); return true; }
    const ayahSheet = document.getElementById('ayah-sheet');
    if (ayahSheet && ayahSheet.style.display === 'flex') { closeAyahSheet(); return true; }
    const idx = document.getElementById('quran-index-sheet');
    if (idx && idx.style.display === 'flex') { closeQuranIndex(); return true; }
    const more = document.getElementById('more-sheet');
    if (more && more.style.display === 'flex') { closeMoreSheet(); return true; }
    const mods = visibleOverlays();
    if (mods.length) { mods[mods.length - 1].style.display = 'none'; return true; }
    const quranView = document.getElementById('view-quran');
    const reading = document.getElementById('surah-reading-container');
    if (quranView && quranView.classList.contains('active-view') && reading && reading.style.display !== 'none') {
      backToSurahList();
      return true;
    }
    return false;
  }

  // زر الرجوع: نستخدم Navigation API لو موجودة (كروم/برايف) عشان نمنع الخروج من القارئ
  function alhudaHandleBack() {
    if (document.body.classList.contains('focus-mode')) return true;
    if (closeTopmostOverlay()) return true;
    const active = document.querySelector('.view-section.active-view');
    const id = active ? active.id.replace('view-', '') : 'home';
    if (id !== 'home') { showSection('home'); return true; }
    return false;
  }
  window.__alhudaHandleBack = alhudaHandleBack;

  const alhudaHasNavApi = !!(window.navigation && window.navigation.addEventListener);
  if (alhudaHasNavApi) {
    window.navigation.addEventListener('navigate', function (e) {
      if (e.navigationType !== 'traverse') return;
      window.__navSilent = true;
      try {
        if (!alhudaHandleBack()) return;
        e.intercept({
          handler: function () {
            // نرجّع سجل جديد مكان اللي اتحرك عشان الموضع يفضل زي ما هو
            alhudaBackDepth++;
            try { history.pushState({ alhuda: alhudaBackDepth }, ''); } catch (err) {}
            return Promise.resolve();
          }
        });
      } finally {
        setTimeout(function () { window.__navSilent = false; }, 0);
      }
    });
  }

  window.addEventListener('popstate', function () {
    if (alhudaHasNavApi) return;
    window.__navSilent = true;
    try {
      if (alhudaHandleBack()) { alhudaPushSentinel(); return; }
      alhudaBackDepth = Math.max(0, alhudaBackDepth - 1);
    } finally {
      setTimeout(function () { window.__navSilent = false; }, 0);
    }
  });
  // تثبيت التطبيق على الشاشة الرئيسية
  let alhudaInstallEvent = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    alhudaInstallEvent = e;
    const b = document.getElementById('install-app-btn');
    if (b) b.style.display = 'flex';
  });
  window.installAlhuda = async function () {
    if (!alhudaInstallEvent) {
      alert('لتثبيت الهدى: افتح قائمة المتصفح (⋮) واختر «إضافة إلى الشاشة الرئيسية» أو «تثبيت التطبيق».');
      return;
    }
    try {
      alhudaInstallEvent.prompt();
      await alhudaInstallEvent.userChoice;
    } catch (e) {}
    alhudaInstallEvent = null;
    const b = document.getElementById('install-app-btn');
    if (b) b.style.display = 'none';
  };
  window.addEventListener('appinstalled', function () {
    const b = document.getElementById('install-app-btn');
    if (b) b.style.display = 'none';
  });

  // =============================================
  // التجويد الملون: ألوان الأحكام فوق نفس نص الآيات بدون تغيير أي حرف
  // =============================================
  function tajweedOn() {
    try { return localStorage.getItem('alhoda-tajweed') !== '0'; } catch (e) { return true; }
  }
  function syncTajweedModeUI() {
    const on = tajweedOn();
    const cb = document.getElementById('tj-mode-color'), pb = document.getElementById('tj-mode-plain');
    if (cb) cb.classList.toggle('active', on);
    if (pb) pb.classList.toggle('active', !on);
  }
  window.syncTajweedModeUI = syncTajweedModeUI;
  window.setTajweedMode = function (mode) {
    try { localStorage.setItem('alhoda-tajweed', mode === 'plain' ? '0' : '1'); } catch (e) {}
    syncTajweedModeUI();
    if (currentSurahNum) openSurah(currentSurahNum, currentSurahName, true);
  };

  const TAJ_MARKS = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640\u200C\u200D\u2060\uFEFF\u0653-\u0655]/g;
  const TAJ_CLASSES = {
    ham_wasl: 'tj-grey', laam_shamsiyah: 'tj-grey', silent: 'tj-grey',
    madda_normal: 'tj-blue', madda_permissible: 'tj-blue2', madda_obligatory: 'tj-navy',
    madda_necessary: 'tj-navy', madda_obligatory_monfasel: 'tj-navy', madda_obligatory_mottasel: 'tj-navy',
    qalaqah: 'tj-red', ghunnah: 'tj-orange',
    ikhafa: 'tj-purple', ikhafa_shafawi: 'tj-purple',
    iqlab: 'tj-cyan',
    idgham_ghunnah: 'tj-green', idgham_wo_ghunnah: 'tj-green', idgham_shafawi: 'tj-green',
    idgham_mutajanisayn: 'tj-green', idgham_mutaqaribayn: 'tj-green'
  };
  const TAJ_NORM = { '\u06CC': '\u064A', '\u06A9': '\u0643', '\u06AA': '\u0643', '\u06D2': '\u064A' };

  function countBaseLetters(t) {
    return (t.replace(TAJ_MARKS, '').replace(/\s/g, '')).length;
  }
  function escapeAyahHtml(t) {
    return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function parseTajweedChapter(payload) {
    const out = {};
    (payload.verses || []).forEach(v => {
      let raw = v.text_uthmani_tajweed || '';
      raw = raw.replace(/<span class=end>[\s\S]*?<\/span>/g, '');
      const rules = [];
      let cls = null, i = 0;
      while (i < raw.length) {
        if (raw.startsWith('<tajweed class=', i)) {
          const gt = raw.indexOf('>', i);
          cls = raw.slice(i + 15, gt).trim();
          i = gt + 1;
          continue;
        }
        if (raw.startsWith('</tajweed>', i)) { cls = null; i += 10; continue; }
        if (raw[i] === '<') { const gt2 = raw.indexOf('>', i); i = gt2 < 0 ? raw.length : gt2 + 1; continue; }
        const bare = raw[i].replace(TAJ_MARKS, '');
        if (bare.trim()) rules.push({ ch: bare, rule: cls || '' });
        i++;
      }
      const ayahNo = v.verse_number || (v.verse_key ? parseInt(String(v.verse_key).split(':')[1], 10) : null);
      if (ayahNo) out[ayahNo] = rules;
    });
    return out;
  }

  async function fetchTajweedChapter(n) {
    const key = 'alhoda-tj-' + n;
    try {
      const cached = localStorage.getItem(key);
      if (cached) return JSON.parse(cached);
    } catch (e) {}
    const res = await fetch('https://api.quran.com/api/v4/quran/verses/uthmani_tajweed?chapter_number=' + n);
    if (!res.ok) throw new Error('tajweed http ' + res.status);
    const map = parseTajweedChapter(await res.json());
    try { localStorage.setItem(key, JSON.stringify(map)); } catch (e) {}
    return map;
  }

  // محاذاة الحروف الأساس بين نص الموقع ونص الأحكام (LCS) — عشان أي آية تتلوّن
  function alignRules(siteBase, tjBase) {
    const n = siteBase.length, m = tjBase.length;
    const map = new Array(n).fill('');
    if (!m) return map;
    if (n === m) { for (let i = 0; i < n; i++) map[i] = tjBase[i].cls || ''; return map; }
    if (n * m > 40000) {
      for (let i = 0; i < n; i++) { const j = Math.round(i * (m - 1) / Math.max(n - 1, 1)); map[i] = (tjBase[j] && tjBase[j].cls) || ''; }
      return map;
    }
    const dp = [];
    for (let i = 0; i <= n; i++) dp.push(new Int16Array(m + 1));
    for (let i = n - 1; i >= 0; i--) {
      for (let j = m - 1; j >= 0; j--) {
        dp[i][j] = siteBase[i] === tjBase[j].ch ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
    let i = 0, j = 0;
    while (i < n && j < m) {
      if (siteBase[i] === tjBase[j].ch) { map[i] = tjBase[j].cls || ''; i++; j++; }
      else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
      else j++;
    }
    return map;
  }

  // يلوّن نص الآية كما هو، بلون واحد لكل كلمة (تقسيم الكلمة يكسر التشكيل ويُظهر مربعات)
  function colorizeAyah(text, rules, skip) {
    if (!rules || !text) return escapeAyahHtml(text || '');
    const r = skip ? rules.slice(skip) : rules;
    const chars = Array.from(text);
    const siteBase = [], tjBase = [];
    for (const ch of chars) { const b = ch.replace(TAJ_MARKS, ''); if (b.trim()) siteBase.push(b); }
    for (let k = 0; k < r.length; k++) {
      const ch = (r[k] && r[k].ch) || '';
      tjBase.push({ ch: ch, cls: TAJ_CLASSES[(r[k] && r[k].rule) || ''] || '' });
    }
    const ruleAt = alignRules(siteBase, tjBase);
    let bi = 0;
    let html = '', word = '', counts = null;
    const flush = () => {
      if (!word) return;
      let best = '', bestN = 0;
      if (counts) for (const k in counts) { if (counts[k] > bestN) { best = k; bestN = counts[k]; } }
      html += best ? '<span class="' + best + '">' + escapeAyahHtml(word) + '</span>' : escapeAyahHtml(word);
      word = ''; counts = null;
    };
    for (let k = 0; k < chars.length; k++) {
      if (/\s/.test(chars[k])) { flush(); html += escapeAyahHtml(chars[k]); continue; }
      word += chars[k];
      const bare = chars[k].replace(TAJ_MARKS, '');
      if (bare.trim()) {
        const cls = ruleAt[bi] || '';
        bi++;
        if (cls) { counts = counts || {}; counts[cls] = (counts[cls] || 0) + 1; }
      }
    }
    flush();
    return html;
  }

  // =============================================
  // وضع القراءة بملء الشاشة (تركيز)
  // =============================================
  window.toggleFocusMode = function () {
    const on = !document.body.classList.contains('focus-mode');
    if (on) {
      if (typeof navPushState === 'function') navPushState();
      document.body.classList.add('focus-mode');
      const btn = document.getElementById('focus-exit-btn');
      if (btn) btn.style.display = 'flex';
      window.scrollTo({ top: 0, behavior: 'auto' });
    } else {
      exitFocusMode();
    }
    setTimeout(function () { try { updateQuranPosition(); } catch (e) {} }, 200);
  };
  function exitFocusMode() {
    document.body.classList.remove('focus-mode');
    const btn = document.getElementById('focus-exit-btn');
    if (btn) btn.style.display = 'none';
  }
  window.exitFocusMode = exitFocusMode;

  // =============================================
  // فهرس القرآن: السور والأرباع + شريط الموضع
  // =============================================
  let qidxActiveTab = 'surah';
  const QURAN_ORDINALS = ['الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن','التاسع','العاشر','الحادي عشر','الثاني عشر','الثالث عشر','الرابع عشر','الخامس عشر','السادس عشر','السابع عشر','الثامن عشر','التاسع عشر','العشرون','الحادي والعشرون','الثاني والعشرون','الثالث والعشرون','الرابع والعشرون','الخامس والعشرون','السادس والعشرون','السابع والعشرون','الثامن والعشرون','التاسع والعشرون','الثلاثون'];
  const RUB_NAMES = ['ربع', 'نصف', 'ثلاثة أرباع', 'أرباع'];

  function quranMeta() { return window.QURAN_META || { surahs: [], quarters: [] }; }

  window.toggleQuranTools = function () {
    const p = document.getElementById('quran-tools-panel');
    const b = document.getElementById('quran-tools-btn');
    if (!p) return;
    const isOpen = p.style.display !== 'none';
    p.style.display = isOpen ? 'none' : 'block';
    if (b) b.classList.toggle('active', !isOpen);
  };

  window.openQuranIndex = function () {
    if (typeof navPushState === 'function') navPushState();
    const sh = document.getElementById('quran-index-sheet');
    if (!sh) return;
    sh.style.display = 'flex';
    qidxTab(qidxActiveTab);
  };
  window.closeQuranIndex = function () {
    const sh = document.getElementById('quran-index-sheet');
    if (sh) sh.style.display = 'none';
  };

  window.qidxTab = function (tab) {
    qidxActiveTab = tab;
    const bs = document.getElementById('qidx-tab-surah');
    const br = document.getElementById('qidx-tab-rub');
    if (bs) bs.classList.toggle('active', tab === 'surah');
    if (br) br.classList.toggle('active', tab === 'rub');
    const q = document.getElementById('qidx-search');
    if (q) { q.value = ''; q.placeholder = tab === 'surah' ? 'ابحث باسم السورة' : 'ابحث برقم الجزء أو الحزب'; }
    renderQuranIndex('');
  };

  window.qidxFilter = function (v) { renderQuranIndex(v.trim()); };

  function renderQuranIndex(filter) {
    const list = document.getElementById('qidx-list');
    if (!list) return;
    const meta = quranMeta();
    let html = '';
    if (qidxActiveTab === 'surah') {
      meta.surahs.forEach(su => {
        if (filter && su.name.indexOf(filter) < 0 && String(su.n).indexOf(filter) < 0) return;
        html += '<button type="button" class="qidx-row" onclick="jumpToSurah(' + su.n + ')">' +
          '<span class="qidx-row-main">سورة ' + su.name + '</span>' +
          '<span class="qidx-row-sub">' + toArabicDigits(su.ayahs) + ' آية · صفحة ' + toArabicDigits(su.page) + '</span></button>';
      });
    } else {
      meta.quarters.forEach(q => {
        const juz = QURAN_ORDINALS[q.juz - 1] || q.juz;
        const label = 'الجزء ' + juz + ' · ' + RUB_NAMES[q.inHizb - 1] + ' الحزب ' + toArabicDigits(q.hizb);
        const su = meta.surahs[q.surah - 1];
        const sub = (su ? su.name : '') + ' · آية ' + toArabicDigits(q.ayah) + ' · صفحة ' + toArabicDigits(q.page);
        if (filter && label.indexOf(filter) < 0 && sub.indexOf(filter) < 0 && String(q.juz).indexOf(filter) < 0) return;
        html += '<button type="button" class="qidx-row" onclick="jumpToQuarter(' + q.rub + ')">' +
          '<span class="qidx-row-main">' + label + '</span><span class="qidx-row-sub">' + sub + '</span></button>';
      });
    }
    list.innerHTML = html || '<div class="qidx-empty">لا نتائج</div>';
  }

  window.jumpToSurah = function (n) {
    const meta = quranMeta();
    const su = meta.surahs[n - 1];
    closeQuranIndex();
    openSurah(n, su ? su.name : surahNames[n - 1]);
  };

  window.jumpToQuarter = async function (rub) {
    const meta = quranMeta();
    const q = meta.quarters.find(x => x.rub === rub);
    if (!q) return;
    closeQuranIndex();
    const su = meta.surahs[q.surah - 1];
    await openSurah(q.surah, su ? su.name : surahNames[q.surah - 1]);
    setTimeout(() => {
      const el = document.getElementById('ayah-card-' + q.surah + '-' + q.ayah);
      if (el) el.scrollIntoView({ block: 'start', behavior: 'auto' });
      updateQuranPosition();
    }, 500);
  };

  function quarterOf(surah, ayah) {
    const qs = quranMeta().quarters;
    let found = null;
    for (const q of qs) {
      if (q.surah < surah || (q.surah === surah && q.ayah <= ayah)) found = q; else break;
    }
    return found;
  }

  function updateQuranPosition() {
    const bar = document.getElementById('quran-pos-text');
    if (!bar) return;
    const cards = document.querySelectorAll('#surah-text-content .ayah-block');
    if (!cards.length) return;
    let current = cards[0];
    for (const c of cards) { if (c.getBoundingClientRect().top <= 140) current = c; else break; }
    const m = (current.id || '').match(/ayah-card-(\d+)-(\d+)/);
    if (!m) return;
    const q = quarterOf(+m[1], +m[2]);
    if (!q) return;
    bar.textContent = 'الجزء ' + (QURAN_ORDINALS[q.juz - 1] || q.juz) + ' · ' + RUB_NAMES[q.inHizb - 1] + ' الحزب ' + toArabicDigits(q.hizb);
  }
  window.updateQuranPosition = updateQuranPosition;

  let qposTick = null;
  window.addEventListener('scroll', function () {
    if (qposTick) return;
    qposTick = setTimeout(function () { qposTick = null; try { updateQuranPosition(); } catch (e) {} }, 220);
  }, { passive: true });

  //  سيرفرات القراء (مع إضافة ياسر الدوسري)
  function updateAudioSource() {
    const formattedNum = String(currentSurahNum).padStart(3, '0');
    const reciterSelect = document.getElementById('reciter-select');
    if (!reciterSelect) return;
    const reciter = reciterSelect.value;
    const reciterName = reciterSelect.options[reciterSelect.selectedIndex].text;
  
    const audioTitle = document.getElementById('audio-title-display');
    if (audioTitle) audioTitle.innerText = `استماع لسورة ${currentSurahName} (${reciterName})`;
  
    const serverMap = {
      lhdan: `https://server8.mp3quran.net/lhdan/${formattedNum}.mp3`,

      qtm: `https://server6.mp3quran.net/qtm/${formattedNum}.mp3`,
      rkrd: `https://server11.mp3quran.net/rkrd/${formattedNum}.mp3`,
      husr: `https://server13.mp3quran.net/husr/${formattedNum}.mp3`,
      husr_mjwd: `https://cdn.mp3quran.net/audio/mahmoud-husary/r2/${formattedNum}.mp3`,
      minsh: `https://server10.mp3quran.net/minsh/${formattedNum}.mp3`,
      basit: `https://server7.mp3quran.net/basit/${formattedNum}.mp3`,
      dossari: `https://server11.mp3quran.net/yasser/${formattedNum}.mp3`,
      ajbr: `https://cdn.mp3quran.net/audio/ali-jaber/r1/${formattedNum}.mp3`
    };
  
    const audioPlayer = document.getElementById('main-audio-player');
    if (audioPlayer) {
      audioPlayer.src = serverMap[reciter] || serverMap['husr'];
      audioPlayer.load();
    }
  }
  
  function handleAudioError() { alert('تعذر التشغيل من هذا السيرفر الصوتي، يرجى اختيار قارئ آخر.'); }
  function forcePlayAudio() {
    const audioPlayer = document.getElementById('main-audio-player');
    if (!audioPlayer) return;
    if (audioPlayer.paused) {
      if (alhudaAyahAudio) { try { alhudaAyahAudio.pause(); alhudaAyahAudio = null; } catch (e) {} }
      audioPlayer.play();
      const t = document.getElementById('audio-title-display');
      showQPlayer((t && t.textContent) || ('سورة ' + currentSurahName), 'تلاوة السورة');
    } else audioPlayer.pause();
    setTimeout(updateQPlayerIcon, 120);
  }
  function changeReciter() {
    const sel = document.getElementById('reciter-select');
    if (sel) { try { localStorage.setItem('alhoda-reciter', sel.value); } catch (e) {} }
    updateAudioSource();
  }
  
  function bookmarkCurrentSurah() {
    const bookmarkData = { surahNum: currentSurahNum, surahName: currentSurahName };
    localStorage.setItem('alhoda-quran-bookmark', JSON.stringify(bookmarkData));
    alert(`تم حفظ موضعك في سورة ${currentSurahName} بنجاح!`);
    checkBookmarkUI();
  }
  
  function checkBookmarkUI() {
    const bookmark = JSON.parse(localStorage.getItem('alhoda-quran-bookmark') || 'null');
    const banner = document.getElementById('resume-reading-banner');
    if (bookmark && banner) {
      banner.style.display = 'flex';
      const txt = document.getElementById('resume-surah-text');
      if (txt) txt.innerText = `سورة ${bookmark.surahName}`;
    }
  }
  
  function resumeLastRead() {
    const bookmark = JSON.parse(localStorage.getItem('alhoda-quran-bookmark') || 'null');
    if (bookmark) {
      showSection('quran');
      openSurah(bookmark.surahNum, bookmark.surahName);
    }
  }
  
  function backToSurahList() {
    if (typeof window.stopAllAudio === 'function') window.stopAllAudio();
    document.getElementById('surah-reading-container').style.display = 'none';
    document.getElementById('surah-list-container').style.display = 'block';
    document.getElementById('quran-back-btn').style.display = 'none';
    document.getElementById('quran-header-title').innerHTML = "[[i:book]] المصحف الشريف - اختر السورة";
  }
  
  function playWordMeaning(word) {
    triggerVibration();
    alert(`الكلمة: "${word}"\nانقر على رقم الآية لعرض التفسير الكامل.`);
  }
  
  // =============================================
  // مشغّل واحد فقط + شريط مشغّل سفلي + قائمة الكلمة
  // =============================================
  let alhudaAyahAudio = null;
  let alhudaPlayerLabel = '';

  function qplayerEl() { return document.getElementById('qplayer-bar'); }

  function showQPlayer(title, sub) {
    const bar = qplayerEl();
    if (!bar) return;
    document.getElementById('qplayer-title').textContent = title || '';
    document.getElementById('qplayer-sub').textContent = sub || '';
    bar.style.display = 'flex';
    updateQPlayerIcon();
  }
  function hideQPlayer() {
    const bar = qplayerEl();
    if (bar) bar.style.display = 'none';
  }
  function updateQPlayerIcon() {
    const btn = document.getElementById('qplayer-toggle');
    if (!btn) return;
    const a = alhudaAyahAudio || document.getElementById('main-audio-player');
    const playing = a && !a.paused && !a.ended;
    btn.textContent = playing ? 'إيقاف مؤقت' : 'تشغيل';
    btn.classList.toggle('playing', !!playing);
  }

  window.stopAllAudio = function () {
    const main = document.getElementById('main-audio-player');
    if (main) { try { main.pause(); } catch (e) {} }
    if (alhudaAyahAudio) {
      try { alhudaAyahAudio.pause(); } catch (e) {}
      try { alhudaAyahAudio.src = ''; } catch (e) {}
      alhudaAyahAudio = null;
    }
    hideQPlayer();
  };

  window.qplayerToggle = function () {
    const a = alhudaAyahAudio || document.getElementById('main-audio-player');
    if (!a) return;
    if (a.paused) { a.play().catch(() => {}); } else { a.pause(); }
    setTimeout(updateQPlayerIcon, 120);
  };
  window.qplayerStop = function () { window.stopAllAudio(); };

  // مصادر صوت الآية لكل قارئ (everyayah) — نفس القارئ المختار في الإعدادات
  const AYAH_CDN = {
    lhdan: 'Husary_128kbps',

    qtm: 'Nasser_Alqatami_128kbps',
    rkrd: 'Husary_128kbps',
    husr: 'Husary_128kbps',
    husr_mjwd: 'Husary_Mujawwad_64kbps',
    minsh: 'Minshawy_Murattal_128kbps',
    basit: 'Abdul_Basit_Murattal_192kbps',
    dossari: 'Yasser_Ad-Dussary_128kbps',
    ajbr: 'Ali_Jaber_64kbps'
  };
  function currentReciter() {
    const sel = document.getElementById('reciter-select');
    const v = (sel && sel.value) || localStorage.getItem('alhoda-reciter') || 'lhdan';
    return (v === 'afs') ? 'lhdan' : v;
  }
  function ayahAudioFolder() { return AYAH_CDN[currentReciter()] || 'Yasser_Ad-Dussary_128kbps'; }
  function reciterLabel() {
    const sel = document.getElementById('reciter-select');
    if (sel && sel.selectedIndex >= 0) return sel.options[sel.selectedIndex].text.replace('الشيخ ', '');
    return '';
  }
  function restoreReciterChoice() {
    const saved = localStorage.getItem('alhoda-reciter');
    const sel = document.getElementById('reciter-select');
    if (saved === 'afs') { try { localStorage.setItem('alhoda-reciter', 'lhdan'); } catch (e) {} sel && (sel.value = 'lhdan'); return; }
    if (saved && sel) { sel.value = saved; }
  }
  window.addEventListener('DOMContentLoaded', function () { try { restoreReciterChoice(); } catch (e) {} });


  // صوت الآية: مشغّل واحد فقط، ويبدأ من أول الآية
  function playAyahAudio(surahNum, ayahNum) {
    const main = document.getElementById('main-audio-player');
    if (main) { try { main.pause(); } catch (e) {} }
    if (alhudaAyahAudio) {
      try { alhudaAyahAudio.pause(); } catch (e) {}
      try { alhudaAyahAudio.src = ''; } catch (e) {}
      alhudaAyahAudio = null;
    }
    const folder = ayahAudioFolder();
    const url = `https://everyayah.com/data/${folder}/${String(surahNum).padStart(3, '0')}${String(ayahNum).padStart(3, '0')}.mp3`;
    const fb = `https://cdn.islamic.network/quran/audio/128/ar.husary/${surahNum}${String(ayahNum).padStart(3, '0')}.mp3`;
    const surahLabel = 'سورة ' + (surahNames[surahNum - 1] || surahNum);
    const sub = 'الآية ' + toArabicDigits(ayahNum) + (reciterLabel() ? ' · ' + reciterLabel() : '');

    const a = new Audio(url);
    alhudaAyahAudio = a;
    a.addEventListener('ended', () => { hideQPlayer(); });
    a.addEventListener('pause', updateQPlayerIcon);
    a.addEventListener('play', updateQPlayerIcon);
    a.play().then(() => {
      showQPlayer(surahLabel, sub);
    }).catch(() => {
      const b = new Audio(fb);
      alhudaAyahAudio = b;
      b.addEventListener('ended', () => hideQPlayer());
      b.addEventListener('pause', updateQPlayerIcon);
      b.addEventListener('play', updateQPlayerIcon);
      b.play().then(() => showQPlayer(surahLabel, sub)).catch(() => {
        alhudaAyahAudio = null;
        hideQPlayer();
      });
    });
  }
  window.playAyahAudio = playAyahAudio;

  // =============================================
  // الضغط الطويل على كلمة: معنى الكلمة / استماع / نسخ
  // =============================================
  let qwordPressTimer = null;
  let qwordSuppressClick = false;

  function wordAtPoint(x, y) {
    let range = null;
    if (document.caretRangeFromPoint) range = document.caretRangeFromPoint(x, y);
    else if (document.caretPositionFromPoint) {
      const p = document.caretPositionFromPoint(x, y);
      if (p) { range = document.createRange(); range.setStart(p.offsetNode, p.offset); range.collapse(true); }
    }
    if (!range || !range.startContainer || range.startContainer.nodeType !== 3) return null;
    const node = range.startContainer;
    const text = node.textContent || '';
    let i = Math.min(range.startOffset, text.length);
    let s = i, e = i;
    while (s > 0 && !/\s/.test(text[s - 1])) s--;
    while (e < text.length && !/\s/.test(text[e])) e++;
    const word = text.slice(s, e).replace(/[\u200f\u200e]/g, '').trim();
    if (!word) return null;
    return { word: word };
  }

  window.closeWordMenu = function () {
    const m = document.getElementById('qword-menu');
    if (m) m.remove();
  };

  function showWordMenu(x, y, word, surah, ayah) {
    if (typeof navPushState === 'function') navPushState();
    closeWordMenu();
    const m = document.createElement('div');
    m.id = 'qword-menu';
    m.className = 'qword-menu';
    m.innerHTML = '<div class="qword-head">' + escapeAyahHtml(word) + '</div>' +
      '<button type="button" class="qword-act" data-act="mean">معنى الكلمة</button>' +
      '<button type="button" class="qword-act" data-act="listen">استماع للآية</button>' +
      '<button type="button" class="qword-act" data-act="copy">نسخ الكلمة</button>';
    m.addEventListener('click', function (ev) {
      const b = ev.target.closest('.qword-act');
      if (!b) return;
      ev.stopPropagation();
      const act = b.dataset.act;
      closeWordMenu();
      if (act === 'mean') { openAyahSheet(surah, ayah); ayahSheetTafsir('gharib'); }
      else if (act === 'listen') { playAyahAudio(surah, ayah); }
      else if (act === 'copy') {
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(word);
          else {
            const ta = document.createElement('textarea');
            ta.value = word; document.body.appendChild(ta); ta.select();
            document.execCommand('copy'); ta.remove();
          }
          if (typeof triggerVibration === 'function') triggerVibration(20);
        } catch (e) {}
      }
    });
    document.body.appendChild(m);
    const w = m.offsetWidth || 200, h = m.offsetHeight || 120;
    const left = Math.max(8, Math.min(x - w / 2, window.innerWidth - w - 8));
    const top = Math.max(8, Math.min(y - h - 14, window.innerHeight - h - 8));
    m.style.left = left + 'px';
    m.style.top = top + 'px';
  }

  document.addEventListener('contextmenu', function (e) {
    const t = e.target;
    if (t && t.closest && t.closest('input, textarea')) return;
    e.preventDefault();
  });

  document.addEventListener('touchstart', function (e) {
    const t = e.target;
    if (!t || !t.closest || !t.closest('.ayah-block-text')) return;
    const touch = e.touches[0];
    const block = t.closest('.ayah-block');
    const m = block && (block.id || '').match(/ayah-card-(\d+)-(\d+)/);
    if (!m) return;
    const x = touch.clientX, y = touch.clientY;
    clearTimeout(qwordPressTimer);
    qwordPressTimer = setTimeout(function () {
      const hit = wordAtPoint(x, y);
      if (!hit) return;
      qwordSuppressClick = true;
      if (typeof triggerVibration === 'function') triggerVibration(15);
      showWordMenu(x, y, hit.word, +m[1], +m[2]);
    }, 430);
  }, { passive: true });

  document.addEventListener('touchmove', function () { clearTimeout(qwordPressTimer); }, { passive: true });
  document.addEventListener('touchend', function () { clearTimeout(qwordPressTimer); }, { passive: true });

  document.addEventListener('click', function (e) {
    if (qwordSuppressClick) {
      qwordSuppressClick = false;
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    const menu = document.getElementById('qword-menu');
    if (menu && !menu.contains(e.target)) closeWordMenu();
  }, true);

  // قائمة الكلمة تُفتح من الماوس كمان (للتجربة على الكمبيوتر)
  document.addEventListener('mousedown', function (e) {
    if (e.button !== 0) return;
    const t = e.target;
    if (!t || !t.closest || !t.closest('.ayah-block-text')) return;
    const block = t.closest('.ayah-block');
    const m = block && (block.id || '').match(/ayah-card-(\d+)-(\d+)/);
    if (!m) return;
    const x = e.clientX, y = e.clientY;
    clearTimeout(qwordPressTimer);
    qwordPressTimer = setTimeout(function () {
      const hit = wordAtPoint(x, y);
      if (!hit) return;
      showWordMenu(x, y, hit.word, +m[1], +m[2]);
    }, 430);
  });
  document.addEventListener('mouseup', function () { clearTimeout(qwordPressTimer); });

  // =============================================
  // تفسير داخل صفحة القراءة (بشكل تطبيق وحي)
  // الميسّر + المختصر + معاني الكلمات تحت كل آية
  // =============================================
  const TAFSIR_BOOKS = {
    muyassar:  { slug: 'ar-tafsir-muyassar',       name: 'التفسير الميسّر' },
    mukhtasar: { slug: 'ar-tafsir-al-mukhtasar',   name: 'المختصر في التفسير' },
    gharib:    { slug: 'al-muyassar-fi-al-gharib', name: 'معاني الكلمات' }
  };
  const tafsirSurahCache = {};
  let inlineTafsirOn = false;

  async function loadSurahTafsir(surahNum, bookKey) {
    const book = TAFSIR_BOOKS[bookKey];
    if (!book) return null;
    tafsirSurahCache[surahNum] = tafsirSurahCache[surahNum] || {};
    if (tafsirSurahCache[surahNum][bookKey]) return tafsirSurahCache[surahNum][bookKey];
    const res = await fetch(`https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsir/${book.slug}/${surahNum}.json`);
    if (!res.ok) throw new Error('tafsir fetch failed');
    const rows = await res.json();
    const map = {};
    (Array.isArray(rows) ? rows : []).forEach(r => { map[String(r.ayah)] = r.text; });
    tafsirSurahCache[surahNum][bookKey] = map;
    return map;
  }

  function ensureTafsirSection(panel, surahNum, ayahNum, bookKey, text) {
    const secId = `tp-${surahNum}-${ayahNum}-${bookKey}`;
    let sec = document.getElementById(secId);
    if (!sec) {
      sec = document.createElement('div');
      sec.id = secId;
      sec.className = 'tafsir-block';
      sec.innerHTML = `<div class="tafsir-block-title">${TAFSIR_BOOKS[bookKey].name}</div><div class="tafsir-block-text"></div>`;
      panel.appendChild(sec);
    }
    if (text !== undefined) sec.querySelector('.tafsir-block-text').innerText = text;
    return sec;
  }

  window.toggleAyahTafsir = async function (surahNum, ayahNum, bookKey) {
    triggerVibration();
    const panel = document.getElementById(`tafsir-panel-${surahNum}-${ayahNum}`);
    if (!panel) return;
    const secId = `tp-${surahNum}-${ayahNum}-${bookKey}`;
    let sec = document.getElementById(secId);
    if (sec && sec.dataset.loaded === '1') {
      sec.style.display = sec.style.display === 'none' ? 'block' : 'none';
    } else {
      if (!sec) sec = ensureTafsirSection(panel, surahNum, ayahNum, bookKey, 'جاري تحميل التفسير...');
      sec.style.display = 'block';
      try {
        const map = await loadSurahTafsir(surahNum, bookKey);
        const txt = (map && map[String(ayahNum)]) || 'لا يوجد تفسير لهذه الآية في هذا الكتاب.';
        sec.querySelector('.tafsir-block-text').innerText = txt;
        sec.dataset.loaded = '1';
      } catch (e) {
        sec.querySelector('.tafsir-block-text').innerText = 'تعذر تحميل التفسير، تحقق من الاتصال بالإنترنت.';
      }
    }
    const anyVisible = [...panel.querySelectorAll('.tafsir-block')].some(el => el.style.display !== 'none');
    panel.style.display = anyVisible ? 'block' : 'none';
  };

  window.toggleInlineTafsir = async function (btn) {
    triggerVibration();
    inlineTafsirOn = !inlineTafsirOn;
    if (btn) btn.classList.toggle('active', inlineTafsirOn);
    if (!inlineTafsirOn) {
      document.querySelectorAll('.ayah-tafsir-panel').forEach(p => {
        p.style.display = 'none';
        p.querySelectorAll('.tafsir-block').forEach(b => { b.style.display = 'none'; });
      });
      return;
    }
    const sn = currentSurahNum;
    if (btn) btn.innerHTML = '[[i:clock]] جاري تحميل التفسير...';
    try {
      await Promise.all([loadSurahTafsir(sn, 'muyassar'), loadSurahTafsir(sn, 'mukhtasar')]);
    } catch (e) { /* نكمل باللي اتحمّل */ }
    if (btn) btn.innerHTML = '[[i:book]] التفسير تحت الآيات (الميسّر + المختصر)';
    document.querySelectorAll('.ayah-card').forEach(card => {
      const ayahNum = card.id.split('-').pop();
      const panel = document.getElementById(`tafsir-panel-${sn}-${ayahNum}`);
      if (!panel) return;
      ['muyassar', 'mukhtasar'].forEach(bookKey => {
        const map = (tafsirSurahCache[sn] || {})[bookKey] || {};
        const txt = map[String(ayahNum)] || 'لا يوجد تفسير لهذه الآية في هذا الكتاب.';
        const sec = ensureTafsirSection(panel, sn, ayahNum, bookKey, txt);
        sec.dataset.loaded = '1';
        sec.style.display = 'block';
      });
      panel.style.display = 'block';
    });
  };

  function openTafsirModal(surahNum, ayahNum) {
    selectedAyahForTafsir = ayahNum;
    document.getElementById('tafsir-verse-title').innerText = `تفسير سورة ${currentSurahName} - الآية (${ayahNum})`;
    document.getElementById('tafsir-modal').style.display = 'flex';
    loadVerseTafsir();
    playAyahAudio(surahNum, ayahNum);
  }
  
  function closeTafsirModal() { document.getElementById('tafsir-modal').style.display = 'none'; }
  
  //  التفسير الحقيقي من API
  async function loadVerseTafsir() {
    const source = document.getElementById('tafsir-source-select').value;
    const contentBody = document.getElementById('tafsir-content-body');
    contentBody.innerText = "جاري تحميل التفسير...";
  
    const slugMap = {
      saadi: 'ar-tafsir-as-saadi',
      muyassar: 'ar-tafsir-muyassar',
      jalalayn: 'ar-tafsir-al-jalalayn',
      mukhtasar: 'ar-tafsir-al-mukhtasar',
      wasit: 'ar-tafsir-al-wasit',
      gharib: 'al-muyassar-fi-al-gharib',
      ibnkathir: 'ar-tafsir-ibn-kathir',
      tabari: 'ar-tafsir-al-tabari',
      baghawi: 'ar-tafsir-al-baghawi',
      thaalibi: 'ar-tafsir-al-tha-alibi',
      jamiwajiz: 'ar-tafsir-al-jami-al-wajiz'
    };
    const slug = slugMap[source] || 'ar-tafsir-muyassar';
    const url = `https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsir/${slug}/${currentSurahNum}/${selectedAyahForTafsir}.json`;
  
    try {
      // جلب نص الآية
      const ayahRes = await fetch(`https://api.alquran.cloud/v1/ayah/${currentSurahNum}:${selectedAyahForTafsir}`);
      const ayahData = await ayahRes.json();
      const ayahText = ayahData?.data?.text || '';
  
      // جلب التفسير
      const res = await fetch(url);
      if (!res.ok) throw new Error('Tafsir not found');
      const data = await res.json();
      const tafsirText = data.text || 'لم يتم العثور على التفسير.';
      contentBody.innerHTML = `<strong>نص الآية:</strong><br>${ayahText}<br><br><strong>التفسير:</strong><br>${tafsirText}`;
    } catch (e) {
      console.error('Tafsir error:', e);
      contentBody.innerText = "تعذر تحميل التفسير من هذا المصدر حالياً، جرب مصدر آخر من القائمة.";
    }
  }
  
  // =============================================
  // 7. الأذكار الكاملة الـ 5
  // =============================================
  const azkarDatabase = {
    morning: {
      title: "أذكار الصباح",
      icon: "[[i:sun]]",
      desc: "تُقال بعد الفجر حتى الشروق",
      items: [
        { text: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ. اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ وَلَا يَئُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ", fadhyl: "من قالها حين يصبح أُجير من الجن حتى يمسي", count: 1 },
        { text: "قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ", fadhyl: "من قالها مع المعوذتين كفته من كل شيء", count: 3 },
        { text: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِنْ شَرِّ مَا خَلَقَ ۝ وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ", fadhyl: "من قالها مع الإخلاص والناس كفته من كل شيء", count: 3 },
        { text: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَهِ النَّاسِ ۝ مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ", fadhyl: "من قالها مع الإخلاص والفلق كفته من كل شيء", count: 3 },
        { text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ", fadhyl: "دعاء بداية اليوم", count: 1 },
        { text: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ", fadhyl: "سيد الاستغفار - من قالها موقناً ومات دخل الجنة", count: 1 },
        { text: "اللَّهُمَّ إِنِّي أَصْبَحْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ", fadhyl: "من قالها أعتقه الله من النار", count: 4 },
        { text: "اللَّهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ", fadhyl: "من قالها فقد أدى شكر يومه", count: 1 },
        { text: "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ", fadhyl: "من قالها كفاه الله ما أهمه من الدنيا والآخرة", count: 7 },
        { text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ", fadhyl: "لم يضره شيء", count: 3 },
        { text: "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا", fadhyl: "كان حقاً على الله أن يرضيه يوم القيامة", count: 3 },
        { text: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ", fadhyl: "دعاء جامع لصلاح الحال", count: 1 },
        { text: "أَصْبَحْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ", fadhyl: "تجديد الإيمان والفطرة", count: 1 },
        { text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ", fadhyl: "من أعظم الأذكار وأجرها عظيم", count: 3 },
        { text: "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ", fadhyl: "دعاء العافية", count: 3 },
        { text: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَهَ إِلَّا أَنْتَ", fadhyl: "حصن من الكفر والفقر وعذاب القبر", count: 3 },
        { text: "اللَّهُمَّ إِنَّا نَعُوذُ بِكَ مِنْ أَنْ نُشْرِكَ بِكَ شَيْئًا نَعْلَمُهُ، وَنَسْتَغْفِرُكَ لِمَا لَا نَعْلَمُهُ", fadhyl: "كان أبو موسى الأشعري يأمر بها ويعلّمها الناس — صحّحها الألباني في صحيح الأدب المفرد", count: 3 },
        { text: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَأَعُوذُ بِكَ مِنَ الْعَجْزِ وَالْكَسَلِ، وَأَعُوذُ بِكَ مِنَ الْجُبْنِ وَالْبُخْلِ، وَأَعُوذُ بِكَ مِنْ غَلَبَةِ الدَّيْنِ وَقَهْرِ الرِّجَالِ", fadhyl: "كان النبي ﷺ يتعوذ بها — رواه البخاري (٦٣٦٩)", count: 3 },
        { text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ وَمِنْ خَلْفِي وَعَنْ يَمِينِي وَعَنْ شِمَالِي وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي", fadhyl: "دعاء شامل للحفظ والعافية", count: 1 },
        { text: "اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ، فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءًا أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ", fadhyl: "استعاذة جامعة من شرور النفس والشيطان", count: 1 },
        { text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ", fadhyl: "لم يضره شيء في ذلك اليوم", count: 3 },
        { text: "اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى نَبِيِّنَا مُحَمَّدٍ", fadhyl: "من صلى عليّ حين يصبح وحين يمسي أدركته شفاعتي", count: 10 },
        { text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ", fadhyl: "من قالها 100 مرة كانت له عدل عشر رقاب", count: 100 },
        { text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ", fadhyl: "من قالها 100 مرة حُطّت خطاياه وإن كانت مثل زبد البحر", count: 100 },
        { text: "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ", fadhyl: "الاستغفار يفتح الأرزاق ويغفر الذنوب", count: 100 }
      ]
    },
    evening: {
      title: "أذكار المساء",
      icon: "[[i:moon]]",
      desc: "تُقال بعد العصر حتى المغرب",
      items: [
        { text: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ. اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ وَلَا يَئُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ", fadhyl: "من قالها حين يمسي أُجير من الجن حتى يصبح", count: 1 },
        { text: "قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ", fadhyl: "من قالها مع المعوذتين كفته من كل شيء", count: 3 },
        { text: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِنْ شَرِّ مَا خَلَقَ ۝ وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ", fadhyl: "من قالها مع الإخلاص والناس كفته من كل شيء", count: 3 },
        { text: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَهِ النَّاسِ ۝ مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ", fadhyl: "من قالها مع الإخلاص والفلق كفته من كل شيء", count: 3 },
        { text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا", fadhyl: "دعاء بداية المساء", count: 1 },
        { text: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ", fadhyl: "سيد الاستغفار - من قالها موقناً ومات دخل الجنة", count: 1 },
        { text: "اللَّهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ", fadhyl: "من قالها أعتقه الله من النار", count: 4 },
        { text: "اللَّهُمَّ مَا أَمْسَى بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ", fadhyl: "من قالها فقد أدى شكر ليلته", count: 1 },
        { text: "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ", fadhyl: "من قالها كفاه الله ما أهمه", count: 7 },
        { text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ", fadhyl: "لم يضره شيء", count: 3 },
        { text: "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا", fadhyl: "كان حقاً على الله أن يرضيه يوم القيامة", count: 3 },
        { text: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ", fadhyl: "دعاء جامع لصلاح الحال", count: 1 },
        { text: "أَمْسَيْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ", fadhyl: "تجديد الإيمان والفطرة", count: 1 },
        { text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ", fadhyl: "من أعظم الأذكار وأجرها عظيم", count: 3 },
        { text: "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ", fadhyl: "دعاء العافية", count: 3 },
        { text: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَهَ إِلَّا أَنْتَ", fadhyl: "حصن من الكفر والفقر وعذاب القبر", count: 3 },
        { text: "اللَّهُمَّ إِنَّا نَعُوذُ بِكَ مِنْ أَنْ نُشْرِكَ بِكَ شَيْئًا نَعْلَمُهُ، وَنَسْتَغْفِرُكَ لِمَا لَا نَعْلَمُهُ", fadhyl: "كان أبو موسى الأشعري يأمر بها ويعلّمها الناس — صحّحها الألباني في صحيح الأدب المفرد", count: 3 },
        { text: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَأَعُوذُ بِكَ مِنَ الْعَجْزِ وَالْكَسَلِ، وَأَعُوذُ بِكَ مِنَ الْجُبْنِ وَالْبُخْلِ، وَأَعُوذُ بِكَ مِنْ غَلَبَةِ الدَّيْنِ وَقَهْرِ الرِّجَالِ", fadhyl: "كان النبي ﷺ يتعوذ بها — رواه البخاري (٦٣٦٩)", count: 3 },
      { text: "اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ، فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءًا أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ", fadhyl: "استعاذة جامعة من شرور النفس والشيطان", count: 1 },
      { text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ", fadhyl: "لم يضره شيء في تلك الليلة", count: 3 },
      { text: "اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى نَبِيِّنَا مُحَمَّدٍ", fadhyl: "من صلى عليّ حين يصبح وحين يمسي أدركته شفاعتي", count: 10 },
      { text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ", fadhyl: "من قالها 100 مرة كانت له عدل عشر رقاب", count: 100 },
      { text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ", fadhyl: "من قالها 100 مرة حُطّت خطاياه", count: 100 },
      { text: "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ", fadhyl: "الاستغفار يفتح الأرزاق ويغفر الذنوب", count: 100 }
    ]
  },
  sleep: {
    title: "أذكار النوم",
    icon: "[[i:bed]]",
    desc: "تُقال قبل النوم",
    items: [
      { text: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا", fadhyl: "ذكر عند النوم", count: 1 },
      { text: "اللَّهُمَّ بِاسْمِكَ أَحْيَا وَأَمُوتُ", fadhyl: "ذكر عند النوم", count: 1 },
      { text: "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ", fadhyl: "من قالها ثلاثاً عند النوم", count: 3 },
      { text: "سُبْحَانَ اللَّهِ (33) وَالْحَمْدُ لِلَّهِ (33) وَاللَّهُ أَكْبَرُ (34)", fadhyl: "خير من خادم - تسبيح فاطمة", count: 1 },
      { text: "اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَوَجَّهْتُ وَجْهِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ، رَغْبَةً وَرَهْبَةً إِلَيْكَ، لَا مَلْجَأَ وَلَا مَنْجَا مِنْكَ إِلَّا إِلَيْكَ، آمَنْتُ بِكِتَابِكَ الَّذِي أَنْزَلْتَ، وَبِنَبِيِّكَ الَّذِي أَرْسَلْتَ", fadhyl: "من قالها ومات من ليلته مات على الفطرة", count: 1 },
      { text: "بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، فَإِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ", fadhyl: "دعاء عند النوم", count: 1 },
      { text: "اللَّهُمَّ إِنَّكَ خَلَقْتَ نَفْسِي وَأَنْتَ تَوَفَّاهَا، لَكَ مَمَاتُهَا وَمَحْيَاهَا، إِنْ أَحْيَيْتَهَا فَاحْفَظْهَا، وَإِنْ أَمَتَّهَا فَاغْفِرْ لَهَا، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَافِيَةَ", fadhyl: "دعاء للحفظ والمغفرة", count: 1 },
      { text: "اللَّهُمَّ رَبَّ السَّمَاوَاتِ السَّبْعِ وَرَبَّ الْعَرْشِ الْعَظِيمِ، رَبَّنَا وَرَبَّ كُلِّ شَيْءٍ، فَالِقَ الْحَبِّ وَالنَّوَى، وَمُنْزِلَ التَّوْرَاةِ وَالْإِنْجِيلِ وَالْقُرْآنِ، أَعُوذُ بِكَ مِنْ شَرِّ كُلِّ شَيْءٍ أَنْتَ آخِذٌ بِنَاصِيَتِهِ، اللَّهُمَّ أَنْتَ الْأَوَّلُ فَلَيْسَ قَبْلَكَ شَيْءٌ، وَأَنْتَ الْآخِرُ فَلَيْسَ بَعْدَكَ شَيْءٌ، وَأَنْتَ الظَّاهِرُ فَلَيْسَ فَوْقَكَ شَيْءٌ، وَأَنْتَ الْبَاطِنُ فَلَيْسَ دُونَكَ شَيْءٌ، اقْضِ عَنَّا الدَّيْنَ وَأَغْنِنَا مِنَ الْفَقْرِ", fadhyl: "دعاء عظيم عند النوم", count: 1 },
      { text: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا، وَكَفَانَا، وَآوَانَا، فَكَمْ مِمَّنْ لَا كَافِيَ لَهُ وَلَا مُؤْوِيَ", fadhyl: "شكر الله على نعمه", count: 1 },
      { text: "اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ", fadhyl: "دعاء الاستعاذة عند النوم", count: 1 }
    ]
  },
  prayer: {
    title: "أذكار الصلاة",
    icon: "[[i:mosque]]",
    desc: "أذكار بعد الصلوات المفروضة",
    items: [
      { text: "أَسْتَغْفِرُ اللَّهَ (٣ مرات)", fadhyl: "سنة بعد التسليم", count: 3 },
      { text: "اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ", fadhyl: "يُقال بعد الاستغفار", count: 1 },
      { text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، اللَّهُمَّ لَا مَانِعَ لِمَا أَعْطَيْتَ، وَلَا مُعْطِيَ لِمَا مَنَعْتَ، وَلَا يَنْفَعُ ذَا الْجَدِّ مِنْكَ الْجَدُّ", fadhyl: "يُقال بعد كل صلاة", count: 1 },
      { text: "سُبْحَانَ اللَّهِ", fadhyl: "تسبيح بعد الصلاة", count: 33 },
      { text: "الْحَمْدُ لِلَّهِ", fadhyl: "تحميد بعد الصلاة", count: 33 },
      { text: "اللَّهُ أَكْبَرُ", fadhyl: "تكبير بعد الصلاة", count: 33 },
      { text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ", fadhyl: "تمام المائة بعد التسبيح والتحميد والتكبير", count: 1 },
      { text: "آيَةُ الْكُرْسِيِّ: اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ وَلَا يَئُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ", fadhyl: "من قرأها دبر كل صلاة لم يمنعه من دخول الجنة إلا الموت", count: 1 },
      { text: "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ", fadhyl: "وصية النبي ﷺ لمعاذ", count: 1 },
      { text: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْبُخْلِ، وَأَعُوذُ بِكَ مِنَ الْجُبْنِ، وَأَعُوذُ بِكَ أَنْ أُرَدَّ إِلَى أَرْذَلِ الْعُمُرِ، وَأَعُوذُ بِكَ مِنْ فِتْنَةِ الدُّنْيَا، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ", fadhyl: "دعاء بعد الصلاة", count: 1 }
    ]
  },
  waking: {
    title: "أذكار الاستيقاظ",
    icon: "[[i:sunrise]]",
    desc: "تُقال عند الاستيقاظ من النوم",
    items: [
      { text: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ", fadhyl: "ذكر الاستيقاظ", count: 1 },
      { text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ الْعَلِيِّ الْعَظِيمِ، رَبِّ اغْفِرْ لِي", fadhyl: "من تعار من الليل فقالها ثم دعا استُجيب له", count: 1 },
      { text: "الْحَمْدُ لِلَّهِ الَّذِي رَدَّ عَلَيَّ رُوحِي وَعَافَانِي فِي جَسَدِي وَأَذِنَ لِي بِذِكْرِهِ", fadhyl: "ذكر عند الاستيقاظ", count: 1 },
      { text: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ (عند الاستيقاظ من النوم)", fadhyl: "ذكر الاستيقاظ", count: 1 },
      { text: "آيَةُ الْكُرْسِيِّ: اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ وَلَا يَئُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ", fadhyl: "من قرأها عند استيقاظه لم يقربه شيطان حتى يصبح", count: 1 },
      { text: "الْحَمْدُ لِلَّهِ الَّذِي عَافَانِي فِي جَسَدِي، وَرَدَّ عَلَيَّ رُوحِي، وَأَذِنَ لِي بِذِكْرِهِ", fadhyl: "ذكر جامع للاستيقاظ", count: 1 }
    ]
  },
  adhan: {
    title: "أذكار الأذان",
    icon: "[[i:bell]]",
    desc: "ما يُقال عند الأذان وبعده وبين الأذان والإقامة",
    items: [
      { text: "يقول مثل ما يقول المؤذن، فإذا قال المؤذن: «حَيَّ عَلَى الصَّلَاةِ» و«حَيَّ عَلَى الْفَلَاحِ» قال: لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ", fadhyl: "رواه البخاري (٦١١) ومسلم (٣٨٤) — وقال ﷺ: من قال ذلك من قلبه دخل الجنة", count: 1 },
      { text: "وَأَنَا أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ، رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا", fadhyl: "رواه مسلم (٣٨٦) — من قالها حين يسمع المؤذن غُفر له ذنبه", count: 1 },
      { text: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ", fadhyl: "الصلاة على النبي بعد الأذان — رواه مسلم (٣٨٤)، وصفة الصلاة عليه في البخاري (٣٣٧٠)", count: 1 },
      { text: "اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ، إِنَّكَ لَا تُخْلِفُ الْمِيعَادَ", fadhyl: "رواه البخاري (٦١٤)، وزيادة «إنك لا تخلف الميعاد» عند البيهقي بسند جيد — من قالها حلت له شفاعتي يوم القيامة", count: 1 },
      { text: "الدعاء بين الأذان والإقامة، ويسأل الله ما شاء من خير الدنيا والآخرة", fadhyl: "رواه أبو داود (٥٢١) والترمذي (٢١٢) وحسّنه الألباني — «الدعاء لا يُرد بين الأذان والإقامة»", count: 1 },
      { text: "عند الإقامة يقول مثل قول المقيم، فإذا قال «قَدْ قَامَتِ الصَّلَاةُ» قال: قَدْ قَامَتِ الصَّلَاةُ، قَدْ قَامَتِ الصَّلَاةُ", fadhyl: "رواه مسلم (٣٨٤)، وفتوى ابن باز (٢٠٤٠٢): يُجاب المقيم كما يُجاب المؤذن. وأما «أقامها الله وأدامها» فحديث ضعيف لا يُعتمد عليه", count: 1 }
    ]
  }
};

//  متغيرات حالة الأذكار
let currentAzkarCategory = null;
let azkarProgressMap = JSON.parse(localStorage.getItem('alhoda-azkar-progress') || '{}');

//  عرض بطاقات الفئات الـ 5
function showAzkarCategories() {
  const catsContainer = document.getElementById('azkar-categories-container');
  const detailContainer = document.getElementById('azkar-detail-container');
  if (!catsContainer || !detailContainer) return;

  catsContainer.style.display = 'grid';
  detailContainer.style.display = 'none';
  catsContainer.innerHTML = '';

  Object.entries(azkarDatabase).forEach(([key, cat]) => {
    const card = document.createElement('div');
    card.className = 'azkar-category-card';
    card.innerHTML = `
      <div class="azkar-category-icon">${cat.icon}</div>
      <div class="azkar-category-title">${cat.title}</div>
      <div class="azkar-category-desc">${cat.desc}</div>
    `;
    card.onclick = () => openAzkarCategory(key);
    catsContainer.appendChild(card);
  });
}

//  فتح فئة معينة
function openAzkarCategory(catKey) {
  currentAzkarCategory = catKey;
  const cat = azkarDatabase[catKey];
  if (!cat) return;

  document.getElementById('azkar-categories-container').style.display = 'none';
  document.getElementById('azkar-detail-container').style.display = 'block';
  document.getElementById('azkar-detail-title').innerHTML = `${cat.icon} ${cat.title}`;

  renderAzkarList(catKey);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

//  رسم قائمة الأذكار
function renderAzkarList(catKey) {
  const container = document.getElementById('azkar-container');
  if (!container) return;
  container.innerHTML = '';

  const list = azkarDatabase[catKey].items;
  let completedInCat = 0;

  list.forEach((item, index) => {
    const itemId = `${catKey}_${index}`;
    const currentCount = azkarProgressMap[itemId] !== undefined ? azkarProgressMap[itemId] : item.count;
    if (currentCount === 0) completedInCat++;

    const card = document.createElement('div');
    card.className = 'zkr-card';
    card.innerHTML = `
      <div class="zkr-text">${item.text}</div>
      <div class="zkr-fadhyl"> ${item.fadhyl}</div>
      <div class="zkr-actions-row">
        <button class="zkr-action-btn-sm" onclick="playZkrAudio('${itemId}')">[[i:volume]] استماع</button>
        <button class="zkr-action-btn-sm" onclick="copyZkrText('${itemId}')">[[i:clipboard]] نسخ</button>
        <button class="zkr-action-btn-sm" onclick="resetZkrCount('${itemId}', ${item.count}, '${catKey}')">[[i:refresh]] إعادة</button>
        <button class="zkr-count-btn ${currentCount === 0 ? 'completed' : ''}" onclick="decrementZkr('${itemId}', ${item.count}, '${catKey}')">
          ${currentCount === 0 ? '[[i:check]] تمت' : currentCount}
        </button>
      </div>
    `;
    container.appendChild(card);
  });

  updateAzkarProgress(completedInCat, list.length);
}

function updateAzkarProgress(completed, total) {
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
  const countText = document.getElementById('azkar-progress-count-text');
  const percentText = document.getElementById('azkar-progress-percent-text');
  const barFill = document.getElementById('azkar-category-progress-bar');

  if (countText) countText.innerText = `${completed}/${total} ذِكْر مَكْتَمَل`;
  if (percentText) percentText.innerText = `${percent}%`;
  if (barFill) barFill.style.width = `${percent}%`;
}

function decrementZkr(itemId, maxCount, catKey) {
  triggerVibration();
  const current = azkarProgressMap[itemId] !== undefined ? azkarProgressMap[itemId] : maxCount;
  if (current > 0) {
    azkarProgressMap[itemId] = current - 1;
    localStorage.setItem('alhoda-azkar-progress', JSON.stringify(azkarProgressMap));
    renderAzkarList(catKey);
  }
}

function resetZkrCount(itemId, maxCount, catKey) {
  azkarProgressMap[itemId] = maxCount;
  localStorage.setItem('alhoda-azkar-progress', JSON.stringify(azkarProgressMap));
  renderAzkarList(catKey);
}

function playZkrAudio(itemId) {
  const parts = itemId.split('_');
  const catKey = parts[0];
  const idx = parseInt(parts[1]);
  const text = azkarDatabase[catKey]?.items[idx]?.text;
  if (!text) return;

  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ar-SA';
    window.speechSynthesis.speak(utterance);
  }
}

function copyZkrText(itemId) {
  const parts = itemId.split('_');
  const catKey = parts[0];
  const idx = parseInt(parts[1]);
  const text = azkarDatabase[catKey]?.items[idx]?.text;
  if (!text) return;

  navigator.clipboard.writeText(text).then(() => {
    alert('تم نسخ نص الذكر بنجاح!');
  });
}

// =============================================
// 8. المحاضرات الصوتية — تفسير الشيخ محمد متولي الشعراوي (صوت مسموع)
// المصدر: أرشيف الإنترنت (archive.org) — كل الروابط متحقق منها وشغالة
// =============================================
const LECTURES_AUDIO_BASE = 'https://archive.org/download/Khwater.El-Sharawy.Fi.Tafsir.EL-Quran-Karim-Up-By-mUSLEm/';

const lecturesData = [
    { title: "مقدمة التفسير", sheikh: "الشيخ محمد متولي الشعراوي", audioUrl: LECTURES_AUDIO_BASE + "000_Intro.mp3" },
    { title: "تفسير سورة الفاتحة", sheikh: "الشيخ محمد متولي الشعراوي", audioUrl: LECTURES_AUDIO_BASE + "001_Al-Fatihah.mp3" },
    { title: "تفسير سورة يوسف", sheikh: "الشيخ محمد متولي الشعراوي", audioUrl: LECTURES_AUDIO_BASE + "012_Yusuf.mp3" },
    { title: "تفسير سورة الحجر", sheikh: "الشيخ محمد متولي الشعراوي", audioUrl: LECTURES_AUDIO_BASE + "015_Al-Hijr.mp3" },
    { title: "تفسير سورة الكهف", sheikh: "الشيخ محمد متولي الشعراوي", audioUrl: LECTURES_AUDIO_BASE + "018_Al-Kahf.mp3" },
    { title: "تفسير سورة مريم", sheikh: "الشيخ محمد متولي الشعراوي", audioUrl: LECTURES_AUDIO_BASE + "019_Maryam.mp3" },
    { title: "تفسير سورة النور", sheikh: "الشيخ محمد متولي الشعراوي", audioUrl: LECTURES_AUDIO_BASE + "024_An-Nur.mp3" },
    { title: "تفسير سورة النمل", sheikh: "الشيخ محمد متولي الشعراوي", audioUrl: LECTURES_AUDIO_BASE + "027_An-Naml.mp3" },
    { title: "تفسير سورة السجدة", sheikh: "الشيخ محمد متولي الشعراوي", audioUrl: LECTURES_AUDIO_BASE + "032_As-Sajdah.mp3" },
    { title: "تفسير سورة فاطر", sheikh: "الشيخ محمد متولي الشعراوي", audioUrl: LECTURES_AUDIO_BASE + "035_Fatir.mp3" },
    { title: "تفسير سورة يس", sheikh: "الشيخ محمد متولي الشعراوي", audioUrl: LECTURES_AUDIO_BASE + "036_Ya-Sen.mp3" },
    { title: "تفسير سورة الصافات", sheikh: "الشيخ محمد متولي الشعراوي", audioUrl: LECTURES_AUDIO_BASE + "037_As-Saffat.mp3" },
    { title: "تفسير سورة ص", sheikh: "الشيخ محمد متولي الشعراوي", audioUrl: LECTURES_AUDIO_BASE + "038_Sad.mp3" },
    { title: "تفسير سورة الشورى", sheikh: "الشيخ محمد متولي الشعراوي", audioUrl: LECTURES_AUDIO_BASE + "042_Ash-Shura.mp3" },
    { title: "تفسير سورة الزخرف", sheikh: "الشيخ محمد متولي الشعراوي", audioUrl: LECTURES_AUDIO_BASE + "043_Az-Zukhruf.mp3" },
    { title: "تفسير سورة الدخان", sheikh: "الشيخ محمد متولي الشعراوي", audioUrl: LECTURES_AUDIO_BASE + "044_Ad-Dukhan.mp3" },
    { title: "تفسير سورة الجاثية", sheikh: "الشيخ محمد متولي الشعراوي", audioUrl: LECTURES_AUDIO_BASE + "045_Al-Jathiya.mp3" },
    { title: "تفسير سورة الأحقاف", sheikh: "الشيخ محمد متولي الشعراوي", audioUrl: LECTURES_AUDIO_BASE + "046_Al-Ahqaf.mp3" },
    { title: "تفسير سورة محمد", sheikh: "الشيخ محمد متولي الشعراوي", audioUrl: LECTURES_AUDIO_BASE + "047_Muhammad.mp3" },
    { title: "تفسير سورة الفتح", sheikh: "الشيخ محمد متولي الشعراوي", audioUrl: LECTURES_AUDIO_BASE + "048_Al-Fath.mp3" },
    { title: "تفسير سورة الحجرات", sheikh: "الشيخ محمد متولي الشعراوي", audioUrl: LECTURES_AUDIO_BASE + "049_Al-Hujurat.mp3" },
    { title: "تفسير سورة ق", sheikh: "الشيخ محمد متولي الشعراوي", audioUrl: LECTURES_AUDIO_BASE + "050_Qaf.mp3" },
  ];
  
  function renderLecturesList() {
    const container = document.getElementById('lectures-container');
    if (!container) return;
    container.innerHTML = "";
  
    lecturesData.forEach((lec, index) => {
      const card = document.createElement('div');
      card.className = 'lecture-card';
      const savedSec = lecturePositions()[lec.audioUrl] || 0;
      const resumeChip = savedSec > 5 ? `<div class="lecture-resume">متابعة من ${fmtTime(savedSec)}</div>` : '';
      card.innerHTML = `
        <div>
          <div class="lecture-title">${lec.title}</div>
          <div class="lecture-sheikh">${lec.sheikh}</div>
          ${resumeChip}
        </div>
        <button class="play-lecture-btn" data-index="${index}">${savedSec > 5 ? 'متابعة' : 'استماع'}</button>
      `;
  
      card.querySelector('.play-lecture-btn').onclick = () => {
        const titleEl = document.getElementById('lecture-now-title');
        if (titleEl) titleEl.innerHTML = `[[i:volume]] تشغيل: ${lec.title} (${lec.sheikh})`;
        window.playLecture(index);
      };
      container.appendChild(card);
    });
  }
  
  // =============================================
  // حفظ موضع المحاضرات + مشغّل سفلي داكن
  // =============================================
  const LECTURE_POS_KEY = 'alhoda-lecture-pos';

  function lecturePositions() {
    try { return JSON.parse(localStorage.getItem(LECTURE_POS_KEY) || '{}') || {}; } catch (e) { return {}; }
  }
  function saveLecturePosition(url, sec) {
    if (!url || !isFinite(sec)) return;
    const all = lecturePositions();
    if (sec > 5) all[url] = Math.floor(sec); else delete all[url];
    try { localStorage.setItem(LECTURE_POS_KEY, JSON.stringify(all)); } catch (e) {}
  }
  function fmtTime(sec) {
    sec = Math.max(0, Math.floor(sec || 0));
    const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    const mm = String(m).padStart(2, '0'), ss = String(s).padStart(2, '0');
    return h > 0 ? h + ':' + mm + ':' + ss : mm + ':' + ss;
  }

  let lectureSaveTick = 0;
  let lectureCurrentUrl = '';
  let lectureCurrentTitle = '';

  function lecturePlayer() { return document.getElementById('lecture-audio-player'); }

  function updateLectureBar() {
    const a = lecturePlayer();
    const bar = document.getElementById('lecture-bar');
    if (!a || !bar) return;
    const toggle = document.getElementById('lec-toggle');
    if (toggle) {
      const playing = !a.paused && !a.ended;
      toggle.textContent = playing ? 'إيقاف مؤقت' : 'تشغيل';
      toggle.classList.toggle('playing', !!playing);
    }
    const t = document.getElementById('lec-time');
    if (t) t.textContent = fmtTime(a.currentTime) + ' / ' + (isFinite(a.duration) ? fmtTime(a.duration) : '—');
    const seek = document.getElementById('lec-seek');
    if (seek && isFinite(a.duration) && a.duration > 0) {
      seek.value = String(Math.round(a.currentTime / a.duration * 1000));
    }
  }

  function showLectureBar(title) {
    const bar = document.getElementById('lecture-bar');
    if (bar) bar.style.display = 'flex';
    const t = document.getElementById('lec-title');
    if (t) t.textContent = title || '';
    updateLectureBar();
  }

  window.lectureToggle = function () {
    const a = lecturePlayer();
    if (!a || !a.src) return;
    if (a.paused) a.play().catch(() => {}); else a.pause();
    setTimeout(updateLectureBar, 120);
  };

  window.lectureStop = function () {
    const a = lecturePlayer();
    if (!a) return;
    saveLecturePosition(lectureCurrentUrl, a.currentTime);
    a.pause();
    const bar = document.getElementById('lecture-bar');
    if (bar) bar.style.display = 'none';
  };

  window.lectureSeek = function (val) {
    const a = lecturePlayer();
    if (!a || !isFinite(a.duration)) return;
    a.currentTime = Math.round(a.duration * (Number(val) / 1000));
    updateLectureBar();
  };

  window.lectureRestart = function () {
    const a = lecturePlayer();
    if (!a) return;
    a.currentTime = 0;
    saveLecturePosition(lectureCurrentUrl, 0);
    hideLectureCue();
    if (a.paused) a.play().catch(() => {});
    updateLectureBar();
  };

  function showLectureCue(sec) {
    const cue = document.getElementById('lecture-resume-cue');
    const txt = document.getElementById('lecture-resume-text');
    if (!cue) return;
    if (txt) txt.textContent = 'متابعة من ' + fmtTime(sec);
    cue.style.display = 'flex';
  }
  function hideLectureCue() {
    const cue = document.getElementById('lecture-resume-cue');
    if (cue) cue.style.display = 'none';
  }

  window.playLecture = function (index) {
    const lec = lecturesData[index];
    if (!lec) return;
    const a = lecturePlayer();
    if (!a) return;
    const others = document.getElementById('main-audio-player');
    if (others) { try { others.pause(); } catch (e) {} }

    lectureCurrentUrl = lec.audioUrl;
    lectureCurrentTitle = lec.title;
    const saved = lecturePositions()[lec.audioUrl] || 0;

    a.src = lec.audioUrl;
    a.onloadedmetadata = function () {
      if (saved > 5 && saved < (a.duration || Infinity) - 10) {
        try { a.currentTime = saved; } catch (e) {}
        showLectureCue(saved);
      } else {
        hideLectureCue();
      }
    };
    showLectureBar(lec.title);
    a.play().catch(() => alert('تعذر تشغيل المحاضرة، جرب واحدة أخرى.'));
  };

  // الحفظ المستمر: كل ٣ ثواني أثناء التشغيل، وعند الإيقاف أو الخروج
  document.addEventListener('timeupdate', function (e) {
    const a = e.target;
    if (!a || a.id !== 'lecture-audio-player') return;
    updateLectureBar();
    const now = Date.now();
    if (now - lectureSaveTick > 3000) {
      lectureSaveTick = now;
      saveLecturePosition(lectureCurrentUrl, a.currentTime);
    }
  }, true);
  document.addEventListener('pause', function (e) {
    const a = e.target;
    if (!a || a.id !== 'lecture-audio-player') return;
    saveLecturePosition(lectureCurrentUrl, a.currentTime);
    updateLectureBar();
  }, true);
  document.addEventListener('play', function (e) {
    const a = e.target;
    if (!a || a.id !== 'lecture-audio-player') return;
    updateLectureBar();
  }, true);
  document.addEventListener('ended', function (e) {
    const a = e.target;
    if (!a || a.id !== 'lecture-audio-player') return;
    saveLecturePosition(lectureCurrentUrl, 0);
    hideLectureCue();
    updateLectureBar();
    try { renderLecturesList(); } catch (err) {}
  }, true);
  window.addEventListener('pagehide', function () {
    const a = lecturePlayer();
    if (a) saveLecturePosition(lectureCurrentUrl, a.currentTime);
  });
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') {
      const a = lecturePlayer();
      if (a) saveLecturePosition(lectureCurrentUrl, a.currentTime);
    }
  });

  // =============================================
  // 9. الأحاديث والمعلومات
  // =============================================
  const hadithData = [
    { text: "إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى...", rawi: "رواه البخاري ومسلم عن عمر بن الخطاب رضي الله عنه" },
    { text: "مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا، سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ.", rawi: "رواه مسلم عن أبي هريرة رضي الله عنه" },
    { text: "المُؤْمِنُ القَوِيُّ خَيْرٌ وَأَحَبُّ إِلى اللَّهِ مِنَ المُؤْمِنِ الضَّعِيفِ، وفي كُلٍّ خَيْرٌ...", rawi: "رواه مسلم عن أبي هريرة رضي الله عنه" },
    { text: "مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ، وَمَا زَادَ اللَّهُ عَبْدًا بِعَفْوٍ إِلاَّ عِزًّا...", rawi: "رواه مسلم عن أبي هريرة رضي الله عنه" },
    { text: "اتَّقِ اللَّهَ حَيْثُمَا كُنْتَ، وَأَتْبِعِ السَّيِّئَةَ الْحَسَنَةَ تَمْحُهَا، وَخَالِقِ النَّاسَ بِخُلُقٍ حَسَنٍ.", rawi: "رواه الترمذي وقال حديث حسن" }
  ];
  
  function renderHadithList() {
    const container = document.getElementById('hadith-container');
    if (!container) return;
    container.innerHTML = "";
    hadithData.forEach(item => {
      const card = document.createElement('div');
      card.className = 'hadith-card';
      card.innerHTML = `
        <div class="hadith-text">«${item.text}»</div>
        <div class="hadith-rawi">${item.rawi}</div>
      `;
      container.appendChild(card);
    });
  }
  
  const infoData = [
    { title: "فضيلة الذكر المضاعف", desc: "قول (سبحان الله وبحمده عدد خلقه ورضا نفسه وزنة عرشه ومعداد كلماته) يعدل ساعات طويلة من الذكر والاستغفار." },
    { title: "أحكام وسنن قيام الليل", desc: "أفضل أوقاته الثلث الأخير من الليل، وأقله ركعة واحدة (الوتر)، وله أجر كبير في تفريج الهموم واستجابة الدعوات." },
    { title: "فضل الصلاة على النبي ﷺ", desc: "من صلى على النبي صلاة واحدة صلى الله عليه بها عشراً، ورفعت له بها عشر درجات وحطت عنه عشر خطيئات." },
    { title: "فضل قراءة سورة الكهف يوم الجمعة", desc: "من قرأ سورة الكهف يوم الجمعة أضاء له من النور ما بين الجمعتين." },
    { title: "أوقات استجابة الدعاء", desc: "آخر الليل، بين الأذان والإقامة، عند السجود، في الثلث الأخير من الليل، يوم الجمعة، وعند الإفطار." }
  ];
  
  function renderInfoList() {
    const container = document.getElementById('info-container');
    if (!container) return;
    container.innerHTML = "";
    infoData.forEach(item => {
      const card = document.createElement('div');
      card.className = 'info-card';
      card.innerHTML = `
        <div class="info-title">[[i:info]] ${item.title}</div>
        <div class="info-desc">${item.desc}</div>
      `;
      container.appendChild(card);
    });
  }
  
  // =============================================
  // 10. التسبيح والتقدم
  // =============================================
  let tasbeehValue = parseInt(localStorage.getItem('alhoda-tasbeeh') || '0');
  let quranPagesRead = parseInt(localStorage.getItem('alhoda-quran-read') || '0');
  let quranGoal = parseInt(localStorage.getItem('alhoda-quran-goal') || '5');
  
  function initProgress() {
    const countEl = document.getElementById('tasbeeh-count');
    const goalEl = document.getElementById('daily-quran-goal-input');
    if (countEl) countEl.innerText = tasbeehValue;
    if (goalEl) goalEl.value = quranGoal;
    updateDashboardUI();
  }
  
  function countTasbeeh() {
    triggerVibration();
    tasbeehValue++;
    const countEl = document.getElementById('tasbeeh-count');
    if (countEl) countEl.innerText = tasbeehValue;
    localStorage.setItem('alhoda-tasbeeh', tasbeehValue);
    updateDashboardUI();
  }
  
  function resetTasbeeh() {
    tasbeehValue = 0;
    const countEl = document.getElementById('tasbeeh-count');
    if (countEl) countEl.innerText = 0;
    localStorage.setItem('alhoda-tasbeeh', 0);
    updateDashboardUI();
  }
  
  function changeTasbeehPhrase() {
    const phraseEl = document.getElementById('tasbeeh-phrase');
    const selectBox = document.getElementById('tasbeeh-select-box');
    if (phraseEl && selectBox) phraseEl.innerText = selectBox.value;
    resetTasbeeh();
  }
  
  function logQuranPageRead() {
    quranPagesRead++;
    localStorage.setItem('alhoda-quran-read', quranPagesRead);
    updateDashboardUI();
    triggerVibration();
  }
  
  function updateQuranGoal(val) {
    quranGoal = parseInt(val) || 5;
    localStorage.setItem('alhoda-quran-goal', quranGoal);
    updateDashboardUI();
  }
  
  function updateDashboardUI() {
    const qVal = document.getElementById('quran-progress-val');
    const tVal = document.getElementById('tasbeeh-progress-val');
    const pText = document.getElementById('overall-progress-text');
    const pBar = document.getElementById('overall-progress-bar');
  
    if (qVal) qVal.innerText = `${quranPagesRead} / ${quranGoal} ص`;
    if (tVal) tVal.innerText = tasbeehValue;
    
    const quranPercent = Math.min(100, Math.round((quranPagesRead / quranGoal) * 100));
    if (pText) pText.innerText = `${quranPercent}%`;
    if (pBar) pBar.style.width = `${quranPercent}%`;
  }
  
  function requestNotificationPermission() {
    if ('Notification' in window) {
      Notification.requestPermission().then(permission => {
        if (permission === 'granted') alert('تم تفعيل الإشعارات بنجاح!');
      });
    }
  }
  
  // =============================================
  // 11. سير عمل Firebase Auth (Google + Phone)
  // =============================================
  let confirmationResult = null;
  let recaptchaVerifier = null;
  
  function openAuthModal() { document.getElementById('auth-modal').style.display = 'flex'; }
  function closeAuthModal() { document.getElementById('auth-modal').style.display = 'none'; }
  
  //  تسجيل الدخول بجوجل
  function loginWithGoogle() {
    if (!firebaseAuth) {
      alert('Firebase غير مهيأ. تأكد من اتصال الإنترنت.');
      return;
    }
    const provider = new firebase.auth.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
  
    firebaseAuth.signInWithPopup(provider)
      .then((result) => {
        const user = result.user;
        saveUserSession({
          name: user.displayName || 'مستخدم الهدى',
          email: user.email,
          photo: user.photoURL,
          uid: user.uid
        });
        closeAuthModal();
        alert(`تم تسجيل الدخول بنجاح! مرحباً ${user.displayName || ''}`);
      })
      .catch((err) => {
        console.error('Google sign-in error:', err);
        if (err.code === 'auth/popup-blocked') {
          alert('المتصفح منع النافذة المنبثقة. يرجى السماح بها.');
        } else if (err.code === 'auth/popup-closed-by-user') {
          // المستخدم أغلق النافذة، لا حاجة لتنبيه
        } else {
          alert('تعذر تسجيل الدخول بجوجل: ' + (err.message || 'خطأ غير معروف'));
        }
      });
  }
  
  //  إرسال كود التحقق للهاتف
  function sendOTP() {
    if (!firebaseAuth) {
      alert('Firebase غير مهيأ.');
      return;
    }
    const phoneInput = document.getElementById('phone-number-input');
    const phoneNumber = phoneInput?.value.trim();
    if (!phoneNumber || !phoneNumber.startsWith('+')) {
      alert('يرجى إدخال رقم الهاتف بالصيغة الدولية، مثال: +201234567890');
      return;
    }
  
    // إنشاء reCAPTCHA إذا لم يكن موجوداً
    if (!recaptchaVerifier) {
      recaptchaVerifier = new firebase.auth.RecaptchaVerifier('recaptcha-container', {
        size: 'invisible',
        callback: () => {}
      });
    }
  
    firebaseAuth.signInWithPhoneNumber(phoneNumber, recaptchaVerifier)
      .then((result) => {
        confirmationResult = result;
        document.getElementById('otp-section').style.display = 'block';
        alert('تم إرسال كود التحقق إلى هاتفك');
      })
      .catch((err) => {
        console.error('Phone sign-in error:', err);
        alert('تعذر إرسال الكود: ' + (err.message || 'خطأ غير معروف'));
        if (recaptchaVerifier) {
          recaptchaVerifier.clear();
          recaptchaVerifier = null;
        }
      });
  }
  
  //  تأكيد الكود
  function verifyOTP() {
    const code = document.getElementById('otp-code-input')?.value.trim();
    if (!code || !confirmationResult) {
      alert('يرجى إدخال الكود أولاً.');
      return;
    }
  
    confirmationResult.confirm(code)
      .then((result) => {
        const user = result.user;
        saveUserSession({
          name: user.displayName || user.phoneNumber || 'مستخدم الهدى',
          email: user.email || '',
          photo: user.photoURL || '',
          uid: user.uid
        });
        closeAuthModal();
        alert('تم تسجيل الدخول بنجاح!');
      })
      .catch((err) => {
        console.error('OTP verify error:', err);
        alert('الكود غير صحيح، جرب مرة أخرى.');
      });
  }
  
  function saveUserSession(userData) {
    localStorage.setItem('alhoda-user', JSON.stringify(userData));
    updateAuthUI();
  }
  
  function updateAuthUI() {
    const user = JSON.parse(localStorage.getItem('alhoda-user') || 'null');
    const container = document.getElementById('auth-status-container');
    const greeting = document.getElementById('user-greeting');
  
    if (user && container) {
      const initial = (user.name || 'U').charAt(0);
      const shortName = (user.name || 'مستخدم').split(' ').slice(0, 2).join(' ');
      container.innerHTML = `
        <div class="user-profile-badge" onclick="logoutUser()">
          <span class="user-avatar-sm">${initial}</span>
          <span class="user-name-sm">${shortName}</span>
          <span title="تسجيل الخروج">[[i:logout]]</span>
        </div>
      `;
      if (greeting) greeting.textContent = `مرحباً بك، ${shortName}`;
    } else if (container) {
      container.innerHTML = `<button class="auth-btn-sm" onclick="openAuthModal()">[[i:key]] دخول</button>`;
      if (greeting) greeting.textContent = `السلام عليكم ورحمة الله`;
    }
  }
  
  function logoutUser() {
    if (confirm('هل ترغب في تسجيل الخروج؟')) {
      if (firebaseAuth) firebaseAuth.signOut().catch(() => {});
      localStorage.removeItem('alhoda-user');
      updateAuthUI();
    }
  }
  
  // =============================================
  // 12. المجتمع والمنشورات
  // =============================================
  let communityPosts = JSON.parse(localStorage.getItem('alhoda-community-posts') || '[]');
  
  function openCreatePostModal() { document.getElementById('post-modal').style.display = 'flex'; }
  function closeCreatePostModal() { document.getElementById('post-modal').style.display = 'none'; }
  function openCreateGroupModal() { alert('ميزة المجموعات أونلاين: قريباً ستتيح لك مشاركة الختمة مع أصدقائك!'); }
  
  let currentSelectedPostImage = "";
  function previewPostImage(e) {
    const file = e.target.files && e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (evt) => {
        currentSelectedPostImage = evt.target.result;
        const img = document.getElementById('post-img-preview');
        if (img) {
          img.src = currentSelectedPostImage;
          img.style.display = 'block';
        }
      };
      reader.readAsDataURL(file);
    }
  }
  
  function submitCommunityPost() {
    const textEl = document.getElementById('post-text-input');
    const text = textEl ? textEl.value.trim() : '';
    if (!text && !currentSelectedPostImage) {
      alert('يرجى كتابة نص أو إرفاق صورة أولاً!');
      return;
    }
  
    const user = JSON.parse(localStorage.getItem('alhoda-user') || 'null');
    const authorName = user ? user.name : 'مستخدم الهدى';
  
    const newPost = {
      id: Date.now(),
      author: authorName,
      text: text,
      image: currentSelectedPostImage,
      time: 'الآن',
      likes: 0
    };
  
    communityPosts.unshift(newPost);
    localStorage.setItem('alhoda-community-posts', JSON.stringify(communityPosts));
  
    if (textEl) textEl.value = '';
    const imgPreview = document.getElementById('post-img-preview');
    if (imgPreview) imgPreview.style.display = 'none';
    currentSelectedPostImage = "";
    closeCreatePostModal();
    renderCommunityFeed();
  }
  
  function renderCommunityFeed() {
    const container = document.getElementById('community-feed-container');
    if (!container) return;
    container.innerHTML = "";
  
    if (communityPosts.length === 0) {
      container.innerHTML = '<div style="text-align:center; color:var(--text-muted); padding:20px;">لا توجد منشورات بعد، كن أول من يشارك فائدة إيمانية!</div>';
      return;
    }
  
    communityPosts.forEach(post => {
      const pCard = document.createElement('div');
      pCard.className = 'post-card';
      pCard.innerHTML = `
        <div class="post-header">
          <div class="post-avatar">${(post.author || 'U').charAt(0)}</div>
          <div>
            <div class="post-author">${post.author}</div>
            <div class="post-time">${post.time}</div>
          </div>
        </div>
        <div class="post-content">${post.text || ''}</div>
        ${post.image ? `<img src="${post.image}" class="post-image">` : ''}
        <div class="post-actions">
          <span onclick="likePost(${post.id})">[[i:heart]] إعجاب (${post.likes})</span>
          <span>[[i:comment]] تعليق</span>
        </div>
      `;
      container.appendChild(pCard);
    });
  }
  
  function likePost(id) {
    const post = communityPosts.find(p => p.id === id);
    if (post) {
      post.likes++;
      localStorage.setItem('alhoda-community-posts', JSON.stringify(communityPosts));
      renderCommunityFeed();
    }
  }
  
  // =============================================
  // 13. Sleep Timer (مؤقت النوم للقرآن)
  // =============================================
  let sleepTimerTimeout = null;
  let timerCountdownInterval = null;
  
  function setSleepTimer(minutes) {
    if (sleepTimerTimeout) clearTimeout(sleepTimerTimeout);
    if (timerCountdownInterval) clearInterval(timerCountdownInterval);
  
    const statusSpan = document.getElementById('timer-status');
    const minutesNum = parseInt(minutes);
  
    if (minutesNum === 0) {
      if (statusSpan) statusSpan.innerText = '';
      return;
    }
  
    let totalSeconds = minutesNum * 60;
    timerCountdownInterval = setInterval(() => {
      totalSeconds--;
      const m = Math.floor(totalSeconds / 60);
      const s = totalSeconds % 60;
      if (statusSpan) statusSpan.innerHTML = `[[i:clock]] سينتهي الصوت خلال ${m}:${s < 10 ? '0' : ''}${s}`;
      if (totalSeconds <= 0) clearInterval(timerCountdownInterval);
    }, 1000);
  
    sleepTimerTimeout = setTimeout(() => {
      const player = document.getElementById('main-audio-player');
      if (player) player.pause();
      if (statusSpan) statusSpan.innerHTML = '[[i:stop]] تم الإيقاف أوتوماتيكياً';
    }, minutesNum * 60 * 1000);
  }
  
  // =============================================
  // 14. مراقبة حالة تسجيل الدخول (Firebase)
  // =============================================
  if (firebaseAuth) {
    firebaseAuth.onAuthStateChanged((user) => {
      if (user) {
        saveUserSession({
          name: user.displayName || user.phoneNumber || 'مستخدم الهدى',
          email: user.email || '',
          photo: user.photoURL || '',
          uid: user.uid
        });
      } else {
        // لا تحذف الجلسة المحلية لو كانت موجودة من تسجيل سابق
        const local = JSON.parse(localStorage.getItem('alhoda-user') || 'null');
        if (!local) updateAuthUI();
      }
    });
  }
  
  // =============================================
  // 15. التشغيل النهائي عند التحميل
  // =============================================
  window.addEventListener('load', () => {
    try { initTheme(); } catch(e) { console.error(e); }
    try { initDatesAndNames(); } catch(e) { console.error(e); }
    try { updateAuthUI(); } catch(e) { console.error(e); }
    try { renderSurahGrid(); } catch(e) { console.error(e); }
    try { loadPrayerTimesForUser(); } catch(e) { console.error(e); }
    try { initProgress(); } catch(e) { console.error(e); }
    try { showAzkarCategories(); } catch(e) { console.error(e); }
    try { renderLecturesList(); } catch(e) { console.error(e); }
    try { renderHadithList(); } catch(e) { console.error(e); }
    try { renderInfoList(); } catch(e) { console.error(e); }
    try { renderCommunityFeed(); } catch(e) { console.error(e); }
    try { checkBookmarkUI(); } catch(e) { console.error(e); }
  
    // تحديث المواقيت كل 60 ثانية
    setInterval(() => {
      try { loadPrayerTimesForUser(); } catch(e) {}
    }, 60000);
  });

  // ورقة "المزيد" في شريط التنقل
  window.ALHUDA_BUILD = 'v18 · 2026-12-06';
  function openMoreSheet() {
    if (typeof navPushState === 'function') navPushState();
    document.getElementById('more-sheet').style.display = 'flex';
    const v = document.getElementById('app-version');
    if (v) {
      let swv = '';
      try {
        if (navigator.serviceWorker && navigator.serviceWorker.controller) swv = ' · محفوظ أوفلاين';
      } catch (e) {}
      v.textContent = 'الإصدار ' + window.ALHUDA_BUILD + swv;
    }
  }
  function closeMoreSheet() { document.getElementById('more-sheet').style.display = 'none'; }

function alhudaPushSentinel() {
  alhudaBackDepth++;
  try { history.pushState({ alhuda: alhudaBackDepth }, ''); } catch (e) {}
}
window.addEventListener('load', function () {
  setTimeout(function () { window.__alhudaStarted = true; }, 0);
});
window.addEventListener('pageshow', function (e) {
  if (e.persisted) {
    window.__alhudaStarted = true;
    alhudaPushSentinel();
  }
});
