import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { LOGO_CID, buildEnquiryConfirmationEmail } from "@/lib/email-template";
import type { EnquiryValues } from "@/lib/enquiry";

let cachedLogoBase64: string | null = null;

async function getInlineLogoBase64(): Promise<string | null> {
  if (cachedLogoBase64) return cachedLogoBase64;

  try {
    const logoPath = path.join(process.cwd(), "public/images/branding/happy-bachpan-logo.webp");
    if (!fs.existsSync(logoPath)) return null;

    const pngBuffer = await sharp(fs.readFileSync(logoPath))
      .resize(160, 160, { fit: "contain", background: { r: 255, g: 255, b: 255, alpha: 0 } })
      .png({ compressionLevel: 9 })
      .toBuffer();

    cachedLogoBase64 = pngBuffer.toString("base64");
    return cachedLogoBase64;
  } catch (error) {
    console.warn("Unable to prepare inline email logo:", error);
    return null;
  }
}

function parseEmailList(raw?: string): string[] {
  if (!raw) return [];
  return raw
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);
}

function deduplicateEmails(emails: string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const email of emails) {
    const normalized = email.toLowerCase();
    if (!seen.has(normalized)) {
      seen.add(normalized);
      result.push(email);
    }
  }
  return result;
}

interface ResendSendPayload {
  from: string;
  to: string[];
  bcc?: string[];
  reply_to?: string | string[];
  subject: string;
  html: string;
  text: string;
  attachments?: Array<{
    filename: string;
    content: string;
    content_id: string;
  }>;
}

async function sendViaResend(apiKey: string, payload: ResendSendPayload) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    const errorBody = await response.text().catch(() => "");
    throw new Error(`Resend API error (${response.status}): ${errorBody}`);
  }

  return (await response.json()) as { id: string };
}

export async function sendEnquiryEmails(data: EnquiryValues, options?: { requestOrigin?: string }) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const rawMailFrom = process.env.MAIL_FROM?.trim();
  const mailFrom = rawMailFrom?.replace(/([^<\s])</, "$1 <");
  const mailToList = parseEmailList(process.env.MAIL_TO);
  const mailBccList = parseEmailList(process.env.MAIL_BCC);
  const bccRecipients = deduplicateEmails([...mailBccList, ...mailToList]);
  const mailReplyTo = process.env.MAIL_REPLY_TO?.trim() || mailToList[0] || mailBccList[0];

  if (!apiKey || !mailFrom || bccRecipients.length === 0) {
    throw new Error("EMAIL_CONFIG_MISSING");
  }

  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");
  const isConfiguredLocalhost = !configuredUrl || configuredUrl.includes("localhost") || configuredUrl.includes("127.0.0.1");
  const requestOrigin = options?.requestOrigin?.replace(/\/$/, "");
  const isRequestLocalhost = !requestOrigin || requestOrigin.includes("localhost") || requestOrigin.includes("127.0.0.1");
  const websiteUrl = !isConfiguredLocalhost
    ? configuredUrl
    : !isRequestLocalhost
      ? requestOrigin
      : process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : configuredUrl;

  const now = new Date();
  const referenceId = `HB-${now.getFullYear().toString().slice(-2)}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
  const submittedAtIst =
    new Intl.DateTimeFormat("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Asia/Kolkata",
    }).format(now) + " IST";

  const meta = { referenceId, submittedAtIst, websiteUrl };
  const logoBase64 = await getInlineLogoBase64();
  const attachments = logoBase64
    ? [
        {
          filename: "happy-bachpan-logo.png",
          content: logoBase64,
          content_id: LOGO_CID,
        },
      ]
    : undefined;

  // Send the single confirmation email to the user with the school/owner email(s) in BCC
  const emailContent = buildEnquiryConfirmationEmail(data, meta);

  await sendViaResend(apiKey, {
    from: mailFrom,
    to: [data.email],
    bcc: bccRecipients,
    reply_to: mailReplyTo || undefined,
    subject: emailContent.subject,
    html: emailContent.html,
    text: emailContent.text,
    attachments,
  });

  return meta;
}
