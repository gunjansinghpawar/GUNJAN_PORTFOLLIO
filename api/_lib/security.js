'use strict';

const crypto = require('crypto');

const SESSION_COOKIE_NAME = 'ns_mail_session';
const SESSION_TTL_SECONDS = 4 * 60 * 60; // 4 hours
const RATE_BUCKETS = new Map();

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripCrLf(val) {
  return String(val || '').replace(/[\r\n\0]+/g, ' ').trim();
}

function isValidEmail(email) {
  const clean = stripCrLf(email);
  return /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/.test(clean) && clean.length <= 254;
}

function getClientIp(req) {
  const xff = req.headers && req.headers['x-forwarded-for'];
  if (typeof xff === 'string' && xff.trim()) {
    return xff.split(',')[0].trim();
  }
  return (req.socket && req.socket.remoteAddress) || 'unknown';
}

function checkRateLimit(bucketKey, maxHits, windowMs) {
  const now = Date.now();
  const entry = RATE_BUCKETS.get(bucketKey);
  if (!entry || now - entry.windowStart > windowMs) {
    RATE_BUCKETS.set(bucketKey, { count: 1, windowStart: now });
    return { allowed: true, remaining: maxHits - 1, retryAfterSec: 0 };
  }
  if (entry.count >= maxHits) {
    const retryAfterSec = Math.max(1, Math.ceil((entry.windowStart + windowMs - now) / 1000));
    return { allowed: false, remaining: 0, retryAfterSec };
  }
  entry.count += 1;
  return { allowed: true, remaining: maxHits - entry.count, retryAfterSec: 0 };
}

function resetRateLimitsForTest() {
  RATE_BUCKETS.clear();
}

function setApiSecurityHeaders(res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
}

function sendJson(res, status, payload) {
  setApiSecurityHeaders(res);
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

async function readJsonBody(req, maxBytes = 64 * 1024) {
  if (req.body && typeof req.body === 'object') {
    return req.body;
  }
  if (typeof req.body === 'string') {
    return req.body ? JSON.parse(req.body) : {};
  }
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8').trim();
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch (_) {
        reject(new Error('INVALID_JSON'));
      }
    });
    req.on('error', reject);
  });
}

function getSessionSecret() {
  if (process.env.ADMIN_SESSION_SECRET && process.env.ADMIN_SESSION_SECRET.length >= 16) {
    return process.env.ADMIN_SESSION_SECRET;
  }
  const basis = `${process.env.ADMIN_MAIL_PASSWORD || ''}:${process.env.RESEND_API_KEY || ''}:gunjan-mail-session`;
  return crypto.createHash('sha256').update(basis).digest('hex');
}

function constantTimeMatch(input, expected) {
  const hA = crypto.createHash('sha256').update(String(input || '')).digest();
  const hB = crypto.createHash('sha256').update(String(expected || '')).digest();
  return crypto.timingSafeEqual(hA, hB);
}

function signSessionToken(email) {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payloadObj = { sub: String(email), exp, jti: crypto.randomBytes(12).toString('hex') };
  const payloadB64 = Buffer.from(JSON.stringify(payloadObj), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', getSessionSecret()).update(payloadB64).digest('base64url');
  return `${payloadB64}.${sig}`;
}

function verifySessionToken(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payloadB64, sigB64] = parts;
  const expectedSig = crypto.createHmac('sha256', getSessionSecret()).update(payloadB64).digest('base64url');
  const sigBuf = Buffer.from(sigB64, 'utf8');
  const expBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const data = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
    if (!data || !data.sub || typeof data.exp !== 'number') return null;
    if (data.exp < Math.floor(Date.now() / 1000)) return null;
    return data;
  } catch (_) {
    return null;
  }
}

function parseCookies(req) {
  const raw = (req.headers && req.headers.cookie) || '';
  const out = {};
  raw.split(';').forEach((pair) => {
    const idx = pair.indexOf('=');
    if (idx === -1) return;
    const k = pair.slice(0, idx).trim();
    const v = pair.slice(idx + 1).trim();
    if (k) out[k] = decodeURIComponent(v);
  });
  return out;
}

function isSecureRequest(req) {
  const proto = req.headers && (req.headers['x-forwarded-proto'] || '');
  return proto === 'https' || process.env.VERCEL === '1' || process.env.NODE_ENV === 'production';
}

function buildSessionCookie(token, maxAgeSec, secure) {
  const flags = [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Strict',
    `Max-Age=${maxAgeSec}`
  ];
  if (secure) flags.push('Secure');
  return flags.join('; ');
}

function getAuthenticatedSession(req) {
  if (!process.env.ADMIN_MAIL_PASSWORD) return null;
  const cookies = parseCookies(req);
  return verifySessionToken(cookies[SESSION_COOKIE_NAME]);
}

async function sendViaResend({ to, subject, html, text, replyTo, cc, bcc }, fetchImpl = globalThis.fetch) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    const err = new Error('RESEND_API_KEY is not configured in Vercel Environment Variables.');
    err.code = 'MISSING_RESEND_KEY';
    throw err;
  }
  const from = process.env.RESEND_FROM_EMAIL || 'Gunjan Singh Pawar <onboarding@resend.dev>';
  const payload = {
    from,
    to: Array.isArray(to) ? to : [to],
    subject: stripCrLf(subject),
    html,
    text
  };
  if (replyTo && isValidEmail(replyTo)) payload.reply_to = stripCrLf(replyTo);
  if (Array.isArray(cc) && cc.length) payload.cc = cc;
  if (Array.isArray(bcc) && bcc.length) payload.bcc = bcc;

  const resp = await fetchImpl('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  const data = await resp.json().catch(() => ({}));
  if (!resp.ok) {
    const err = new Error(data.message || `Resend API responded with HTTP ${resp.status}`);
    err.status = resp.status;
    err.resendError = data;
    throw err;
  }
  return data;
}

module.exports = {
  SESSION_COOKIE_NAME,
  SESSION_TTL_SECONDS,
  escapeHtml,
  stripCrLf,
  isValidEmail,
  getClientIp,
  checkRateLimit,
  resetRateLimitsForTest,
  setApiSecurityHeaders,
  sendJson,
  readJsonBody,
  constantTimeMatch,
  signSessionToken,
  verifySessionToken,
  isSecureRequest,
  buildSessionCookie,
  getAuthenticatedSession,
  sendViaResend
};
