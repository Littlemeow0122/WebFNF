const CACHE_NAME = "webfnf-static-assets-v1";
const CACHEABLE_ASSETS = [
  "assets/images/menuBG.png",
  "assets/images/menuBGMagenta.png",
  "assets/images/logoBumpin.png",
  "assets/images/gfDanceTitle.png",
  "assets/images/backButton.png",
  "assets/images/mainmenu/storymode.png",
  "assets/images/mainmenu/freeplay.png",
  "assets/images/mainmenu/options.png",
  "assets/images/mainmenu/credits.png",
  "assets/images/title-screen-text-mobile/spritemap1.png",
  "assets/images/title-screen-text-mobile/spritemap1.json",
  "assets/images/title-screen-text-mobile/Animation.json",
  "assets/images/title-screen-text/spritemap1.png",
  "assets/images/title-screen-text/spritemap1.json",
  "assets/images/title-screen-text/Animation.json",
];
const CACHEABLE_ASSET_SET = new Set(CACHEABLE_ASSETS);

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(CACHEABLE_ASSETS))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) =>
        Promise.all(
          cacheNames
            .filter(
              (cacheName) =>
                cacheName.startsWith("webfnf-static-assets-") &&
                cacheName !== CACHE_NAME,
            )
            .map((cacheName) => caches.delete(cacheName)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const scopePath = new URL(self.registration.scope).pathname;
  const requestPath = new URL(request.url).pathname;
  if (!requestPath.startsWith(scopePath)) return;

  const assetPath = requestPath.slice(scopePath.length);
  if (!CACHEABLE_ASSET_SET.has(assetPath)) return;

  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cachedResponse = await cache.match(request, { ignoreSearch: true });
      if (cachedResponse) return cachedResponse;

      const response = await fetch(request);
      if (response.ok) await cache.put(request, response.clone());
      return response;
    }),
  );
});
