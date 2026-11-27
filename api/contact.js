#!/usr/bin/env node
// API de contact de killian-lecrut.com — envoi transactionnel via Brevo.
// Volontairement sans dépendance : node:http + fetch (Node >= 22).
// La clé Brevo et les adresses viennent de l'environnement
// (/etc/refonte-api/brevo.env, chargé par systemd) : jamais dans le dépôt.

'use strict';

const http = require('node:http');
const crypto = require('node:crypto');

const PORT = Number(process.env.HTTP_PORT || 4311);
const BREVO_KEY = process.env.BREVO_API_KEY;
const TO = process.env.CONTACT_TO;
const FROM_EMAIL = process.env.CONTACT_FROM_EMAIL;
const FROM_NAME = process.env.CONTACT_FROM_NAME || 'Formulaire';

const MAX_BODY = 16 * 1024;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const MIN_ELAPSED_MS = 3000;

if (!BREVO_KEY || !TO || !FROM_EMAIL) {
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
    ['Message', d.message],
  ];
  const html = `<div style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;font-size:15px;line-height:1.55;color:#291C0E">
  <h2 style="margin:0 0 16px;font-size:18px">Nouveau message depuis killian-lecrut.com</h2>
  <table cellpadding="0" cellspacing="0" style="border-collapse:collapse">
  ${rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 18px 6px 0;vertical-align:top;color:#6E473B">${esc(k)}</td><td style="padding:6px 0;white-space:pre-wrap">${esc(v)}</td></tr>`
    )
    .join('\n')}
  </table>
  <p style="margin:18px 0 0;font-size:12px;color:#8A7361">Répondre à ce message écrit directement au visiteur.</p>
</div>`;
  const text = rows.map(([k, v]) => `${k} : ${v}`).join('\n');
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
    console.log(JSON.stringify({ ts: new Date().toISOString(), status: 201, upstream, ip: ipHash(ip), ms: Date.now() - t0 }));
    return send(res, 201, { ok: true });
  } catch (err) {
    console.error(JSON.stringify({ ts: new Date().toISOString(), status: 502, error: String(err).slice(0, 300), ip: ipHash(ip) }));
    return send(res, 502, { ok: false, error: 'upstream' });
  }
});

server.requestTimeout = 15000;
server.headersTimeout = 10000;
server.listen(PORT, '127.0.0.1', () => {
  console.log(JSON.stringify({ ts: new Date().toISOString(), event: 'listen', port: PORT }));
});

for (const sig of ['SIGTERM', 'SIGINT']) {
  process.on(sig, () => server.close(() => process.exit(0)));
}
