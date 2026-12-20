'use strict';

const {
  stripCrLf,
  isValidEmail,
  getClientIp,
  checkRateLimit,
  sendJson,
  readJsonBody,
  getAuthenticatedSession,
  sendViaResend
} = require('./_lib/security');
const { renderPortfolioEmail } = require('./_lib/email-template');

const DEFAULT_REPLY_TO = process.env.CONTACT_TO_EMAIL || 'pawargunjan36@gmail.com';

function parseAddressList(input, maxCount = 5) {
  if (!input) return [];
  const rawList = Array.isArray(input) ? input : String(input).split(',');
  const cleaned = rawList.map((s) => stripCrLf(s)).filter(Boolean);
  if (cleaned.length > maxCount) {
    throw new Error(`Maximum ${maxCount} recipients allowed per field.`);
  }
  for (const addr of cleaned) {
    if (!isValidEmail(addr)) {
      throw new Error(`Invalid email address: ${addr}`);
    }
  }
  return cleaned;
}

function wrapPortfolioEmailTemplate({ subject, messageText, replyTo, badge, ctaLabel, ctaUrl }) {
  return renderPortfolioEmail({
    badge: badge || 'Direct Dispatch',
    heading: subject,
    preheader: messageText,
    messageText,
    ctaLabel: ctaLabel === '' ? '' : (ctaLabel || 'View Portfolio & Case Studies'),
    ctaUrl: ctaUrl || 'https://gunjansinghpawar.vercel.com/projects.html',
    replyToEmail: replyTo || DEFAULT_REPLY_TO,
    footerNote: `Direct message from Gunjan Singh Pawar • Reply to ${replyTo || DEFAULT_REPLY_TO}`
  });
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
  }

  const session = getAuthenticatedSession(req);
  if (!session) {
    return sendJson(res, 401, { ok: false, error: 'Unauthorized. Sign in required to send custom mail.' });
  }

  const ip = getClientIp(req);
  const rl = checkRateLimit(`custom-mail:${ip}`, 20, 60 * 60 * 1000);
  if (!rl.allowed) {
    res.setHeader('Retry-After', String(rl.retryAfterSec));
    return sendJson(res, 429, {
      ok: false,
      error: `Rate limit reached. Retry after ${rl.retryAfterSec}s.`
    });
  }

  let body;
  try {
    body = await readJsonBody(req, 128 * 1024);
  } catch (err) {
    const code = err.message === 'PAYLOAD_TOO_LARGE' ? 413 : 400;
    return sendJson(res, code, { ok: false, error: 'Invalid JSON request body.' });
  }

  let toList;
  let ccList;
  let bccList;
  try {
    toList = parseAddressList(body.to, 5);
    ccList = parseAddressList(body.cc, 5);
    bccList = parseAddressList(body.bcc, 5);
  } catch (addrErr) {
    return sendJson(res, 400, { ok: false, error: addrErr.message });
  }

  if (!toList.length) {
    return sendJson(res, 400, { ok: false, error: 'At least one valid recipient (To) is required.' });
  }

  const subject = stripCrLf(body.subject || '');
  const replyTo = stripCrLf(body.replyTo || DEFAULT_REPLY_TO);
  const rawMessage = String(body.message || '').trim();
  const format = String(body.format || 'styled'); // 'styled' | 'text' | 'html'
  const badge = stripCrLf(body.badge || 'Direct Dispatch').slice(0, 40);
  const ctaLabel = body.ctaLabel === '' ? '' : stripCrLf(body.ctaLabel || 'View Portfolio & Case Studies').slice(0, 50);
  const ctaUrl = stripCrLf(body.ctaUrl || 'https://gunjansinghpawar.vercel.com/projects.html');

  if (!subject || subject.length > 200) {
    return sendJson(res, 400, { ok: false, error: 'Subject is required (max 200 chars).' });
  }
  if (!isValidEmail(replyTo)) {
    return sendJson(res, 400, { ok: false, error: 'Reply-To must be a valid email address.' });
  }
  if (!rawMessage || rawMessage.length > 20000) {
    return sendJson(res, 400, { ok: false, error: 'Message body is required (max 20,000 chars).' });
  }

  const html = format === 'html'
    ? rawMessage
    : format === 'text'
      ? undefined
      : wrapPortfolioEmailTemplate({ subject, messageText: rawMessage, replyTo, badge, ctaLabel, ctaUrl });

  const text = format === 'html'
    ? rawMessage.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
    : rawMessage;

  try {
    const result = await sendViaResend({
      to: toList,
      cc: ccList,
      bcc: bccList,
      replyTo,
      subject,
      html,
      text
    });

    return sendJson(res, 200, {
      ok: true,
      id: result.id || null,
      to: toList,
      sentBy: session.sub,
      sentAt: new Date().toISOString()
    });
  } catch (err) {
    const status = err.code === 'MISSING_RESEND_KEY' ? 503 : 502;
    return sendJson(res, status, {
      ok: false,
      error: err.message || 'Resend delivery failed.'
    });
  }
};
