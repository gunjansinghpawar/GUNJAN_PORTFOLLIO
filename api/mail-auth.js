'use strict';

const {
  stripCrLf,
  getClientIp,
  checkRateLimit,
  sendJson,
  readJsonBody,
  constantTimeMatch,
  signSessionToken,
  isSecureRequest,
  buildSessionCookie,
  getAuthenticatedSession,
  SESSION_TTL_SECONDS
} = require('./_lib/security');

const ALLOWED_ADMIN_EMAILS = new Set(
  [
    process.env.ADMIN_MAIL_USER || 'pawargunjan36@gmail.com',
    'pawargunjan36@gmail.com',
    'gunjansinghpawar@gmail.com'
  ].map((s) => s.trim().toLowerCase())
);

module.exports = async function handler(req, res) {
  if (req.method === 'GET') {
    const session = getAuthenticatedSession(req);
    if (!session) {
      return sendJson(res, 401, { ok: false, authenticated: false });
    }
    return sendJson(res, 200, {
      ok: true,
      authenticated: true,
      user: session.sub,
      expiresAt: session.exp
    });
  }

  if (req.method === 'DELETE') {
    res.setHeader('Set-Cookie', buildSessionCookie('', 0, isSecureRequest(req)));
    return sendJson(res, 200, { ok: true, authenticated: false });
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST, DELETE');
    return sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
  }

  if (!process.env.ADMIN_MAIL_PASSWORD) {
    return sendJson(res, 503, {
      ok: false,
      error: 'Mail console login is not configured on the server (ADMIN_MAIL_PASSWORD unset).'
    });
  }

  const ip = getClientIp(req);
  const rl = checkRateLimit(`mail-auth:${ip}`, 5, 15 * 60 * 1000);
  if (!rl.allowed) {
    res.setHeader('Retry-After', String(rl.retryAfterSec));
    return sendJson(res, 429, {
      ok: false,
      error: `Too many login attempts. Locked for ${rl.retryAfterSec}s.`
    });
  }

  let body;
  try {
    body = await readJsonBody(req, 16 * 1024);
  } catch (_) {
    return sendJson(res, 400, { ok: false, error: 'Invalid JSON payload.' });
  }

  const email = stripCrLf(body.email || '').toLowerCase();
  const password = String(body.password || '');

  const emailOk = ALLOWED_ADMIN_EMAILS.has(email);
  const passOk = constantTimeMatch(password, process.env.ADMIN_MAIL_PASSWORD);

  if (!emailOk || !passOk) {
    return sendJson(res, 401, { ok: false, authenticated: false, error: 'Invalid email or password.' });
  }

  const token = signSessionToken(email);
  res.setHeader('Set-Cookie', buildSessionCookie(token, SESSION_TTL_SECONDS, isSecureRequest(req)));
  return sendJson(res, 200, {
    ok: true,
    authenticated: true,
    user: email
  });
};
