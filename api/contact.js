#!/usr/bin/env node
// API de contact de killian-lecrut.com — envoi transactionnel via Brevo.
// Volontairement sans dépendance : node:http + fetch (Node >= 22).
// La clé Brevo et les adresses viennent de l'environnement
// (/etc/api-email/brevo.env, chargé par systemd) : jamais dans le dépôt.

'use strict';

const http = require('node:http');
const { handleChat } = require('./chat.js');
const crypto = require('node:crypto');

const PORT = Number(process.env.HTTP_PORT || 4311);
const BREVO_KEY = process.env.BREVO_API_KEY;
const TO = process.env.CONTACT_TO;
const FROM_EMAIL = process.env.CONTACT_FROM_EMAIL;
const FROM_NAME = process.env.CONTACT_FROM_NAME || 'Formulaire';
const CONFIRM_FROM_NAME = process.env.CONTACT_CONFIRM_FROM_NAME || 'Killian Lecrut';

const MAX_BODY = 16 * 1024;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const MIN_ELAPSED_MS = 3000;

if (require.main === module && (!BREVO_KEY || !TO || !FROM_EMAIL)) {
  console.error('Configuration incomplete : BREVO_API_KEY, CONTACT_TO, CONTACT_FROM_EMAIL requis.');
  process.exit(1);
}

const hits = new Map(); // ip -> number[] (timestamps)

function rateLimited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (list.length >= RATE_MAX) {
    hits.set(ip, list);
    return true;
  }
  list.push(now);
  hits.set(ip, list);
  return false;
}

setInterval(() => {
  const now = Date.now();
  for (const [ip, list] of hits) {
    const kept = list.filter((t) => now - t < RATE_WINDOW_MS);
    if (kept.length) hits.set(ip, kept);
    else hits.delete(ip);
  }
}, RATE_WINDOW_MS).unref();

const ipHash = (ip) => crypto.createHash('sha256').update(String(ip)).digest('hex').slice(0, 10);

const clean = (v) => (typeof v === 'string' ? v.trim() : '');

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

function validate(body) {
  const errors = {};
  const nom = clean(body.nom);
  const email = clean(body.email);
  const entreprise = clean(body.entreprise);
  const message = clean(body.message);

  if (nom.length < 2 || nom.length > 80) errors.nom = 'Indiquez votre nom.';
  if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email) || email.length > 160)
    errors.email = 'Indiquez une adresse email valide.';
  if (entreprise.length > 80) errors.entreprise = 'Trop long.';
  if (message.length < 10 || message.length > 4000)
    errors.message = 'Décrivez votre besoin en quelques mots (10 à 4000 caractères).';
  if (body.consentement !== true) errors.consentement = 'Votre accord est nécessaire.';

  return { errors, data: { nom, email, entreprise, message } };
}

