import { NextResponse } from "next/server";
import { enquirySchema } from "@/lib/enquiry";
import { sendEnquiryEmails } from "@/lib/mail";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 6;
const MAX_TRACKED_IPS = 1000;

const ipSubmissions = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipSubmissions.get(ip) ?? []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipSubmissions.set(ip, recent);
    return true;
  }

  if (!ipSubmissions.has(ip) && ipSubmissions.size >= MAX_TRACKED_IPS) {
    const oldestKey = ipSubmissions.keys().next().value;
    if (oldestKey) ipSubmissions.delete(oldestKey);
  }

  recent.push(now);
  ipSubmissions.set(ip, recent);
  return false;
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function getRequestOrigin(request: Request): string | undefined {
  const originHeader = request.headers.get("origin")?.trim();
  if (originHeader) return originHeader;

  const forwardedHost = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
  const host = forwardedHost || request.headers.get("host")?.trim();
  if (!host) return undefined;

  const proto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim() || "https";
  return `${proto}://${host}`;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      { error: firstIssue?.message ?? "Please check the form fields and try again." },
      { status: 400 },
    );
  }

  // Silently accept honeypot submissions without sending email
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return NextResponse.json({ ok: true, referenceId: "HB-OK" });
  }

  if (isRateLimited(getClientIp(request))) {
    return NextResponse.json(
      { error: "Too many enquiries sent from this connection. Please wait a few minutes or call us directly." },
      { status: 429 },
    );
  }

  try {
    const meta = await sendEnquiryEmails(parsed.data, {
      requestOrigin: getRequestOrigin(request),
    });
    return NextResponse.json({ ok: true, referenceId: meta.referenceId });
  } catch (error) {
    if (error instanceof Error && error.message === "EMAIL_CONFIG_MISSING") {
      console.error("Enquiry email configuration missing: verify RESEND_API_KEY, MAIL_FROM, MAIL_TO/MAIL_BCC.");
      return NextResponse.json(
        { error: "Online enquiry email is not configured yet. Please call us directly to complete your enquiry." },
        { status: 503 },
      );
    }

    console.error("Failed to send enquiry email via Resend:", error);
    return NextResponse.json(
      { error: "We could not send your enquiry right now. Please try again or call us directly." },
      { status: 502 },
    );
  }
}
