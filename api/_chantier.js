// Fichier : api/_chantier.js (le préfixe "_" empêche Vercel d'en faire une route publique)
// Outils partagés du « Suivi du chantier » : clés de stockage, contrôle du code d'accès, validation.
//
// Stockage : la même base Upstash Redis que la cagnotte (voir api/_store.js), aucune nouvelle
// configuration. Contenu :
//   skh:chantier            le journal publié (étapes, textes FR/EN, liste des médias)
//   skh:chantier:log        les 10 versions précédentes (bouton « Annuler la dernière publication »)
//   skh:chantier:medias     ensemble des photos envoyées depuis /admin/chantier
//   skh:chantier:m:<id>     photo en pleine taille (JPEG, base64) ; « :t » = miniature
//   skh:chantier:tailles    poids de chaque photo, pour l'indicateur de stockage
// Les photos de la première étape sont des fichiers du site (public/chantier/etape-1/).
// Les vidéos sont soit des fichiers du site, soit des liens YouTube (lecture fluide et gratuite,
// quel que soit le nombre de visiteurs).

import crypto from 'node:crypto';
import { redis } from './_store.js';

export const DATA_KEY = 'skh:chantier';
export const LOG_KEY = 'skh:chantier:log';
export const MEDIA_SET = 'skh:chantier:medias';
export const SIZES_KEY = 'skh:chantier:tailles';
export const mediaKey = (id, mini) => 'skh:chantier:m:' + id + (mini ? ':t' : '');
export const LOG_DEPTH = 10;

const MAX_FAILS = 10;
const FAIL_WINDOW_S = 15 * 60;

function sameSecret(given, expected) {
  const a = crypto.createHash('sha256').update(String(given)).digest();
  const b = crypto.createHash('sha256').update(String(expected)).digest();
  return crypto.timingSafeEqual(a, b);
}

// Contrôle du code d'accès (même code ADMIN_TOKEN et même blocage que la page de la cagnotte).
// Renvoie true si l'accès est accordé ; sinon la réponse d'erreur est déjà envoyée.
export async function checkAdmin(req, res) {
  const adminToken = process.env.ADMIN_TOKEN || '';
  if (adminToken.length < 16) {
    res.status(503).json({ error: 'Code d’accès non configuré : ajoutez ADMIN_TOKEN (16 caractères minimum) dans les variables d’environnement Vercel, puis redéployez.' });
    return false;
  }
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'inconnue';
  const failKey = 'skh:auth:fail:' + crypto.createHash('sha256').update(ip).digest('hex').slice(0, 16);
  const [fails] = await redis(['GET', failKey]);
  if (Number(fails) >= MAX_FAILS) {
    res.status(429).json({ error: 'Trop de codes incorrects. Réessayez dans 15 minutes.' });
    return false;
  }
  const auth = String(req.headers.authorization || '');
  const given = auth.startsWith('Bearer ') ? auth.slice(7) : '';
  if (!given || !sameSecret(given, adminToken)) {
    await redis(['INCR', failKey], ['EXPIRE', failKey, FAIL_WINDOW_S]);
    res.status(401).json({ error: 'Code d’accès incorrect.' });
    return false;
  }
  await redis(['DEL', failKey]);
  return true;
}

// ---------- Validation du journal ----------
const STATUTS = ['terminee', 'en-cours', 'a-venir'];
const ID_RE = /^[a-z0-9-]{1,40}$/;
const DATE_RE = /^\d{4}-(0[1-9]|1[0-2])(-(0[1-9]|[12]\d|3[01]))?$/;
const STATIC_IMG_RE = /^\/chantier\/[a-z0-9][a-z0-9\-/]*\.(jpg|jpeg|png|webp)$/;
const STATIC_VIDEO_RE = /^\/chantier\/[a-z0-9][a-z0-9\-/]*\.mp4$/;
export const UPLOAD_ID_RE = /^[a-f0-9]{16}$/;
const UPLOAD_IMG_RE = /^\/api\/chantier-media\?id=([a-f0-9]{16})(&t=1)?$/;
const YT_RE = /^[A-Za-z0-9_-]{11}$/;

function fail(msg) { const e = new Error(msg); e.userError = true; throw e; }