function emailContent(d) {
  const rows = [
    ['Nom', d.nom],
    ['Email', d.email],
    ['Entreprise', d.entreprise || '—'],
  ];
  const replyHref =
    'mailto:' + d.email + '?subject=' + encodeURIComponent('Re: votre message sur killian-lecrut.com');
  const teaser = d.message.length > 120 ? d.message.slice(0, 120) + '…' : d.message;

  const html = [
    '<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width,initial-scale=1">',
    '<meta name="color-scheme" content="light only">',
    '<title>Nouveau message</title></head>',
    '<body style="margin:0;padding:0;background:#EFE3D2;">',
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#EFE3D2;padding:28px 12px;">',
    '<tr><td align="center">',
    '<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:600px;max-width:100%;background:#FBF5EA;border-radius:20px;overflow:hidden;box-shadow:0 18px 40px -28px rgba(41,28,14,.9);">',

    // en-tête
    '<tr><td style="padding:26px 32px 18px;border-bottom:1px solid #E3D5C1;">',
    '<div style="font-family:Georgia,\'Times New Roman\',serif;font-size:21px;color:#291C0E;">Killian <em>Lecrut</em></div>',
    '<div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#8A7361;margin-top:6px;">Développeur web indépendant · Guadeloupe</div>',
    '</td></tr>',

    // bandeau
    '<tr><td style="padding:22px 32px 0;">',
    '<div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#6E473B;">Nouveau message depuis le site</div>',
    '<div style="font-family:Georgia,\'Times New Roman\',serif;font-size:25px;line-height:1.25;color:#291C0E;margin:8px 0 0;">' +
      esc(d.nom) +
      '</div>',
    '<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;color:#6A5340;margin-top:4px;">' +
      '<a href="mailto:' + esc(d.email) + '" style="color:#6E473B;text-decoration:none;">' + esc(d.email) + '</a>' +
      (d.entreprise ? ' · ' + esc(d.entreprise) : '') +
      '</div>',
    '</td></tr>',

    // message
    '<tr><td style="padding:20px 32px 0;">',
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FFFFFF;border-radius:14px;border:1px solid #E7DACA;">',
    '<tr><td style="padding:18px 20px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#291C0E;white-space:pre-wrap;">' +
      esc(d.message) +
      '</td></tr></table>',
    '</td></tr>',

    // bouton
    '<tr><td style="padding:24px 32px 0;">',
    '<table role="presentation" cellpadding="0" cellspacing="0"><tr>',
    '<td style="background:#6E473B;border-radius:999px;">',
    '<a href="' + replyHref + '" style="display:inline-block;padding:13px 24px;font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:bold;color:#FBF5EA;text-decoration:none;">Répondre à ' + esc(d.nom.split(' ')[0]) + '</a>',
    '</td></tr></table>',
    '<div style="font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#8A7361;margin-top:10px;">La réponse part directement au visiteur, pas à toi.</div>',
    '</td></tr>',

    // pied
    '<tr><td style="padding:22px 32px 26px;">',
    '<div style="border-top:1px solid #E3D5C1;padding-top:16px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.7;color:#8A7361;">',
    'killian-lecrut.com · WhatsApp 06 41 97 03 83 · Appel +590 691 24 48 57',
    '</div>',
    '</td></tr>',

    '</table>',
    '<div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#9A8571;padding:14px 8px 0;">Reçu via le formulaire de contact du site.</div>',
    '</td></tr></table></body></html>',
  ].join('');

  const text = [
    'Nouveau message depuis killian-lecrut.com',
    '',
    ...rows.map(([k, v]) => `${k} : ${v}`),
    '',
    'Message :',
    d.message,
    '',
    `Répondre : ${replyHref}`,
    '',
    '— Formulaire de killian-lecrut.com',
  ].join('\n');

  return { html, text, teaser };
}

