import { IMAGES, Q_MASCOT_IMAGE } from '../data/bookmyqData';
import { getBrochureImageDataUrls, type BrochureImageSet } from './imageDataUrl';

export const EMAIL_SUBJECT =
  'Turn every booking into smarter growth — Meet BookmyQ by IntellQ';
export const EMAIL_PREHEADER =
  'Customer app, 24/7 WhatsApp AI, live FIFO queues & multi-branch control. 38% fewer no-shows, plans from ₹1,599/mo.';

export type EmailImageMap = BrochureImageSet;

export function getDefaultEmailImages(origin?: string): EmailImageMap {
  const base = (origin ?? (typeof window !== 'undefined' ? window.location.origin : '')).replace(
    /\/$/,
    ''
  );
  return {
    calmReception: `${base}${IMAGES.calmReception}`,
    storefrontWebMobile: `${base}${IMAGES.storefrontWebMobile}`,
    multibranchOps: `${base}${IMAGES.multibranchOps}`,
    whatsappGuest: `${base}${IMAGES.whatsappGuest}`,
    qMascot: `${base}${Q_MASCOT_IMAGE}`,
  };
}

export async function getEmbeddedEmailImages(): Promise<EmailImageMap> {
  return getBrochureImageDataUrls();
}

/**
 * Generates a bulletproof, table-based HTML email brochure (600px max-width)
 * with inline styles compatible with Gmail, Outlook, Apple Mail & mobile clients.
 */
