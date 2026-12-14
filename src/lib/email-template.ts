import { school } from "@/data/school";
import { siteConfig } from "@/config/site";
import type { EnquiryValues } from "@/lib/enquiry";

export const LOGO_CID = "happy-bachpan-logo";

const THEME = {
  primary: "#159447",
  deep: "#104c32",
  sun: "#ffd52e",
  cream: "#fffdf5",
  navy: "#102d50",
  mint: "#e9f7ee",
  mintBorder: "#cbe7d4",
  butter: "#fff4d1",
  butterBorder: "#f2df9a",
  body: "#52635a",
  white: "#ffffff",
} as const;

export interface EnquiryEmailMeta {
  referenceId: string;
  submittedAtIst: string;
  websiteUrl?: string;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function formatMessageHtml(message?: string): string {
  const trimmed = message?.trim();
  if (!trimmed) return '<span style="color:#6c7d74;font-style:italic;">No additional message shared</span>';
  return escapeHtml(trimmed).replace(/\r?\n/g, "<br />");
}

function getWebsiteUrl(overrideUrl?: string): string {
  return overrideUrl?.replace(/\/$/, "") || siteConfig.url?.replace(/\/$/, "") || "https://happybachpan.com";
}

function getWhatsappUrl(parentName: string, program: string): string {
  const digits = school.phoneTel.replace(/\D/g, "");
  const text = encodeURIComponent(
    `Hello ${school.name}, I just submitted an admission enquiry (${parentName}) for ${program}.`,
  );
  return `https://wa.me/${digits}?text=${text}`;
}

function renderSummaryRows(data: EnquiryValues, meta: EnquiryEmailMeta): string {
  const rows: Array<{ label: string; valueHtml: string }> = [
    { label: "Reference ID", valueHtml: `<strong>${escapeHtml(meta.referenceId)}</strong>` },
    { label: "Parent / Guardian", valueHtml: escapeHtml(data.parentName) },
    {
      label: "Email Address",
      valueHtml: `<a href="mailto:${escapeHtml(data.email)}" style="color:${THEME.primary};text-decoration:none;font-weight:600;">${escapeHtml(data.email)}</a>`,
    },
    {
      label: "Mobile Number",
      valueHtml: `<a href="tel:+91${escapeHtml(data.phone)}" style="color:${THEME.navy};text-decoration:none;font-weight:600;">+91 ${escapeHtml(data.phone)}</a>`,
    },
    { label: "Child's Age", valueHtml: escapeHtml(data.childAge) },
    {
      label: "Program Interested In",
      valueHtml: `<span style="display:inline-block;background-color:${THEME.sun};color:${THEME.navy};padding:3px 10px;border-radius:999px;font-weight:700;font-size:13px;">${escapeHtml(data.program)}</span>`,
    },
    { label: "Message", valueHtml: formatMessageHtml(data.message) },
    { label: "Submitted On", valueHtml: escapeHtml(meta.submittedAtIst) },
  ];

  if (data.source?.trim()) {
    rows.push({ label: "Submitted From", valueHtml: escapeHtml(data.source.trim()) });
  }

  return rows
    .map(
      (row, index) => `
      <tr>
        <td style="padding:11px 14px;border-bottom:${index === rows.length - 1 ? "none" : `1px solid ${THEME.mintBorder}`};width:38%;vertical-align:top;font-size:13px;font-weight:700;color:${THEME.deep};">
          ${row.label}
        </td>
        <td style="padding:11px 14px;border-bottom:${index === rows.length - 1 ? "none" : `1px solid ${THEME.mintBorder}`};vertical-align:top;font-size:14px;line-height:1.5;color:${THEME.navy};">
          ${row.valueHtml}
        </td>
      </tr>`,
    )
    .join("");
}

function wrapEmailLayout({
  preheader,
  badgeText,
  headingText,
  introHtml,
  bodyHtml,
  websiteUrl,
}: {
  preheader: string;
  badgeText: string;
  headingText: string;
  introHtml: string;
  bodyHtml: string;
  websiteUrl: string;
}): string {
  const formattedPhone = `+91 ${school.phoneDisplay.slice(0, 5)} ${school.phoneDisplay.slice(5)}`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(headingText)}</title>
</head>
<body style="margin:0;padding:0;background-color:${THEME.cream};font-family:'Nunito Sans','Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:${THEME.body};-webkit-font-smoothing:antialiased;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">
    ${escapeHtml(preheader)}
  </div>
  <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color:${THEME.cream};padding:24px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" cellpadding="0" cellspacing="0" width="600" style="max-width:600px;width:100%;background-color:${THEME.white};border-radius:24px;overflow:hidden;border:1px solid ${THEME.mintBorder};box-shadow:0 10px 30px rgba(16,45,80,0.07);">
          <!-- Top Sun Accent -->
          <tr>
            <td style="height:6px;background:linear-gradient(90deg,${THEME.primary} 0%,${THEME.sun} 100%);background-color:${THEME.sun};font-size:0;line-height:0;">&nbsp;</td>
          </tr>
          <!-- Header with Logo -->
          <tr>
            <td style="background-color:${THEME.deep};padding:26px 28px;">
              <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td style="width:68px;vertical-align:middle;">
                    <div style="width:60px;height:60px;border-radius:16px;background-color:${THEME.white};padding:4px;text-align:center;">
                      <img src="cid:${LOGO_CID}" alt="${escapeHtml(school.name)} Logo" width="52" height="52" style="display:block;width:52px;height:52px;border:0;outline:none;margin:0 auto;object-fit:contain;" />
                    </div>
                  </td>
                  <td style="padding-left:14px;vertical-align:middle;">
                    <p style="margin:0;font-size:21px;line-height:1.2;font-weight:800;color:${THEME.white};letter-spacing:-0.01em;">
                      ${escapeHtml(school.name)}
                    </p>
                    <p style="margin:4px 0 0;font-size:13px;font-weight:700;color:${THEME.sun};letter-spacing:0.04em;">
                      ${escapeHtml(school.tagline)} &bull; Palam, New Delhi
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <!-- Hero Intro -->
          <tr>
            <td style="padding:28px 28px 18px;">
              <span style="display:inline-block;background-color:${THEME.mint};color:${THEME.primary};border:1px solid ${THEME.mintBorder};border-radius:999px;padding:5px 14px;font-size:11px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;">
                ${escapeHtml(badgeText)}
              </span>
              <h1 style="margin:14px 0 10px;font-size:24px;line-height:1.25;font-weight:800;color:${THEME.navy};">
                ${escapeHtml(headingText)}
              </h1>
              <div style="font-size:15px;line-height:1.65;color:${THEME.body};">
                ${introHtml}
              </div>
            </td>
          </tr>
          <!-- Main Body -->
          <tr>
            <td style="padding:0 28px 28px;">
              ${bodyHtml}
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="background-color:${THEME.deep};padding:22px 28px;color:#d9ebe0;">
              <p style="margin:0;font-size:14px;font-weight:700;color:${THEME.white};">
                ${escapeHtml(school.name)}
              </p>
              <p style="margin:6px 0 0;font-size:12px;line-height:1.6;color:#d9ebe0;">
                ${escapeHtml(school.address.line)}
              </p>
              <p style="margin:8px 0 0;font-size:12px;line-height:1.6;color:#d9ebe0;">
                Phone: <a href="tel:${escapeHtml(school.phoneTel)}" style="color:${THEME.sun};text-decoration:none;font-weight:700;">${escapeHtml(formattedPhone)}</a>
                &nbsp;|&nbsp;
                Email: <a href="mailto:${escapeHtml(school.email)}" style="color:${THEME.sun};text-decoration:none;font-weight:700;">${escapeHtml(school.email)}</a>
              </p>
              <p style="margin:12px 0 0;padding-top:12px;border-top:1px solid rgba(255,255,255,0.14);font-size:11px;color:#b8d7c5;">
                <a href="${escapeHtml(websiteUrl)}" style="color:#d9ebe0;text-decoration:underline;">Visit Website</a>
                &nbsp;&bull;&nbsp;
                <a href="${escapeHtml(school.mapsUrl)}" style="color:#d9ebe0;text-decoration:underline;">Google Maps Directions</a>
                &nbsp;&bull;&nbsp;
                &copy; ${new Date().getFullYear()} ${escapeHtml(school.name)} by Books &amp; Blocks. All Rights Reserved.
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

export function buildEnquiryConfirmationEmail(data: EnquiryValues, meta: EnquiryEmailMeta) {
  const formattedPhone = `+91 ${school.phoneDisplay.slice(0, 5)} ${school.phoneDisplay.slice(5)}`;
  const whatsappUrl = getWhatsappUrl(data.parentName, data.program);
  const websiteUrl = getWebsiteUrl(meta.websiteUrl);

  const html = wrapEmailLayout({
    websiteUrl,
    preheader: `Thank you ${data.parentName}! We received your enquiry for ${data.program} at ${school.name}.`,
    badgeText: "Admission Enquiry Confirmation",
    headingText: `Thank you for reaching out, ${data.parentName}!`,
    introHtml: `
      <p style="margin:0 0 10px;">
        We have received your enquiry for our <strong style="color:${THEME.navy};">${escapeHtml(data.program)}</strong> program at <strong style="color:${THEME.deep};">${escapeHtml(school.name)}</strong>.
      </p>
      <p style="margin:0;">
        Our admissions team will review your details and contact you shortly to answer your questions and help schedule a warm campus visit.
      </p>
    `,
    bodyHtml: `
      <!-- Summary Table -->
      <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color:${THEME.mint};border:1px solid ${THEME.mintBorder};border-radius:18px;overflow:hidden;">
        <tr>
          <td colspan="2" style="background-color:${THEME.primary};padding:11px 14px;font-size:13px;font-weight:800;color:${THEME.white};letter-spacing:0.04em;text-transform:uppercase;">
            Submitted Enquiry Details
          </td>
        </tr>
        ${renderSummaryRows(data, meta)}
      </table>

      <!-- What Happens Next -->
      <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="margin-top:18px;background-color:${THEME.butter};border:1px solid ${THEME.butterBorder};border-radius:18px;">
        <tr>
          <td style="padding:16px 18px;">
            <p style="margin:0 0 8px;font-size:15px;font-weight:800;color:${THEME.navy};">
              What Happens Next
            </p>
            <ol style="margin:0;padding-left:18px;font-size:13px;line-height:1.65;color:${THEME.body};">
              <li style="margin-bottom:4px;"><strong style="color:${THEME.navy};">Enquiry Review:</strong> Our team reviews your child&apos;s age and preferred program.</li>
              <li style="margin-bottom:4px;"><strong style="color:${THEME.navy};">Personal Call &amp; School Visit:</strong> We connect with you to confirm timings and invite your family to visit our Raj Nagar, Palam campus.</li>
              <li><strong style="color:${THEME.navy};">Admission Guidance:</strong> Meet our teachers and complete enrollment comfortably.</li>
            </ol>
          </td>
        </tr>
      </table>

      <!-- Action Buttons -->
      <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="margin-top:20px;">
        <tr>
          <td align="center" style="padding:4px 0;">
            <a href="tel:${escapeHtml(school.phoneTel)}" style="display:inline-block;background-color:${THEME.sun};color:${THEME.navy};font-size:14px;font-weight:800;text-decoration:none;padding:12px 22px;border-radius:999px;margin:4px;">
              Call ${escapeHtml(formattedPhone)}
            </a>
            <a href="${escapeHtml(whatsappUrl)}" style="display:inline-block;background-color:${THEME.primary};color:${THEME.white};font-size:14px;font-weight:800;text-decoration:none;padding:12px 22px;border-radius:999px;margin:4px;">
              Chat on WhatsApp
            </a>
            <a href="${escapeHtml(`${websiteUrl}/programs`)}" style="display:inline-block;background-color:${THEME.mint};color:${THEME.deep};border:1px solid ${THEME.mintBorder};font-size:14px;font-weight:800;text-decoration:none;padding:11px 20px;border-radius:999px;margin:4px;">
              Explore Programs
            </a>
          </td>
        </tr>
      </table>
    `,
  });

  const text = [
    `${school.name} (${school.tagline})`,
    `Admission Enquiry Confirmation`,
    ``,
    `Namaste ${data.parentName},`,
    `Thank you for contacting ${school.name}. We have received your enquiry for ${data.program} and our team will reach out shortly.`,
    ``,
    `--- Submitted Details ---`,
    `Reference ID: ${meta.referenceId}`,
    `Parent Name: ${data.parentName}`,
    `Email: ${data.email}`,
    `Mobile: +91 ${data.phone}`,
    `Child's Age: ${data.childAge}`,
    `Program: ${data.program}`,
    `Message: ${data.message?.trim() || "N/A"}`,
    `Submitted On: ${meta.submittedAtIst}`,
    ``,
    `Need immediate help? Call ${formattedPhone} or visit ${school.address.line}.`,
  ].join("\n");

  return {
    subject: `Admission Enquiry (${data.program}) — ${school.name}`,
    html,
    text,
  };
}
