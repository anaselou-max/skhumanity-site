// Fichier : api/chantier-media.js
// Route Vercel : GET /api/chantier-media?id=<identifiant>[&t=1]
// Sert une photo du chantier envoyée depuis /admin/chantier (t=1 : miniature).
// Chaque identifiant est unique et n'est jamais réutilisé : la photo est mise en cache un an
// par le CDN Vercel et par les navigateurs, la base n'est donc lue qu'une fois par région.

import { storeConfigured, redisRead } from './_store.js';
import { mediaKey, UPLOAD_ID_RE } from './_chantier.js';

export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    return res.status(405).end();
  }
  const id = String((req.query && req.query.id) || '');
  const mini = String((req.query && req.query.t) || '') === '1';
  if (!UPLOAD_ID_RE.test(id)) {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(400).end();
  }
  if (!storeConfigured()) {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(503).end();
  }
  try {
    const [b64] = await redisRead(['GET', mediaKey(id, mini)]);
    if (!b64) {
      res.setHeader('Cache-Control', 'public, max-age=60');
      return res.status(404).end();
    }
    const buf = Buffer.from(b64, 'base64');
    res.setHeader('Content-Type', 'image/jpeg');
    res.setHeader('Content-Length', String(buf.length));
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.setHeader('Vercel-CDN-Cache-Control', 'max-age=31536000');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    if (req.method === 'HEAD') return res.status(200).end();
    return res.status(200).send(buf);
  } catch (err) {
    console.error('api/chantier-media :', err.message);
    res.setHeader('Cache-Control', 'no-store');
    return res.status(503).end();
  }
}
