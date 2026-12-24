const CACHE_NAME = 'counter-cache-v1.3.0';

// 需要在安装时预缓存的静态资源（库文件、图标等）
const staticAssets = [
  './icon.png',
  'https://cdnjs.cloudflare.com/ajax/libs/Sortable/1.15.0/Sortable.min.js',
  'https://cdn.jsdelivr.net/npm/chart.js',
  'https://cdn.jsdelivr.net/npm/localforage@1.10.0/dist/localforage.min.js',
  'https://cdn.jsdelivr.net/npm/mermaid@10.6.1/dist/mermaid.min.js',
  'https://cdn.tailwindcss.com/' // Tailwind CSS 引擎也加入静态缓存
];

// 需要网络优先的 HTML 页面
const htmlPages = [
  './',
  './index.html',
  './write.html',
  './neck.html'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('SW: 预缓存静态资源');
        // 将静态资源和 HTML 页面都先缓存一份，确保初次安装后即可离线使用
        return cache.addAll([...staticAssets, ...htmlPages]);
      })
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            console.log('SW: 清除旧版本缓存', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const requestUrl = new URL(event.request.url);
  const isHtmlRequest = event.request.mode === 'navigate' || 
                        htmlPages.some(page => requestUrl.pathname.endsWith(page.replace('./', ''))) ||
                        requestUrl.pathname === '/';

  if (isHtmlRequest) {
    // 策略 1：HTML 文件采用【网络优先 (Network First)】
    // 有网时永远获取最新版，一旦断网回退到本地缓存版
    event.respondWith(
      fetch(event.request)
        .then(response => {
          // 获取成功，顺手把最新版更新到缓存里，供下次断网使用
          const responseClone = response.clone();
          caches.open(CACHE_NAME).then(cache => {
            cache.put(event.request, responseClone);
          });
          return response;
        })
        .catch(() => {
          // 断网了，网络请求失败，静默降级为缓存中的老版本 HTML
          console.log('SW: 断网状态，加载 HTML 缓存');
          return caches.match(event.request);
        })
    );
  } else {
    // 策略 2：静态资源采用【缓存优先 (Cache First)】
    // JS 库、图片等资源，只要缓存里有，哪怕有网也绝不发起请求，实现秒开
    event.respondWith(
      caches.match(event.request)
        .then(cachedResponse => {
          if (cachedResponse) {
            return cachedResponse; // 命中缓存，秒回
          }
          // 没命中，去网络拉取并动态存入缓存
          return fetch(event.request).then(response => {
            if(!response || response.status !== 200 || response.type !== 'basic' && response.type !== 'cors') {
              return response;
            }
            const responseClone = response.clone();
            caches.open(CACHE_NAME).then(cache => {
              cache.put(event.request, responseClone);
            });
            return response;
          }).catch(err => {
            console.log('SW: 资源拉取失败', err);
          });
        })
    );
  }
});
