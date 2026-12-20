'use strict';

const { escapeHtml, stripCrLf, isValidEmail } = require('./security');

const DEFAULT_PORTFOLIO_URL = 'https://gunjansinghpawar.website/';
const DEFAULT_GITHUB_URL = 'https://github.com/gunjansinghpawar';
const DEFAULT_LINKEDIN_URL = 'https://www.linkedin.com/in/gunjansinghpawar/';
const DEFAULT_REPLY_TO = process.env.CONTACT_TO_EMAIL || 'pawargunjan36@gmail.com';

function linkifySafeText(escapedText) {
  return escapedText.replace(
    /https?:\/\/[A-Za-z0-9._~:/?#[\]@!$&'()*+,;=%-]+/g,
    (url) => {
      const safeHref = url.replace(/"/g, '&quot;');
      return `<a href="${safeHref}" target="_blank" rel="noopener noreferrer" style="color:#0284c7;text-decoration:underline;">${url}</a>`;
    }
  );
}

/**
 * Safely converts sanitized plain text into clean HTML paragraphs and bullet lists.
 */
function formatBodyHtml(messageText) {
  const normalized = String(messageText || '').replace(/\r\n/g, '\n').trim();
  if (!normalized) return '';

  const blocks = normalized.split(/\n{2,}/);
  return blocks
    .map((block) => {
      const lines = block.split('\n').map((l) => l.trimEnd());
      const parts = [];
      let textBuf = [];
      let bulletBuf = [];

      const flushText = () => {
        if (!textBuf.length) return;
        const paraHtml = textBuf.map((l) => linkifySafeText(escapeHtml(l))).join('<br>');
        parts.push(`<p style="margin:0 0 14px 0;color:#1e293b;font-size:15px;line-height:1.72;">${paraHtml}</p>`);
        textBuf = [];
      };

      const flushBullets = () => {
        if (!bulletBuf.length) return;
        const items = bulletBuf
          .map((l) => `<li style="margin:0 0 8px 0;color:#1e293b;font-size:14.5px;line-height:1.65;">${linkifySafeText(escapeHtml(l))}</li>`)
          .join('');
        parts.push(`<ul style="margin:0 0 16px 0;padding-left:20px;">${items}</ul>`);
        bulletBuf = [];
      };

      for (const line of lines) {
        const trimmed = line.trim();
        if (/^[-*•]\s+/.test(trimmed)) {
          flushText();
          bulletBuf.push(trimmed.replace(/^[-*•]\s+/, ''));
        } else {
          flushBullets();
          textBuf.push(line);
        }
      }
      flushText();
      flushBullets();
      return parts.join('');
    })
    .join('');
}

/**
 * Renders a table-based, cross-client compatible HTML email template
 * (Gmail, Outlook Desktop/Web, Apple Mail).
 */
function renderPortfolioEmail({
  badge = 'Direct Communication',
  heading,
  preheader = '',
  messageText = '',
  metaRows = [],
  ctaLabel = 'Explore Portfolio',
  ctaUrl = DEFAULT_PORTFOLIO_URL,
  replyToEmail = DEFAULT_REPLY_TO,
  footerNote = 'Sent securely via Gunjan Singh Pawar Portfolio Dispatch.'
}) {
  const safeBadge = escapeHtml(stripCrLf(badge));
  const safeHeading = escapeHtml(stripCrLf(heading));
  const safePreheader = escapeHtml(stripCrLf(preheader || heading).slice(0, 140));
  const safeReplyTo = isValidEmail(replyToEmail) ? stripCrLf(replyToEmail) : DEFAULT_REPLY_TO;
  const safeCtaUrl = /^(?:https?:\/\/|mailto:)/i.test(String(ctaUrl || '')) ? ctaUrl : DEFAULT_PORTFOLIO_URL;
  const safeFooter = escapeHtml(footerNote);
  const bodyHtml = formatBodyHtml(messageText);

  const metaHtml = Array.isArray(metaRows) && metaRows.length
    ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 20px 0;background-color:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;">
        <tr>
          <td style="padding:14px 18px;">
            ${metaRows
      .map((row) => {
        const k = escapeHtml(row.label || '');
        const v = row.href
          ? `<a href="${escapeHtml(row.href)}" style="color:#0369a1;text-decoration:none;font-weight:600;">${escapeHtml(row.value || '')}</a>`
          : `<span style="color:#0f172a;font-weight:500;">${escapeHtml(row.value || '')}</span>`;
        return `<p style="margin:0 0 6px 0;font-size:13.5px;line-height:1.5;color:#475569;"><strong style="color:#0f172a;">${k}:</strong> ${v}</p>`;
      })
      .join('')}
          </td>
        </tr>
      </table>`
    : '';

  const ctaHtml = ctaLabel
    ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0 22px 0;">
        <tr>
          <td align="left" bgcolor="#0f172a" style="border-radius:8px;">
            <a href="${escapeHtml(safeCtaUrl)}" target="_blank" rel="noopener noreferrer"
               style="display:inline-block;padding:11px 20px;font-family:'Segoe UI',Inter,Arial,sans-serif;font-size:13.5px;font-weight:600;color:#d1ff42;text-decoration:none;border-radius:8px;">
              ${escapeHtml(ctaLabel)} &rarr;
            </a>
          </td>
        </tr>
      </table>`
    : '';

  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="x-apple-disable-message-reformatting">
  <title>${safeHeading}</title>
</head>
<body style="margin:0;padding:0;background-color:#eef2f6;font-family:'Segoe UI',Inter,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;">
  <div style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:1px;line-height:1px;color:#eef2f6;">
    ${safePreheader}
  </div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#eef2f6" style="padding:28px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:620px;background-color:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #dbe4ee;">
          <!-- Header -->
          <tr>
            <td bgcolor="#090d16" style="padding:22px 28px;border-bottom:3px solid #38bdf8;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td align="left" style="vertical-align:middle;">
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td style="vertical-align:middle;padding-right:12px;">
                          <img src="${DEFAULT_PORTFOLIO_URL}apple-touch-icon.png" width="36" height="36" alt="GSP" style="display:block;border-radius:8px;background-color:#ffffff;padding:2px;border:1px solid #38bdf8;">
                        </td>
                        <td style="vertical-align:middle;">
                          <div style="font-size:16px;font-weight:800;letter-spacing:1.2px;color:#ffffff;text-transform:uppercase;">
                            GUNJAN SINGH PAWAR
                          </div>
                          <div style="font-size:12px;color:#94a3b8;margin-top:3px;">
                            Full-Stack Developer &bull; Cybersecurity &amp; SOC Analyst Track
                          </div>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td align="right" style="vertical-align:middle;">
                    <span style="display:inline-block;padding:4px 10px;border-radius:999px;background-color:#0f293a;border:1px solid #38bdf8;color:#7dd3fc;font-size:11px;font-weight:700;letter-spacing:0.6px;text-transform:uppercase;">
                      ${safeBadge}
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Main Content -->
          <tr>
            <td style="padding:28px 28px 12px 28px;">
              <h1 style="margin:0 0 18px 0;font-size:21px;line-height:1.35;color:#0f172a;font-weight:700;">
                ${safeHeading}
              </h1>
              ${metaHtml}
              <div style="margin:0 0 10px 0;">
                ${bodyHtml}
              </div>
              ${ctaHtml}
            </td>
          </tr>

          <!-- Signature Card -->
          <tr>
            <td style="padding:0 28px 24px 28px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f8fafc;border-top:2px solid #0f766e;border-radius:10px;">
                <tr>
                  <td style="padding:16px 18px;">
                    <p style="margin:0 0 4px 0;font-size:14px;font-weight:700;color:#0f172a;">Gunjan Singh Pawar</p>
                    <p style="margin:0 0 10px 0;font-size:12.5px;color:#475569;">Ahmedabad, Gujarat, India &bull; MCA (SSGIT / GTU) &bull; BCA (SVGU)</p>
                    <p style="margin:0;font-size:12.5px;line-height:1.6;">
                      <a href="${DEFAULT_PORTFOLIO_URL}" style="color:#0369a1;text-decoration:none;font-weight:600;">Portfolio</a>
                      &nbsp;&bull;&nbsp;
                      <a href="${DEFAULT_PORTFOLIO_URL}projects.html" style="color:#0369a1;text-decoration:none;font-weight:600;">Projects</a>
                      &nbsp;&bull;&nbsp;
                      <a href="${DEFAULT_GITHUB_URL}" style="color:#0369a1;text-decoration:none;font-weight:600;">GitHub</a>
                      &nbsp;&bull;&nbsp;
                      <a href="${DEFAULT_LINKEDIN_URL}" style="color:#0369a1;text-decoration:none;font-weight:600;">LinkedIn</a>
                      &nbsp;&bull;&nbsp;
                      <a href="mailto:${escapeHtml(safeReplyTo)}" style="color:#0369a1;text-decoration:none;font-weight:600;">${escapeHtml(safeReplyTo)}</a>
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td bgcolor="#f8fafc" style="padding:14px 28px;border-top:1px solid #e2e8f0;text-align:center;">
              <p style="margin:0;font-size:11.5px;color:#64748b;line-height:1.5;">
                ${safeFooter}
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

module.exports = {
  renderPortfolioEmail,
  formatBodyHtml
};
