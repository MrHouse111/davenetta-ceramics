import { siteConfig } from "@/config/siteConfig";
import { contactSubmissionSchema } from "@/types/content";
import { NextResponse } from "next/server";

// Jednostavna in-memory zaštita od prekomernih zahteva po IP adresi (8 zahteva u 10 minuta)
const rateLimitBucket = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 8;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const current = rateLimitBucket.get(ip);
  if (!current || now > current.resetAt) {
    rateLimitBucket.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  if (current.count >= MAX_REQUESTS) {
    return false;
  }
  current.count += 1;
  return true;
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const forwarded = request.headers.get("x-forwarded-for");
    const clientIp = forwarded ? forwarded.split(",")[0].trim() : "local";

    if (!checkRateLimit(clientIp)) {
      return NextResponse.json(
        {
          ok: false,
          error: "Previše zahteva u kratkom roku. Pokušajte ponovo za nekoliko minuta.",
        },
        { status: 429 }
      );
    }

    const rawBody: unknown = await request.json();
    const parsed = contactSubmissionSchema.safeParse(rawBody);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message || "Neispravni podaci u formi.";
      return NextResponse.json({ ok: false, error: firstIssue }, { status: 400 });
    }

    const data = parsed.data;

    // Tiha anti-spam provera (honeypot polje ili trenutni automatski bot submit < 700ms)
    if (
      data.websiteTrap ||
      (data.formStartedAt && Date.now() - data.formStartedAt < 700)
    ) {
      return NextResponse.json({ ok: true, mode: "preview" });
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL || siteConfig.contact.email;
    const senderEmail = process.env.CONTACT_FROM_EMAIL || "Davenetta Web <onboarding@resend.dev>";

    // Ako produkcioni mejl servis još nije povezan (dok je sajt na besplatnom preview linku za vlasnike),
    // upit se bezbedno validira i vraća potvrdu u Preview režimu.
    if (!resendApiKey) {
      return NextResponse.json({ ok: true, mode: "preview" });
    }

    const htmlBody = `
      <div style="font-family:system-ui,sans-serif;max-width:600px;border:1px solid #e3ddd1;padding:24px;">
        <h2 style="color:#163224;margin-top:0;">Novi upit sa sajta ${escapeHtml(siteConfig.fullBrandName)}</h2>
        <p><strong>Ime / Firma:</strong> ${escapeHtml(data.fullName)}</p>
        <p><strong>Imejl:</strong> ${escapeHtml(data.email)}</p>
        <p><strong>Telefon:</strong> ${escapeHtml(data.phone || "Nije naveden")}</p>
        <p><strong>Predmet / Model:</strong> ${escapeHtml(data.subject)}</p>
        <hr style="border:none;border-top:1px solid #e3ddd1;margin:16px 0;" />
        <p style="white-space:pre-wrap;">${escapeHtml(data.message)}</p>
      </div>
    `;

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: senderEmail,
        to: [receiverEmail],
        reply_to: data.email,
        subject: `[Davenetta Upit] ${data.subject} — ${data.fullName}`,
        html: htmlBody,
      }),
    });

    if (!resendRes.ok) {
      return NextResponse.json(
        {
          ok: false,
          error: "Greška pri prosleđivanju imejla. Pozovite nas direktno telefonom.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, mode: "live" });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Greška pri obradi upita." },
      { status: 500 }
    );
  }
}
