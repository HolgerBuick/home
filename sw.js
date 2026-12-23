// Unter tsoo.de lief früher das Inselspiel. Sein Service Worker (/sw.js) steckt noch in manchen Browsern;
// diese Fassung ersetzt ihn, meldet sich ab und lädt offene Seiten neu. Bitte liegen lassen.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  await self.registration.unregister();
  for (const page of await self.clients.matchAll({ type: "window" })) page.navigate(page.url).catch(() => {});
})()));
