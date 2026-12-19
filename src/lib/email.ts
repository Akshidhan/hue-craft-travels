import { siteConfig } from "@/i18n/en";

interface EnquiryNotificationParams {
  bookingRef: string;
  enquiryType: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  details: Record<string, unknown>;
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
    console.info(
      `[Email Dev Preview] Booking ${params.bookingRef} (${desk}) — Customer: ${params.customerName} <${params.customerEmail}>`
    );
    return;
  }

  const customerHtml = `
    <div style="font-family: sans-serif; color: #17211E; max-width: 600px; margin: 0 auto;">
      <div style="background: #0B3B2E; color: #FAF7F2; padding: 24px; border-radius: 12px 12px 0 0;">
        <h2 style="margin: 0; font-size: 22px;">Hue Craft Travels &amp; Tourism</h2>
        <p style="margin: 6px 0 0; color: #C6973F; font-size: 13px;">${siteConfig.tagline}</p>
      </div>
      <div style="border: 1px solid #E3D9C8; border-top: none; padding: 24px; border-radius: 0 0 12px 12px;">
        <p>Dear ${params.customerName},</p>
        <p>Thank you for contacting <strong>Hue Craft Travels &amp; Tourism</strong>. We have received your enquiry and routed it to our <strong>${desk}</strong>.</p>
        <p style="background: #FAF7F2; padding: 14px; border-left: 4px solid #C6973F; border-radius: 6px;">
          <strong>Your Booking Reference:</strong> ${params.bookingRef}
        </p>
        <p>One of our travel specialists will review your details and reply shortly with a personalised itinerary and quotation.</p>
        <p style="font-size: 12px; color: #4E5D57; margin-top: 24px;">Need urgent assistance? Message our 24/7 WhatsApp desk or reply directly to ${siteConfig.contact.email}.</p>
      </div>
    </div>
  `;

  const teamHtml = `
    <div style="font-family: sans-serif; color: #17211E;">
      <h3>New ${desk} Enquiry — ${params.bookingRef}</h3>
      <p><strong>Customer:</strong> ${params.customerName} (${params.customerEmail} | ${params.customerPhone})</p>
      <p><strong>Type:</strong> ${params.enquiryType}</p>
      <pre style="background: #f5f5f5; padding: 12px; border-radius: 6px;">${JSON.stringify(params.details, null, 2)}</pre>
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
          subject: `We received your travel enquiry (${params.bookingRef}) — Hue Craft Travels`,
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
          subject: `[${desk}] New Enquiry ${params.bookingRef} — ${params.customerName}`,
          html: teamHtml,
        }),
      }),
    ]);
  } catch (err) {
    console.error("[Email Notification Warning]", err);
  }
}
