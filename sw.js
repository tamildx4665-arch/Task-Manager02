avaScript
// ஆப் இன்ஸ்டால் ஆவதற்கு தேவையான எளிய சர்வீஸ் வொர்க்கர் லாஜிக்
self.addEventListener('install', (e) => {
  console.log('Service Worker Installed');
});

self.addEventListener('fetch', (e) => {
  // இன்டர்நெட் இல்லாவிட்டாலும் ஆப் இயங்க இது உதவும்
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});