function confirmationContent(d) {
  const prenom = d.nom.split(' ')[0];
  const html = [
    '<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width,initial-scale=1">',
    '<meta name="color-scheme" content="light only">',
    '<title>Message bien reçu</title></head>',
    '<body style="margin:0;padding:0;background:#EFE3D2;">',
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#EFE3D2;padding:28px 12px;">',
    '<tr><td align="center">',
    '<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:600px;max-width:100%;background:#FBF5EA;border-radius:20px;overflow:hidden;box-shadow:0 18px 40px -28px rgba(41,28,14,.9);">',

    '<tr><td style="padding:26px 32px 18px;border-bottom:1px solid #E3D5C1;">',
    '<div style="font-family:Georgia,\'Times New Roman\',serif;font-size:21px;color:#291C0E;">Killian <em>Lecrut</em></div>',
    '<div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#8A7361;margin-top:6px;">Développeur web indépendant · Guadeloupe</div>',
    '</td></tr>',

    '<tr><td style="padding:26px 32px 0;">',
    '<div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#6E473B;">Accusé de réception</div>',
    '<div style="font-family:Georgia,\'Times New Roman\',serif;font-size:26px;line-height:1.3;color:#291C0E;margin:8px 0 0;">Votre message est bien arrivé, ' +
      esc(prenom) +
      '.</div>',
    '<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.65;color:#3B2A1A;margin-top:14px;">' +
      'Je lis les demandes moi-même, et je vous réponds personnellement à cette adresse. Pas de robot, pas de rappel automatique.' +
      '</div>',
    '</td></tr>',

    '<tr><td style="padding:20px 32px 0;">',
    '<div style="font-family:Arial,Helvetica,sans-serif;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:#8A7361;margin-bottom:8px;">Ce que vous m\'avez écrit</div>',
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FFFFFF;border-radius:14px;border:1px solid #E7DACA;">',
    '<tr><td style="padding:16px 18px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#4A382A;white-space:pre-wrap;">' +
      esc(d.message) +
      '</td></tr></table>',
    '</td></tr>',

    '<tr><td style="padding:22px 32px 0;">',
    '<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.65;color:#3B2A1A;">' +
      'Si votre demande est urgente, le plus direct reste WhatsApp ou le téléphone :' +
      '</div>',
    '<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;color:#291C0E;margin-top:10px;line-height:1.9;">' +
      '<a href="https://wa.me/33641970383" style="color:#6E473B;text-decoration:none;">WhatsApp · 06 41 97 03 83</a><br>' +
      '<a href="tel:+590691244857" style="color:#6E473B;text-decoration:none;">Appel · +590 691 24 48 57</a>' +
      '</div>',
    '</td></tr>',

    '<tr><td style="padding:24px 32px 26px;">',
    '<div style="border-top:1px solid #E3D5C1;padding-top:16px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.7;color:#8A7361;">' +
      'Cette confirmation est automatique. Si vous répondez à ce message, votre réponse m\'arrive directement.' +
      '<br>killian-lecrut.com' +
      '</div>',
    '</td></tr>',

    '</table></td></tr></table></body></html>',
  ].join('');

  const text = [
    `Votre message est bien arrivé, ${prenom}.`,
    '',
    'Je lis les demandes moi-même et je vous réponds personnellement à cette adresse.',
    '',
    'Ce que vous m\'avez écrit :',
    d.message,
    '',
    'Urgent ? WhatsApp 06 41 97 03 83 · Appel +590 691 24 48 57',
    '',
    'Cette confirmation est automatique. Si vous répondez à ce message, votre réponse m\'arrive directement.',
    '— Killian Lecrut, killian-lecrut.com',
  ].join('\n');

  return { html, text };
}

async function sendBrevo(d) {
  const { html, text } = emailContent(d);
  const res = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    signal: AbortSignal.timeout(8000),
    headers: {
      'api-key': BREVO_KEY,
      'content-type': 'application/json',
      accept: 'application/json',
      'user-agent': 'killian-lecrut-contact/1.0',
    },
    body: JSON.stringify({
      sender: { name: FROM_NAME, email: FROM_EMAIL },
      to: [{ email: TO }],
      replyTo: { email: d.email, name: d.nom },
      subject: `[Site] ${d.nom}${d.entreprise ? ' — ' + d.entreprise : ''}`,
      htmlContent: html,
      textContent: text,
      headers: { 'X-Mailin-custom': `contact-site:${ipHash(d.email)}` },
    }),
  });
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`brevo ${res.status} ${body.slice(0, 200)}`);
  }
  return res.status;
}

async function sendConfirmation(d) {
  const { html, text } = confirmationContent(d);
  const res = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    signal: AbortSignal.timeout(8000),
    headers: {
      'api-key': BREVO_KEY,
      'content-type': 'application/json',
      accept: 'application/json',
      'user-agent': 'killian-lecrut-contact/1.0',
    },
    body: JSON.stringify({
      sender: { name: CONFIRM_FROM_NAME, email: FROM_EMAIL },
      to: [{ email: d.email, name: d.nom }],
      replyTo: { email: TO },
      subject: 'Votre message est bien arrivé — Killian Lecrut',
      htmlContent: html,
      textContent: text,
      headers: { 'X-Mailin-custom': 'confirmation-site' },
    }),
  });
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`brevo confirm ${res.status} ${body.slice(0, 200)}`);
  }
  return res.status;
}