// Texte propre : sans caractères de contrôle (sauf retours à la ligne), espaces superflus retirés.
function txt(v, max, label, required) {
  let s = typeof v === 'string' ? v : '';
  s = s.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, '').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  if (required && !s) fail(label + ' : ce champ est obligatoire.');
  if (s.length > max) fail(label + ' : ' + max + ' caractères maximum.');
  return s;
}
function bi(v, max, label, requiredFr) {
  const o = v && typeof v === 'object' ? v : {};
  return { fr: txt(o.fr, max, label + ' (FR)', requiredFr), en: txt(o.en, max, label + ' (EN)', false) };
}
function dim(v) { const n = Number(v); return Number.isInteger(n) && n > 0 && n <= 12000 ? n : 0; }

function cleanMedia(m, where) {
  if (!m || typeof m !== 'object') fail(where + ' : média illisible.');
  const id = String(m.id || '');
  if (!ID_RE.test(id)) fail(where + ' : identifiant de média invalide.');
  const legende = bi(m.legende, 300, where + ', légende', false);
  if (m.type === 'photo') {
    const ok = (u) => STATIC_IMG_RE.test(u) || UPLOAD_IMG_RE.test(u);
    if (!ok(m.src) || !ok(m.mini)) fail(where + ' : adresse de photo invalide.');
    return { id, type: 'photo', src: m.src, mini: m.mini, l: dim(m.l), h: dim(m.h), legende };
  }
  if (m.type === 'video') {
    if (!STATIC_VIDEO_RE.test(m.src)) fail(where + ' : adresse de vidéo invalide.');
    if (m.affiche && !STATIC_IMG_RE.test(m.affiche)) fail(where + ' : image d’affiche invalide.');
    return { id, type: 'video', src: m.src, affiche: m.affiche || '', l: dim(m.l), h: dim(m.h), legende };
  }
  if (m.type === 'youtube') {
    if (!YT_RE.test(String(m.yt || ''))) fail(where + ' : lien YouTube invalide.');
    return { id, type: 'youtube', yt: m.yt, legende };
  }
  fail(where + ' : type de média inconnu.');
}

export function cleanData(data) {
  if (!data || typeof data !== 'object' || !Array.isArray(data.etapes)) fail('Données illisibles.');
  if (data.etapes.length < 1 || data.etapes.length > 40) fail('Le journal doit contenir entre 1 et 40 étapes.');
  const stageIds = new Set();
  const mediaIds = new Set();
  const etapes = data.etapes.map((e, i) => {
    const where = 'Étape ' + (i + 1);
    if (!e || typeof e !== 'object') fail(where + ' : illisible.');
    const id = String(e.id || '');
    if (!ID_RE.test(id) || stageIds.has(id)) fail(where + ' : identifiant invalide ou en double.');
    stageIds.add(id);
    const statut = STATUTS.includes(e.statut) ? e.statut : fail(where + ' : statut invalide.');
    const date = e.date ? String(e.date) : '';
    if (date && !DATE_RE.test(date)) fail(where + ' : date invalide.');
    const medias = Array.isArray(e.medias) ? e.medias : [];
    if (medias.length > 80) fail(where + ' : 80 médias maximum par étape.');
    const clean = medias.map((m, j) => cleanMedia(m, where + ', média ' + (j + 1)));
    clean.forEach((m) => { if (mediaIds.has(m.id)) fail(where + ' : média en double.'); mediaIds.add(m.id); });
    const couverture = String(e.couverture || '');
    const coverOk = !couverture || clean.some((m) => m.id === couverture && m.type === 'photo');
    return {
      id,
      statut,
      date,
      titre: bi(e.titre, 140, where + ', titre', true),
      texte: bi(e.texte, 4000, where + ', texte', false),
      couverture: coverOk ? couverture : '',
      medias: clean,
    };
  });
  return { v: 1, maj: new Date().toISOString(), etapes };
}

// Identifiants des photos envoyées depuis l'administration et utilisées par une version du journal.
export function uploadedIds(data) {
  const ids = new Set();
  if (!data || !Array.isArray(data.etapes)) return ids;
  data.etapes.forEach((e) => (e.medias || []).forEach((m) => {
    [m.src, m.mini].forEach((u) => { const r = UPLOAD_IMG_RE.exec(String(u || '')); if (r) ids.add(r[1]); });
  }));
  return ids;
}

export function parseBody(req) {
  let body = req.body || {};
  if (typeof body === 'string') {
    try { body = JSON.parse(body || '{}'); } catch { fail('Requête illisible.'); }
  }
  return body;
}
