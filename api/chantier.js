// Fichier : api/chantier.js
// Route Vercel : GET /api/chantier
// Renvoie le journal du chantier publié depuis /admin/chantier (étapes, textes FR/EN, médias).
// Tant que rien n'a été publié depuis l'administration, répond 404 : la page /chantier affiche
// alors le journal intégré au site (public/chantier/donnees.json).
//
// Cache CDN Vercel d'une minute : une publication est visible par tous en 1 minute maximum.

import { storeConfigured, redisRead } from './_store.js';
import { DATA_KEY } from './_chantier.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Méthode non autorisée.' });
  }
  const bypassCache = Boolean(req.query && req.query.t);

  if (!storeConfigured()) {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(503).json({ error: 'Stockage non configuré.' });
  }
  try {
    const [raw] = await redisRead(['GET', DATA_KEY]);
    if (!raw) {
      res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
      res.setHeader('Vercel-CDN-Cache-Control', bypassCache ? 'no-store' : 'max-age=60');
      return res.status(404).json({ error: 'Aucun journal publié pour le moment.' });
    }
    if (bypassCache) {
      res.setHeader('Cache-Control', 'no-store');
    } else {
      res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
      res.setHeader('Vercel-CDN-Cache-Control', 'max-age=60, stale-while-revalidate=86400');
    }
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    return res.status(200).send(raw);
  } catch (err) {
    console.error('api/chantier :', err.message);
    res.setHeader('Cache-Control', 'no-store');
    return res.status(503).json({ error: 'Stockage momentanément indisponible.' });
  }
}
