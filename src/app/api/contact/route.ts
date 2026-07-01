import { NextResponse } from "next/server";
import { siteConfig } from "@/lib/site-config";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, email, birthDate, birthTime, birthPlace, topic, callbackTime, message, locale, website } = body;

    if (website) {
      return NextResponse.json({ ok: true });
    }

    if (!name || !phone || !topic || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const emailBody = `
New consultation inquiry from Astrorely.com

Name: ${name}
Phone: ${phone}
Email: ${email || "—"}
Birth Date: ${birthDate || "—"}
Birth Time: ${birthTime || "—"}
Birth Place: ${birthPlace || "—"}
Topic: ${topic}
Preferred Callback: ${callbackTime || "—"}
Locale: ${locale || "en"}

Message:
${message}
`.trim();

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_EMAIL || siteConfig.email;
    const fromEmail = process.env.FROM_EMAIL || "onboarding@resend.dev";

    if (apiKey) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: `Astrorely <${fromEmail}>`,
          to: [toEmail],
          subject: `[Astrorely] New inquiry from ${name} — ${topic}`,
          text: emailBody,
        }),
      });

      if (!res.ok) {
        console.error("Resend error:", await res.text());
        return NextResponse.json({ error: "Email failed" }, { status: 500 });
      }
    } else {
      console.log("=== CONTACT FORM (no RESEND_API_KEY) ===");
      console.log(emailBody);
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact form error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