export function buildEmailBrochureHtml(images: EmailImageMap = getDefaultEmailImages()): string {
  const ctaUrl = 'https://bookmyq.intellq.com';
  const mailtoUrl = 'mailto:connect@intellq.com?subject=BookmyQ%20Demo%20%26%2014-Day%20Free%20Trial';

  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <title>${EMAIL_SUBJECT}</title>
  <style>
    body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
    table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
    img { -ms-interpolation-mode: bicubic; border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; display: block; }
    body { margin: 0; padding: 0; width: 100% !important; background-color: #F2EEE7; font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; color: #404040; }
    @media only screen and (max-width: 620px) {
      .email-container { width: 100% !important; border-radius: 0 !important; }
      .px-mobile { padding-left: 20px !important; padding-right: 20px !important; }
      .stack-col { display: block !important; width: 100% !important; max-width: 100% !important; box-sizing: border-box !important; }
      .stack-gap { padding-right: 0 !important; padding-left: 0 !important; padding-bottom: 12px !important; }
      .hero-title { font-size: 28px !important; line-height: 1.15 !important; }
      .stat-cell { display: inline-block !important; width: 48% !important; padding-bottom: 14px !important; text-align: center !important; }
    }
  </style>
</head>
<body style="margin:0; padding:0; background-color:#F2EEE7;">
  <!-- Hidden Preheader -->
  <div style="display:none; font-size:1px; color:#F2EEE7; line-height:1px; max-height:0px; max-width:0px; opacity:0; overflow:hidden;">
    ${EMAIL_PREHEADER}
  </div>

  <!-- Outer Canvas -->
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#F2EEE7; width:100%;">
    <tr>
      <td align="center" style="padding:24px 12px;">

        <!-- Main 600px Email Card -->
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" class="email-container" style="width:600px; max-width:600px; background-color:#FFFFFF; border:1px solid #CAC0B0; border-radius:14px; overflow:hidden;">

          <!-- Top Marigold Accent Bar -->
          <tr>
            <td style="height:6px; background-color:#FFCC3F; font-size:0; line-height:0;">&nbsp;</td>
          </tr>

          <!-- Brand Header -->
          <tr>
            <td class="px-mobile" style="padding:22px 32px 18px 32px; border-bottom:1px solid #E2DAD0;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td align="left" valign="middle">
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td style="width:36px; height:36px; background-color:#385197; border-radius:8px; text-align:center; vertical-align:middle; font-size:20px; font-weight:800; color:#FFCC3F;">
                          Q
                        </td>
                        <td style="padding-left:10px; vertical-align:middle;">
                          <div style="font-size:20px; font-weight:800; color:#404040; letter-spacing:-0.3px; line-height:1.1;">
                            Bookmy<span style="color:#385197;">Q</span>
                          </div>
                          <div style="font-size:11px; font-weight:600; color:#385197; margin-top:2px;">
                            Connected Service Operations &amp; Growth
                          </div>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td align="right" valign="middle" style="font-size:10px; font-weight:700; letter-spacing:1px; color:#777068; text-transform:uppercase;">
                    AI SERVICE<br />OPERATIONS
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Hero Copy -->
          <tr>
            <td class="px-mobile" style="padding:28px 32px 20px 32px;">
              <div style="font-size:11px; font-weight:800; letter-spacing:1.5px; color:#385197; text-transform:uppercase; margin-bottom:10px;">
                One Platform &middot; Every Touchpoint
              </div>
              <h1 class="hero-title" style="margin:0; font-size:34px; font-weight:800; line-height:1.1; letter-spacing:-0.6px; color:#404040;">
                Turn every booking into <span style="color:#385197;">smarter growth.</span>
              </h1>
              <p style="margin:14px 0 0 0; font-size:14px; line-height:1.6; color:#55504B;">
                Great service deserves better than chaos. Unify your customer app, live walk-in queues, 24/7 WhatsApp AI concierge, branded storefronts, and multi-branch invoicing inside one calm platform.
              </p>
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:20px;">
                <tr>
                  <td style="background-color:#385197; border-radius:999px;">
                    <a href="${ctaUrl}" target="_blank" style="display:inline-block; padding:12px 24px; font-size:13px; font-weight:700; color:#FFFFFF; text-decoration:none;">
                      Start 14-Day Free Trial &rarr;
                    </a>
                  </td>
                  <td style="padding-left:12px;">
                    <a href="${mailtoUrl}" style="display:inline-block; padding:11px 18px; font-size:13px; font-weight:700; color:#385197; border:1px solid #CAC0B0; border-radius:999px; text-decoration:none;">
                      Book a Demo
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Hero Reception Image -->
          <tr>
            <td class="px-mobile" style="padding:0 32px 22px 32px;">
              <img src="${images.calmReception}" alt="BookmyQ sunlit wellness reception desk with effortless mobile check-in" width="536" style="width:100%; max-width:536px; height:auto; border-radius:12px; border:1px solid #CAC0B0;" />
            </td>
          </tr>

          <!-- Proof Stats Band -->
          <tr>
            <td style="background-color:#385197; padding:22px 24px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td class="stat-cell" width="25%" align="center" valign="top">
                    <div style="font-size:24px; font-weight:800; color:#FFCC3F; line-height:1;">-38%</div>
                    <div style="font-size:11px; color:#F2EEE7; margin-top:6px;">Fewer No-Shows</div>
                  </td>
                  <td class="stat-cell" width="25%" align="center" valign="top">
                    <div style="font-size:24px; font-weight:800; color:#FFCC3F; line-height:1;">+34%</div>
                    <div style="font-size:11px; color:#F2EEE7; margin-top:6px;">Off-Peak Fill</div>
                  </td>
                  <td class="stat-cell" width="25%" align="center" valign="top">
                    <div style="font-size:24px; font-weight:800; color:#FFCC3F; line-height:1;">&lt;15m</div>
                    <div style="font-size:11px; color:#F2EEE7; margin-top:6px;">Lobby Wait SLA</div>
                  </td>
                  <td class="stat-cell" width="25%" align="center" valign="top">
                    <div style="font-size:24px; font-weight:800; color:#FFCC3F; line-height:1;">2.4&times;</div>
                    <div style="font-size:11px; color:#F2EEE7; margin-top:6px;">Faster Launch</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- 3 Core Pillars -->
          <tr>
            <td class="px-mobile" style="padding:26px 32px 10px 32px;">
              <div style="font-size:11px; font-weight:800; letter-spacing:1.2px; color:#385197; text-transform:uppercase; margin-bottom:14px;">
                Core Platform Pillars
              </div>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td class="stack-col stack-gap" width="33.33%" valign="top" style="padding-right:8px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#F2EEE7; border:1px solid #D8D0C4; border-radius:10px;">
                      <tr>
                        <td style="padding:14px;">
                          <div style="font-size:11px; font-weight:800; color:#385197;">01</div>
                          <div style="font-size:13px; font-weight:700; color:#404040; margin-top:6px;">Customer App</div>
                          <div style="font-size:11.5px; line-height:1.45; color:#55504B; margin-top:4px;">Search nearby, save favourites, track visits &amp; get live alerts.</div>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td class="stack-col stack-gap" width="33.33%" valign="top" style="padding-left:4px; padding-right:4px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#F2EEE7; border:1px solid #D8D0C4; border-radius:10px;">
                      <tr>
                        <td style="padding:14px;">
                          <div style="font-size:11px; font-weight:800; color:#385197;">02</div>
                          <div style="font-size:13px; font-weight:700; color:#404040; margin-top:6px;">24/7 WhatsApp AI</div>
                          <div style="font-size:11.5px; line-height:1.45; color:#55504B; margin-top:4px;">Confirms slots in 1.2s, collects UPI deposits &amp; fills gaps.</div>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td class="stack-col" width="33.33%" valign="top" style="padding-left:8px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#F2EEE7; border:1px solid #D8D0C4; border-radius:10px;">
                      <tr>
                        <td style="padding:14px;">
                          <div style="font-size:11px; font-weight:800; color:#385197;">03</div>
                          <div style="font-size:13px; font-weight:700; color:#404040; margin-top:6px;">Web &amp; Invoicing</div>
                          <div style="font-size:11.5px; line-height:1.45; color:#55504B; margin-top:4px;">Branded storefronts, QR queues &amp; GST/VAT tax invoicing.</div>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Q-Assistant Spotlight -->
          <tr>
            <td class="px-mobile" style="padding:18px 32px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#F2EEE7; border:1px solid #CAC0B0; border-radius:12px;">
                <tr>
                  <td class="stack-col stack-gap" width="52%" valign="middle" style="padding:18px;">
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td valign="middle">
                          <img src="${images.qMascot}" alt="Q-Assistant AI" width="44" height="44" style="width:44px; height:44px; border-radius:22px; border:2px solid #385197; background-color:#FFFFFF;" />
                        </td>
                        <td valign="middle" style="padding-left:10px;">
                          <div style="font-size:10px; font-weight:800; letter-spacing:1px; color:#385197; text-transform:uppercase;">Meet Q-Assistant AI</div>
                          <div style="font-size:15px; font-weight:800; color:#404040;">24/7 WhatsApp Concierge</div>
                        </td>
                      </tr>
                    </table>
                    <p style="margin:10px 0 0 0; font-size:12px; line-height:1.55; color:#55504B;">
                      Answers on your verified WhatsApp number, confirms slots in <strong>1.2s</strong>, collects UPI advances, and refills cancelled slots in <strong>48s</strong>.
                    </p>
                  </td>
                  <td class="stack-col" width="48%" valign="middle" style="padding:12px 12px 12px 0;">
                    <img src="${images.whatsappGuest}" alt="Guest confirming booking on WhatsApp" width="240" style="width:100%; max-width:240px; height:auto; border-radius:8px; border:1px solid #CAC0B0;" />
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Visual Feature Duo -->
          <tr>
            <td class="px-mobile" style="padding:4px 32px 22px 32px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td class="stack-col stack-gap" width="50%" valign="top" style="padding-right:8px;">
                    <img src="${images.storefrontWebMobile}" alt="Web and Mobile Storefront" width="260" style="width:100%; max-width:260px; height:auto; border-radius:10px; border:1px solid #CAC0B0;" />
                    <div style="font-size:10px; font-weight:800; letter-spacing:1px; color:#385197; text-transform:uppercase; margin-top:8px;">Web &amp; Mobile Storefront</div>
                    <div style="font-size:13px; font-weight:700; color:#404040; margin-top:2px;">Branded portals live in 5 min</div>
                    <div style="font-size:11.5px; color:#55504B; margin-top:2px;">Live wait badges, add-ons &amp; QR stands.</div>
                  </td>
                  <td class="stack-col" width="50%" valign="top" style="padding-left:8px;">
                    <img src="${images.multibranchOps}" alt="Multi-Branch Command" width="260" style="width:100%; max-width:260px; height:auto; border-radius:10px; border:1px solid #CAC0B0;" />
                    <div style="font-size:10px; font-weight:800; letter-spacing:1px; color:#385197; text-transform:uppercase; margin-top:8px;">Multi-Branch Scale</div>
                    <div style="font-size:13px; font-weight:700; color:#404040; margin-top:2px;">Launch outlets 2.4&times; faster</div>
                    <div style="font-size:11.5px; color:#55504B; margin-top:2px;">Central catalogs, RBAC &amp; overflow routing.</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Tailored Industry Solutions -->
          <tr>
            <td class="px-mobile" style="padding:0 32px 26px 32px;">
              <div style="font-size:11px; font-weight:800; letter-spacing:1.2px; color:#385197; text-transform:uppercase; margin-bottom:12px;">
                Tailored for High-Touch Service Industries
              </div>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td class="stack-col stack-gap" width="33.33%" valign="top" style="padding-right:6px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #CAC0B0; border-radius:10px; overflow:hidden;">
                      <tr><td style="background-color:#F2EEE7; padding:10px 12px; border-bottom:1px solid #D8D0C4;">
                        <div style="font-size:12px; font-weight:700; color:#404040;">Healthcare &amp; Clinics</div>
                        <div style="font-size:13px; font-weight:800; color:#385197; margin-top:2px;">Zero Clashes</div>
                      </td></tr>
                      <tr><td style="padding:10px 12px; font-size:11px; line-height:1.55; color:#55504B;">
                        &bull; Doctor &amp; room lock<br />&bull; Digital intake &amp; triage
                      </td></tr>
                    </table>
                  </td>
                  <td class="stack-col stack-gap" width="33.33%" valign="top" style="padding-left:3px; padding-right:3px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #CAC0B0; border-radius:10px; overflow:hidden;">
                      <tr><td style="background-color:#F2EEE7; padding:10px 12px; border-bottom:1px solid #D8D0C4;">
                        <div style="font-size:12px; font-weight:700; color:#404040;">Beauty &amp; Salons</div>
                        <div style="font-size:13px; font-weight:800; color:#385197; margin-top:2px;">+28% Ticket Yield</div>
                      </td></tr>
                      <tr><td style="padding:10px 12px; font-size:11px; line-height:1.55; color:#55504B;">
                        &bull; Signature tiers &amp; UPI<br />&bull; 45-day WA win-backs
                      </td></tr>
                    </table>
                  </td>
                  <td class="stack-col" width="33.33%" valign="top" style="padding-left:6px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #CAC0B0; border-radius:10px; overflow:hidden;">
                      <tr><td style="background-color:#F2EEE7; padding:10px 12px; border-bottom:1px solid #D8D0C4;">
                        <div style="font-size:12px; font-weight:700; color:#404040;">Sports &amp; Recreation</div>
                        <div style="font-size:13px; font-weight:800; color:#385197; margin-top:2px;">+22% Off-Peak Fill</div>
                      </td></tr>
                      <tr><td style="padding:10px 12px; font-size:11px; line-height:1.55; color:#55504B;">
                        &bull; Peak &amp; daytime rates<br />&bull; Waitlist &amp; QR entry
                      </td></tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer CTA Band -->
          <tr>
            <td style="background-color:#404040; padding:26px 32px; color:#FFFFFF;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td class="stack-col stack-gap" valign="middle">
                    <div style="font-size:10px; font-weight:800; letter-spacing:1.2px; color:#FFCC3F; text-transform:uppercase;">
                      Plans from &#8377;1,599/mo &middot; 14-Day Free Trial
                    </div>
                    <div style="font-size:18px; font-weight:800; color:#FFFFFF; margin-top:4px;">
                      bookmyq.intellq.com
                    </div>
                    <div style="font-size:12px; color:#F2EEE7; margin-top:4px;">
                      <a href="${mailtoUrl}" style="color:#F2EEE7; text-decoration:underline;">connect@intellq.com</a> &middot; Multi-Country Tax Invoicing (GST/VAT)
                    </div>
                  </td>
                  <td class="stack-col" align="right" valign="middle">
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td style="background-color:#FFCC3F; border-radius:999px;">
                          <a href="${ctaUrl}" target="_blank" style="display:inline-block; padding:11px 22px; font-size:12px; font-weight:800; color:#404040; text-decoration:none; letter-spacing:0.4px; white-space:nowrap;">
                            LAUNCH FREE TRIAL
                          </a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

        </table>
        <!-- /Main Email Card -->

        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" class="email-container" style="width:600px; max-width:600px;">
          <tr>
            <td align="center" style="padding:14px 16px 6px 16px; font-size:11px; color:#777068;">
              &copy; ${new Date().getFullYear()} IntellQ &middot; BookmyQ Connected Service Operations &amp; Growth
            </td>
          </tr>
        </table>

      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function buildEmailBrochureText(): string {
  return [
    'BOOKMYQ BY INTELLQ — Connected Service Operations & Growth',
    '============================================================',
    '',
    'Turn every booking into smarter growth.',
    'Unify your customer app, live walk-in queues, 24/7 WhatsApp AI concierge, branded storefronts, and multi-branch invoicing inside one calm platform.',
    '',
    'KEY RESULTS',
    '- 38% fewer no-shows (automated confirmations & waitlist fills)',
    '- +34% off-peak slot fill lift',
    '- <15 min walk-in lobby SLA',
    '- 2.4× faster branch rollout',
    '',
    'CORE PLATFORM PILLARS',
    '01. BookmyQ Customer App (iOS & Android): Search nearby brands, save favourites, track past & upcoming bookings, and get live alerts.',
    '02. 24/7 WhatsApp AI (Q-Assistant): Confirms slots in 1.2s, collects UPI deposits & refills cancellations in 48s.',
    '03. Web, Mobile & Invoicing: Branded storefronts live in 5 min, QR check-in queues, multi-country tax invoicing (GST/VAT) & feedback alerts.',
    '',
    'TAILORED FOR HIGH-TOUCH SERVICE INDUSTRIES',
    '- Healthcare & Clinics (Zero Clashes): Doctor & room lock, digital intake & FIFO triage.',
    '- Beauty, Wellness & Salon (+28% Ticket Yield): Signature tiers, UPI lock & 45-day WA win-backs.',
    '- Sports & Recreation (+22% Off-Peak Fill): Peak & daytime rates, waitlists & QR door entry.',
    '',
    'GET STARTED',
    'Plans from ₹1,599/mo · 14-Day Free Trial (No credit card required)',
    'Website: https://bookmyq.intellq.com',
    'Contact: connect@intellq.com',
  ].join('\n');
}
