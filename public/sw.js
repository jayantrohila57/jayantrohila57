// Retire the older portfolio worker; never cache private pages or stale assets.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      await Promise.all(
        ["static-v1", "runtime-v1"].map((key) => caches.delete(key)),
      );
      await self.registration.unregister();
    })(),
  );
});
