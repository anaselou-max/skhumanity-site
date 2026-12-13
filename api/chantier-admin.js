// Fichier : api/chantier-admin.js
// Route Vercel : POST /api/chantier-admin   (utilisée par la page /admin/chantier)
// Réservée à l'association : même code d'accès que la cagnotte (ADMIN_TOKEN), comparé en temps
// constant, blocage 15 minutes après 10 codes faux. Les visiteurs n'ont aucun moyen d'écrire.
//
// Actions (champ "action" du corps JSON) :
//   check   vérifie le code, renvoie l'état du stockage
//   upload  enregistre une photo déjà compressée par le navigateur (pleine taille + miniature)
//   save    publie le journal complet (validé champ par champ) ; refusé s'il a été modifié
//           entre-temps ailleurs (évite d'écraser une publication faite depuis un autre appareil)
//   undo    revient à la version publiée précédente (10 versions conservées)
// Les photos qui ne sont plus utilisées, ni par le journal ni par les versions conservées,
// sont supprimées automatiquement à chaque publication.

import crypto from 'node:crypto';
import { redis, storeConfigured } from './_store.js';
import {
  DATA_KEY, LOG_KEY, MEDIA_SET, SIZES_KEY, LOG_DEPTH, mediaKey,
  checkAdmin, cleanData, uploadedIds, parseBody,
} from './_chantier.js';

const MAX_FULL = 1600 * 1024;   // photo pleine taille : 1,6 Mo maximum (en pratique 250 à 500 Ko)
const MAX_MINI = 400 * 1024;    // miniature : 400 Ko maximum (en pratique 60 à 120 Ko)
const MAX_PHOTOS = 400;         // garde-fou : environ 250 Mo de stockage gratuit Upstash

function jpegB64(b64, max, label) {
  if (typeof b64 !== 'string' || !/^[A-Za-z0-9+/]+=*$/.test(b64)) throw Object.assign(new Error(label + ' illisible.'), { userError: true });
  const buf = Buffer.from(b64, 'base64');
  if (buf.length < 100 || buf[0] !== 0xFF || buf[1] !== 0xD8 || buf[2] !== 0xFF) throw Object.assign(new Error(label + ' : seules les photos JPEG compressées par la page d’administration sont acceptées.'), { userError: true });
  if (buf.length > max) throw Object.assign(new Error(label + ' trop lourde.'), { userError: true });
  return buf.length;
}

async function storage() {
  const [count, sizes, versions] = await redis(['SCARD', MEDIA_SET], ['HVALS', SIZES_KEY], ['LLEN', LOG_KEY]);
  const octets = (sizes || []).reduce((s, v) => s + (Number(v) || 0), 0);
  return { photos: Number(count) || 0, octets, versions: Number(versions) || 0 };
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Méthode non autorisée.' });
  }
  if (!storeConfigured()) {
    return res.status(503).json({ error: 'Stockage non configuré : connectez Upstash Redis au projet sur Vercel, puis redéployez.' });
  }

  try {
    if (!(await checkAdmin(req, res))) return;
    const body = parseBody(req);

    if (body.action === 'check') {
      return res.status(200).json({ ok: true, stockage: await storage() });
    }

    if (body.action === 'upload') {
      const [count] = await redis(['SCARD', MEDIA_SET]);
      if (Number(count) >= MAX_PHOTOS) return res.status(507).json({ error: 'Stockage plein : supprimez d’anciennes photos avant d’en ajouter.' });
      const fullSize = jpegB64(body.full, MAX_FULL, 'Photo');
      const miniSize = jpegB64(body.mini, MAX_MINI, 'Miniature');
      const id = crypto.randomBytes(8).toString('hex');
      await redis(
        ['SET', mediaKey(id, false), body.full],
        ['SET', mediaKey(id, true), body.mini],
        ['SADD', MEDIA_SET, id],
        ['HSET', SIZES_KEY, id, String(fullSize + miniSize)],
      );
      return res.status(200).json({
        ok: true,
        media: { id, type: 'photo', src: '/api/chantier-media?id=' + id, mini: '/api/chantier-media?id=' + id + '&t=1' },
      });
    }

    if (body.action === 'save') {
      const clean = cleanData(body.data);
      const [currentRaw] = await redis(['GET', DATA_KEY]);
      if (currentRaw) {
        const current = JSON.parse(currentRaw);
        if (String(body.base || '') !== String(current.maj || '')) {
          return res.status(409).json({ error: 'Le journal a été modifié depuis un autre appareil. Rechargez la page pour repartir de la dernière version publiée.' });
        }
      }
      const commands = [];
      if (currentRaw) commands.push(['LPUSH', LOG_KEY, currentRaw], ['LTRIM', LOG_KEY, 0, LOG_DEPTH - 1]);
      commands.push(['SET', DATA_KEY, JSON.stringify(clean)], ['LRANGE', LOG_KEY, 0, LOG_DEPTH - 1], ['SMEMBERS', MEDIA_SET]);
      const out = await redis(...commands);
      const [log, members] = out.slice(-2);

      // Nettoyage : photos absentes du journal publié et des versions conservées
      const keep = uploadedIds(clean);
      (log || []).forEach((raw) => { try { uploadedIds(JSON.parse(raw)).forEach((id) => keep.add(id)); } catch (e) { /* version illisible ignorée */ } });
      const orphans = (members || []).filter((id) => !keep.has(id));
      if (orphans.length) {
        await redis(
          ['DEL', ...orphans.flatMap((id) => [mediaKey(id, false), mediaKey(id, true)])],
          ['SREM', MEDIA_SET, ...orphans],
          ['HDEL', SIZES_KEY, ...orphans],
        );
      }
      return res.status(200).json({ ok: true, maj: clean.maj, data: clean, stockage: await storage() });
    }

    if (body.action === 'undo') {
      const [prevRaw] = await redis(['LPOP', LOG_KEY]);
      if (!prevRaw) return res.status(404).json({ error: 'Aucune version précédente à restaurer.' });
      const prev = JSON.parse(prevRaw);
      prev.maj = new Date().toISOString();
      await redis(['SET', DATA_KEY, JSON.stringify(prev)]);
      return res.status(200).json({ ok: true, maj: prev.maj, data: prev, stockage: await storage() });
    }

    return res.status(400).json({ error: 'Action inconnue.' });
  } catch (err) {
    if (err && err.userError) return res.status(400).json({ error: err.message });
    console.error('api/chantier-admin :', err && err.message);
    return res.status(503).json({ error: 'Stockage momentanément indisponible. Rechargez la page pour vérifier ce qui a été enregistré.' });
  }
}
