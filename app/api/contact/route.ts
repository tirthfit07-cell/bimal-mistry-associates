import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { checkRateLimit } from "@/lib/rate-limit";
import { consultationEnquirySchema } from "@/lib/validation";

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const rate = checkRateLimit(ip);

  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Too many submissions received from this connection. Please wait a few minutes and try again.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rate.retryAfterSeconds),
        },
      }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Quietly drop honeypot hits without sending email
  if (
    rawBody &&
    typeof rawBody === "object" &&
    "website" in rawBody &&
    typeof (rawBody as { website?: unknown }).website === "string" &&
    (rawBody as { website: string }).website.trim().length > 0
  ) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const parsed = consultationEnquirySchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error:
          parsed.error.issues[0]?.message ||
          "Please verify all required form fields.",
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    "Website Enquiries <onboarding@resend.dev>";

  if (!resendApiKey || !toEmail) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Email delivery is not configured yet. Please contact the office directly by telephone or email.",
      },
      { status: 503 }
    );
  }

  const isConsultation = data.mode === "consultation";
  const subjectPrefix = isConsultation
    ? "Consultation Request"
    : "Website Enquiry";
  const subject = `[${subjectPrefix}] ${data.service} — ${data.name}`;

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; color: #1A1A1A; max-width: 600px; line-height: 1.6;">
      <h2 style="margin: 0 0 12px; color: #151515; border-bottom: 2px solid #C6A15B; padding-bottom: 8px;">
        ${escapeHtml(subjectPrefix)} — Bimal Mistry &amp; Associates
      </h2>
      <table style="width: 100%; border-collapse: collapse; margin-top: 12px;">
        <tr>
          <td style="padding: 6px 8px; font-weight: bold; width: 170px;">Name</td>
          <td style="padding: 6px 8px;">${escapeHtml(data.name)}</td>
        </tr>
        <tr>
          <td style="padding: 6px 8px; font-weight: bold;">Mobile</td>
          <td style="padding: 6px 8px;">${escapeHtml(data.mobile)}</td>
        </tr>
        <tr>
          <td style="padding: 6px 8px; font-weight: bold;">Email</td>
          <td style="padding: 6px 8px;">${escapeHtml(data.email)}</td>
        </tr>
        <tr>
          <td style="padding: 6px 8px; font-weight: bold;">Service Category</td>
          <td style="padding: 6px 8px;">${escapeHtml(data.service)}</td>
        </tr>
        ${
          isConsultation
            ? `
        <tr>
          <td style="padding: 6px 8px; font-weight: bold;">Preferred Date</td>
          <td style="padding: 6px 8px;">${escapeHtml(data.preferredDate || "")}</td>
        </tr>
        <tr>
          <td style="padding: 6px 8px; font-weight: bold;">Preferred Time</td>
          <td style="padding: 6px 8px;">${escapeHtml(data.preferredTime || "")}</td>
        </tr>`
            : ""
        }
      </table>
      <div style="margin-top: 16px; padding: 12px; background: #F7F5F0; border-left: 3px solid #C6A15B;">
        <strong>Message / Requirement:</strong>
        <p style="margin: 8px 0 0; white-space: pre-wrap;">${escapeHtml(data.message)}</p>
      </div>
      <p style="margin-top: 16px; font-size: 12px; color: #4A4A4A;">
        Submitted via website (${escapeHtml(data.mode)} form) with user acknowledgement consent checked.
      </p>
    </div>
  `;

  try {
    const resend = new Resend(resendApiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: data.email,
      subject,
      html: htmlBody,
    });

    if (error) {
      console.error("Email delivery failed with provider error.");
      return NextResponse.json(
        {
          ok: false,
          error:
            "Unable to deliver your message right now. Please contact our office directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    console.error("Email delivery failed due to unexpected provider exception.");
    return NextResponse.json(
      {
        ok: false,
        error:
          "Unable to deliver your message right now. Please contact our office directly.",
      },
      { status: 502 }
    );
  }
}
