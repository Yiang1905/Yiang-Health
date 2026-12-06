const CACHE = 'yiang-health-v1.28-local-city-images-20261115';
const ASSETS = [
  './','./index.html','./planner.html','./dashboard.html','./destinations.html',
  './city.html','./city-guide.css','./modules/city-guide.js','./shanxi.html','./jincheng.html','./jincheng-zh.html','./linfen.html','./linfen-zh.html','./pricing.html','./safety.html','./terms.html','./privacy.html',
  './modules/city-language.js',
  './style.css','./shanxi.css','./china-map.css','./script.js','./manifest.json','./image/hero-wellness.webp','./image/china-blank-province-map.svg',
  './image/cities/beijing-local.jpg',
  './image/cities/tianjin-local.jpg',
  './image/cities/hulunbuir-local.jpg',
  './image/cities/yanbian-local.jpg',
  './image/cities/heihe-local.jpg',
  './image/cities/shanghai-local.jpg',
  './image/cities/nantong-local.jpg',
  './image/cities/zhejiang-local.jpg',
  './image/cities/shandong-local.jpg',
  './image/cities/guangdong-local.jpg',
  './image/cities/guangxi-local.jpg',
  './image/cities/hainan-local.jpg',
  './image/cities/chongqing-local.jpg',
  './image/cities/chengdu-local.jpg',
  './image/cities/kunming-local.jpg',
  './image/cities/shaanxi-local.jpg',
  './image/cities/gansu-local.jpg',
  './image/cities/urumqi-local.jpg',
  './image/cities/jincheng-iron-flower.jpg','./image/cities/jincheng-wangmangling-cableway.jpg',
  './image/cities/jincheng-huangcheng-xiangfu-1.jpg','./image/cities/jincheng-huangcheng-xiangfu-2.jpg',
  './image/cities/jincheng-dayang-illustrative.jpg','./image/cities/jincheng-manghe-illustrative.jpg','./image/cities/jincheng-diji-illustrative.jpg',
  './image/cities/linfen-hukou-waterfall.jpg','./image/cities/linfen-guangsheng-temple.jpg','./image/cities/linfen-xiaoxitian.jpg','./image/cities/linfen-taosi-pottery.jpg',
  './image/cities/linfen-spring.jpg','./image/cities/linfen-summer.jpg','./image/cities/linfen-autumn.jpg','./image/cities/linfen-hukou-november.jpg',
  './modules/config.js','./modules/data.js','./modules/safety.js','./modules/i18n.js','./modules/china-map.js','./modules/home-map-i18n.js',
  './modules/wellness.js','./modules/access.js','./modules/destinations.js','./modules/planner.js',
  './data/pilots.json','./data/guide-details.json','./data/cities.json','./data/services.json'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(res => {
    if (res && res.status === 200 && res.type === 'basic') {
      const clone = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, clone));
    }
    return res;
  }).catch(async () => {
    const cached = await caches.match(e.request);
    return cached || Response.error();
  }));
});
