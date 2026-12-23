import { siteConfig } from "@/i18n/en";

interface EnquiryNotificationParams {
  bookingRef: string;
  enquiryType: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  details: Record<string, unknown>;
}

/**
 * Escapes HTML special characters to neutralize HTML injection / XSS in email bodies.
 */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Strips CR/LF and control characters from email subject headers.
 */
export function sanitizeEmailHeader(value: string, maxLength = 120): string {
  return value
    .replace(/[\r\n\u0000-\u001F\u007F]+/g, " ")
    .trim()
    .slice(0, maxLength);
}

function getTeamRoutingDesk(enquiryType: string): string {
  switch (enquiryType) {
    case "flight":
      return "Ticketing Desk";
    case "visa":
      return "Visa Assistance Desk";
    case "vehicle":
      return "Fleet & Transport Desk";
    case "hotel":
      return "Hotels & Villas Desk";
    case "tour_inbound":
    case "experience":
      return "Sri Lanka Inbound Desk";
    case "tour_domestic":
      return "Domestic Tourism Desk";
    default:
      return "Bespoke Travel Desk";
  }
}

export async function sendEnquiryNotifications(
  params: EnquiryNotificationParams
): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const from =
    process.env.NOTIFICATION_FROM_EMAIL ||
    `${siteConfig.brandName} <no-reply@huecrafttravels.com>`;
  const teamEmail =
    process.env.NOTIFICATION_TEAM_EMAIL || siteConfig.contact.email;
  const desk = getTeamRoutingDesk(params.enquiryType);

  if (!apiKey) {
    // Log operational metadata only — never log customer PII (name/email/phone)
    console.info(
      `[Email Dev Preview] Booking ${sanitizeEmailHeader(params.bookingRef, 32)} routed to ${desk} (RESEND_API_KEY not configured)`
    );
    return;
  }

  const safeName = escapeHtml(params.customerName);
  const safeEmail = escapeHtml(params.customerEmail);
  const safePhone = escapeHtml(params.customerPhone);
  const safeRef = escapeHtml(params.bookingRef);
  const safeDesk = escapeHtml(desk);
  const safeType = escapeHtml(params.enquiryType);
  const safeBrand = escapeHtml(siteConfig.brandName);
  const safeTagline = escapeHtml(siteConfig.tagline);
  const safeSupportEmail = escapeHtml(siteConfig.contact.email);
  const serializedDetails = JSON.stringify(params.details, null, 2).slice(
    0,
    4000
  );
  const safeDetails = escapeHtml(serializedDetails);

  const safeSubjectRef = sanitizeEmailHeader(params.bookingRef, 32);
  const safeSubjectName = sanitizeEmailHeader(params.customerName, 80);

  const customerHtml = `
    <div style="font-family: 'Figtree', system-ui, -apple-system, sans-serif; color: #14231C; max-width: 600px; margin: 0 auto;">
      <div style="background: #0B3B2E; color: #F7F5E9; padding: 24px; border-radius: 12px 12px 0 0;">
        <h2 style="margin: 0; font-size: 22px; font-weight: 600;">${safeBrand}</h2>
        <p style="margin: 6px 0 0; color: #E3B85C; font-size: 14px; font-style: italic;">${safeTagline}</p>
      </div>
      <div style="background: #FFFFFF; border: 1px solid #C9D6CE; border-top: none; padding: 24px; border-radius: 0 0 12px 12px;">
        <p>Dear ${safeName},</p>
        <p>Thank you for contacting <strong>${safeBrand}</strong>. We have received your enquiry and routed it to our <strong>${safeDesk}</strong>.</p>
        <p style="background: #DCE6DF; padding: 14px; border-left: 4px solid #0B3B2E; border-radius: 8px; color: #14231C;">
          <strong>Your Booking Reference:</strong> ${safeRef}
        </p>
        <p>One of our travel specialists will review your details and reply shortly with a personalised day-by-day route and clear quotation.</p>
        <p style="font-size: 13px; color: #14231C; opacity: 0.75; margin-top: 24px;">Need urgent assistance? Message our 24/7 WhatsApp desk or reply directly to ${safeSupportEmail}.</p>
      </div>
    </div>
  `;

  const teamHtml = `
    <div style="font-family: system-ui, sans-serif; color: #14231C;">
      <h3>New ${safeDesk} Enquiry — ${safeRef}</h3>
      <p><strong>Customer:</strong> ${safeName} (${safeEmail} | ${safePhone})</p>
      <p><strong>Type:</strong> ${safeType}</p>
      <pre style="background: #F7F5E9; border: 1px solid #C9D6CE; padding: 12px; border-radius: 6px; white-space: pre-wrap;">${safeDetails}</pre>
    </div>
  `;

  try {
    await Promise.all([
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [params.customerEmail],
          subject: `We received your travel enquiry (${safeSubjectRef}) — elsewhere Travels & Tours`,
          html: customerHtml,
        }),
      }),
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [teamEmail],
          subject: `[${desk}] New Enquiry ${safeSubjectRef} — ${safeSubjectName}`,
          html: teamHtml,
        }),
      }),
    ]);
  } catch {
    console.error(
      `[Email Notification Warning] Failed to dispatch notifications for ${safeSubjectRef}`
    );
  }
}
