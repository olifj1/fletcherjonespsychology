// Retired service worker. Earlier versions of the site cached files for offline/app use.
// This version deletes those caches and unregisters itself. It does not reload open pages.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map(k => caches.delete(k)));
    await self.registration.unregister();
  })());
});
