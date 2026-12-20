'use strict';

const {
  stripCrLf,
  isValidEmail,
  getClientIp,
  checkRateLimit,
  sendJson,
  readJsonBody,
  sendViaResend
} = require('./_lib/security');
const { renderPortfolioEmail } = require('./_lib/email-template');

const OWNER_EMAIL = process.env.CONTACT_TO_EMAIL || 'pawargunjan36@gmail.com';

function buildOwnerEmailHtml({ name, email, message, submittedAt }) {
  return renderPortfolioEmail({
    badge: 'Portfolio Inquiry',
    heading: `New message from ${name}`,
    preheader: `${name} (${email}): ${message}`,
    metaRows: [
      { label: 'Sender Name', value: name },
      { label: 'Sender Email', value: email, href: `mailto:${email}` },
      { label: 'Submitted (UTC)', value: submittedAt }
    ],
    messageText: message,
    ctaLabel: 'Reply to Visitor',
    ctaUrl: `mailto:${email}`,
    replyToEmail: email,
    footerNote: 'Portfolio Contact Notification • gunjansinghpawar.vercel.com'
  });
}

function buildVisitorReceiptHtml({ name, message }) {
  return renderPortfolioEmail({
    badge: 'Message Confirmation',
    heading: `Thank you for reaching out, ${name}.`,
    preheader: 'We received your message via gunjansinghpawar.vercel.com and will reply shortly.',
    messageText: `Hi ${name},\n\nThank you for connecting through gunjansinghpawar.vercel.com. I have received your message and will respond shortly.\n\nYour message copy:\n${message}`,
    ctaLabel: 'Explore Engineering & Security Projects',
    ctaUrl: 'https://gunjansinghpawar.vercel.com/projects.html',
    replyToEmail: OWNER_EMAIL,
    footerNote: `Automated confirmation from Gunjan Singh Pawar (${OWNER_EMAIL}).`
  });
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
  }

  const ip = getClientIp(req);
  const rl = checkRateLimit(`contact:${ip}`, 6, 10 * 60 * 1000);
  if (!rl.allowed) {
    res.setHeader('Retry-After', String(rl.retryAfterSec));
    return sendJson(res, 429, {
      ok: false,
      error: `Too many requests. Please wait ${rl.retryAfterSec}s before trying again.`
    });
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    const code = err.message === 'PAYLOAD_TOO_LARGE' ? 413 : 400;
    return sendJson(res, code, { ok: false, error: 'Invalid JSON request body.' });
  }

  // Silent honeypot drop for bots
  if (body._honey && String(body._honey).trim() !== '') {
    return sendJson(res, 200, { ok: true, ownerDelivered: true, visitorDelivered: true });
  }

  const name = stripCrLf(body.name || '');
  const email = stripCrLf(body.email || '');
  const message = String(body.message || body.Message || '').trim();

  if (name.length < 2 || name.length > 100) {
    return sendJson(res, 400, { ok: false, error: 'Please provide your name (2-100 characters).' });
  }
  if (!isValidEmail(email)) {
    return sendJson(res, 400, { ok: false, error: 'Please enter a valid email address.' });
  }
  if (message.length < 10 || message.length > 4000) {
    return sendJson(res, 400, { ok: false, error: 'Message must be between 10 and 4000 characters.' });
  }

  const submittedAt = new Date().toISOString();

  try {
    // 1. Send notification to personal Gmail (pawargunjan36@gmail.com)
    const ownerRes = await sendViaResend({
      to: OWNER_EMAIL,
      replyTo: email,
      subject: `[Portfolio Contact] New message from ${name}`,
      html: buildOwnerEmailHtml({ name, email, message, submittedAt }),
      text: `New Portfolio Contact Message\nName: ${name}\nEmail: ${email}\nSubmitted: ${submittedAt}\n\n${message}`
    });

    // 2. Send auto-acknowledgment receipt to visitor's email
    let visitorDelivered = false;
    let visitorNote = '';
    try {
      await sendViaResend({
        to: email,
        replyTo: OWNER_EMAIL,
        subject: 'Thank you for contacting Gunjan Singh Pawar',
        html: buildVisitorReceiptHtml({ name, message }),
        text: `Hi ${name},\n\nThank you for contacting Gunjan Singh Pawar via gunjansinghpawar.vercel.com. I have received your message and will reply shortly.\n\nYour message:\n${message}\n\nBest regards,\nGunjan Singh Pawar\n${OWNER_EMAIL}`
      });
      visitorDelivered = true;
    } catch (visitorErr) {
      visitorNote = visitorErr.status === 403
        ? 'Confirmation email to visitor requires a verified custom domain in RESEND_FROM_EMAIL; notification to owner succeeded.'
        : visitorErr.message;
    }

    return sendJson(res, 200, {
      ok: true,
      id: ownerRes.id || null,
      ownerDelivered: true,
      visitorDelivered,
      note: visitorNote || 'Both owner notification and visitor confirmation email were delivered via Resend.'
    });
  } catch (err) {
    const status = err.code === 'MISSING_RESEND_KEY' ? 503 : 502;
    return sendJson(res, status, {
      ok: false,
      error: err.message || 'Failed to send email via Resend.'
    });
  }
};
