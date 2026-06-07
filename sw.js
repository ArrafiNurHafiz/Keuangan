const CACHE = 'ariesta-v1';
const ASSETS = ['/'];

self.addEventListener('install', e => {
    self.skipWaiting();
    e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
});

self.addEventListener('activate', e => e.waitUntil(clients.claim()));

self.addEventListener('fetch', e => {
    e.respondWith(
        fetch(e.request).catch(() => caches.match(e.request))
    );
});

self.addEventListener('message', e => {
    if (e.data.type === 'notification') {
        self.registration.showNotification(e.data.title, {
            body: e.data.body,
            icon: '',
            badge: '',
            tag: e.data.tag || 'ariesta',
            requireInteraction: true
        });
    }
});

// Background reminder checks
self.addEventListener('notificationclick', e => {
    e.notification.close();
    e.waitUntil(clients.openWindow('/'));
});
