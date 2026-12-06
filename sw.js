// =============================================
// الهدى — Service Worker
// تخزين ملفات الموقع للعمل أوفلاين + تحديث تلقائي للنسخ
// =============================================
const CACHE_VERSION = 'alhuda-v26';
const SHELL_CACHE = `${CACHE_VERSION}-shell`;
const RUNTIME_CACHE = `${CACHE_VERSION}-runtime`;

const SHELL_ASSETS = [
  './',
  './index.html',
  './style.css',
  './script.js',
  './quran-meta.js',
  './azkar.js',
  './features.js',
  './cloud.js',
  './manifest.json',
  './icon.svg',
  './icon-192.png',
  './icon-512.png'
];

// تثبيت: نزّل ملفات الموقع الأساسية
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE)
      .then((cache) => Promise.all(
        SHELL_ASSETS.map((url) => cache.add(new Request(url, { cache: 'reload' })).catch(() => null))
      ))
  );
});

// تفعيل: امسح النسخ القديمة وخُد السيطرة
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key.indexOf('alhuda-') === 0 && key.indexOf(CACHE_VERSION) !== 0)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

// رسالة من الصفحة لتحديث فوري
self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
  if (event.data && event.data.type === 'GET_VERSION') {
    const port = event.ports && event.ports[0];
    const reply = { type: 'VERSION', version: CACHE_VERSION };
    if (port) port.postMessage(reply);
    else if (event.source) event.source.postMessage(reply);
  }
});

function isApiRequest(url) {
  return /alquran\.cloud|api\.aladhan\.com|mp3quran\.net|islamic\.network|gstatic\.com|googleapis\.com/.test(url.hostname + url.pathname);
}

// اعتراض الطلبات
self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // طلبات التنقل: الشبكة الأول، ولو مفيش نت رجّع الصفحة الرئيسية من الكاش
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(SHELL_CACHE).then((cache) => cache.put('./index.html', copy)).catch(() => {});
          return response;
        })
        .catch(() => caches.match('./index.html').then((cached) => cached || offlinePage()))
    );
    return;
  }

  // واجهات برمجية وصوت: الشبكة الأول مع كاش احتياطي
  if (isApiRequest(url)) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const copy = response.clone();
            caches.open(RUNTIME_CACHE).then((cache) => cache.put(request, copy)).catch(() => {});
          }
          return response;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  // ملفات الموقع: HTML/JS/CSS من الشبكة أولًا علشان التحديثات توصل فورًا
  if (url.origin === self.location.origin) {
    const p = url.pathname;
    const freshFirst = /\.(html|js|css|json)$/.test(p) || p === '/' || p.endsWith('/');
    if (freshFirst) {
      event.respondWith(
        fetch(new Request(request.url, { cache: 'no-store', credentials: 'same-origin' }))
          .then((response) => {
            if (response && response.status === 200) {
              const copy = response.clone();
              caches.open(SHELL_CACHE).then((cache) => cache.put(request, copy)).catch(() => {});
            }
            return response;
          })
          .catch(() => caches.match(request).then((c) => c || caches.match('./index.html')))
      );
      return;
    }
    // صور وخطوط وأيقونات: الكاش الأول مع تحديث في الخلفية
    event.respondWith(
      caches.match(request).then((cached) => {
        const network = fetch(request)
          .then((response) => {
            if (response && response.status === 200) {
              const copy = response.clone();
              caches.open(SHELL_CACHE).then((cache) => cache.put(request, copy)).catch(() => {});
            }
            return response;
          })
          .catch(() => cached);
        return cached || network;
      })
    );
    return;
  }
  // أي حاجة تانية: شبكة، ولو فشلت كاش
  event.respondWith(fetch(request).catch(() => caches.match(request)));
});

function offlinePage() {
  return new Response(
    `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
     <meta name="viewport" content="width=device-width, initial-scale=1">
     <title>الهدى — بدون اتصال</title>
     <style>body{background:#0a0f0d;color:#e8f0ec;font-family:system-ui,sans-serif;display:flex;
     align-items:center;justify-content:center;min-height:100vh;margin:0;text-align:center;padding:24px}
     h1{font-size:1.4rem;margin-bottom:10px}p{color:#9db0a6;font-size:.95rem}</style></head>
     <body><div><h1>مفيش اتصال بالإنترنت</h1><p>افتح الصفحة تاني لما النت يرجع، أو من قائمة التطبيقات المثبّتة.</p></div></body></html>`,
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
  );
}