// Une seule confirmation par adresse et par heure : le formulaire ne doit pas
// servir à envoyer du courrier à quelqu'un d'autre.
const confirmHits = new Map();
function allowConfirmation(email) {
  const key = email.toLowerCase();
  const now = Date.now();
  const last = confirmHits.get(key) || 0;
  if (now - last < 60 * 60 * 1000) return false;
  confirmHits.set(key, now);
  if (confirmHits.size > 500) {
    for (const [k, t] of confirmHits) if (now - t > 60 * 60 * 1000) confirmHits.delete(k);
  }
  return true;
}

function send(res, code, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(code, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
  });
  res.end(body);
}

const server = http.createServer(async (req, res) => {
  const t0 = Date.now();
  const ip = (req.headers['x-real-ip'] || req.headers['x-forwarded-for'] || req.socket.remoteAddress || '')
    .toString()
    .split(',')[0]
    .trim();

  // Assistant du site : route distincte, son propre quota et son propre modèle.
  if (req.url === '/api/chat' || req.url === '/api/chat/') return handleChat(req, res, ip);

  if (req.method === 'GET') return send(res, 200, { ok: true });
  if (req.method !== 'POST') return send(res, 405, { ok: false, error: 'method_not_allowed' });
  if (req.url !== '/api/contact' && req.url !== '/') return send(res, 404, { ok: false, error: 'not_found' });

  if (rateLimited(ip)) {
    console.log(JSON.stringify({ ts: new Date().toISOString(), status: 429, ip: ipHash(ip), ms: Date.now() - t0 }));
    return send(res, 429, { ok: false, error: 'too_many_requests' });
  }

  let raw = '';
  let tooBig = false;
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > MAX_BODY) {
      tooBig = true;
      break;
    }
  }
  if (tooBig) return send(res, 413, { ok: false, error: 'payload_too_large' });

  let body;
  try {
    body = JSON.parse(raw || '{}');
  } catch {
    return send(res, 400, { ok: false, error: 'invalid_json' });
  }

  // Anti-spam silencieux : on répond « ok » sans rien envoyer.
  const elapsed = Number(body.elapsed);
  if (clean(body.site_web) !== '' || (Number.isFinite(elapsed) && elapsed < MIN_ELAPSED_MS)) {
    console.log(JSON.stringify({ ts: new Date().toISOString(), status: 202, spam: true, ip: ipHash(ip) }));
    return send(res, 202, { ok: true });
  }

  const { errors, data } = validate(body);
  if (Object.keys(errors).length) return send(res, 400, { ok: false, error: 'validation', fields: errors });

  try {
    const upstream = await sendBrevo(data);
    // La confirmation au visiteur ne doit jamais faire échouer l'envoi principal.
    if (allowConfirmation(data.email)) {
      sendConfirmation(data).catch((err) =>
        console.error(JSON.stringify({ ts: new Date().toISOString(), status: 'confirm_failed', error: String(err).slice(0, 200) }))
      );
    }
    console.log(JSON.stringify({ ts: new Date().toISOString(), status: 201, upstream, ip: ipHash(ip), ms: Date.now() - t0 }));
    return send(res, 201, { ok: true });
  } catch (err) {
    console.error(JSON.stringify({ ts: new Date().toISOString(), status: 502, error: String(err).slice(0, 300), ip: ipHash(ip) }));
    return send(res, 502, { ok: false, error: 'upstream' });
  }
});

server.requestTimeout = 15000;
server.headersTimeout = 10000;

if (require.main === module) {
  server.listen(PORT, '127.0.0.1', () => {
    console.log(JSON.stringify({ ts: new Date().toISOString(), event: 'listen', port: PORT }));
  });
}

for (const sig of ['SIGTERM', 'SIGINT']) {
  process.on(sig, () => server.close(() => process.exit(0)));
}

module.exports = { emailContent, confirmationContent, validate, server, esc };
