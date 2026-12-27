// 앱을 열 때마다 서버에서 최신 버전을 확인해서 불러와요.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  // no-cache: 휴대폰에 저장된 옛 파일을 쓰지 않고, 매번 서버에 최신인지 물어봐요.
  e.respondWith(fetch(req.url, { cache: "no-cache", credentials: "same-origin" }).catch(() => fetch(req)));
});
