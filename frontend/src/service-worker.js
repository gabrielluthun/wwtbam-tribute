/* eslint-disable no-restricted-globals */

import { clientsClaim } from 'workbox-core';
import { CacheExpiration, ExpirationPlugin } from 'workbox-expiration';
import { precacheAndRoute, createHandlerBoundToURL } from 'workbox-precaching';
import { createPartialResponse } from 'workbox-range-requests';
import { registerRoute } from 'workbox-routing';
import { StaleWhileRevalidate } from 'workbox-strategies';

clientsClaim();

precacheAndRoute(self.__WB_MANIFEST);

const fileExtensionRegexp = new RegExp('/[^/?]+\\.[^/]+$');
registerRoute(
  ({ request, url }) => {
    if (request.mode !== 'navigate') {
      return false;
    }
    if (url.pathname.startsWith('/_')) {
      return false;
    }
    if (url.pathname.match(fileExtensionRegexp)) {
      return false;
    }
    return true;
  },
  createHandlerBoundToURL(process.env.PUBLIC_URL + '/index.html')
);

registerRoute(
  ({ url }) => url.origin === self.location.origin && url.pathname.endsWith('.png'),
  new StaleWhileRevalidate({
    cacheName: 'images',
    plugins: [new ExpirationPlugin({ maxEntries: 50 })],
  })
);

// Sons et images lourds : cache à la demande (hors precache webpack).
// Les lecteurs audio demandent les fichiers par plages (en-tête Range) : le serveur répond 206,
// réponse partielle que le Cache API refuse. On télécharge donc le fichier entier (200) une fois,
// on le met en cache, puis chaque plage demandée est découpée dans cette copie complète.
const MEDIA_CACHE = 'media';
const mediaExpiration = new CacheExpiration(MEDIA_CACHE, {
  maxEntries: 80,
  maxAgeSeconds: 30 * 24 * 60 * 60,
});
/** Téléchargements complets en cours, par URL : un seul par fichier même si plusieurs plages arrivent. */
const mediaDownloads = new Map();

function downloadMediaOnce(url, cache) {
  if (!mediaDownloads.has(url)) {
    const download = fetch(url)
      .then(async (response) => {
        if (response.status !== 200) return;
        await cache.put(url, response);
        await mediaExpiration.updateTimestamp(url);
        await mediaExpiration.expireEntries();
      })
      .finally(() => mediaDownloads.delete(url));
    mediaDownloads.set(url, download);
  }
  return mediaDownloads.get(url);
}

async function getFullMediaResponse(request) {
  const cache = await caches.open(MEDIA_CACHE);
  const cached = await cache.match(request.url);
  if (cached) {
    void mediaExpiration.updateTimestamp(request.url);
    return cached;
  }
  try {
    await downloadMediaOnce(request.url, cache);
  } catch (_) {
    // Réseau indisponible : la requête d'origine ci-dessous échouera de la même façon.
  }
  return (await cache.match(request.url)) ?? fetch(request);
}

registerRoute(
  ({ url }) => {
    if (url.origin !== self.location.origin) return false;
    return /\.(?:mp3|jpe?g|webp)$/i.test(url.pathname);
  },
  async ({ request }) => {
    const response = await getFullMediaResponse(request);
    if (request.headers.has('range') && response.status === 200) {
      return createPartialResponse(request, response);
    }
    return response;
  }
);

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});
