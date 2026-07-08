import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { buildWhatsAppUrl } from "@/lib/format";
import { prisma } from "@/lib/db";
import { siteConfig } from "@/lib/site-config";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, serviceId, locale, website } = body;

    if (website) {
      return NextResponse.json({ ok: true });
    }

    if (!name || !phone || !serviceId) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const [service, settings] = await Promise.all([
      prisma.service.findUnique({ where: { id: serviceId } }),
      prisma.siteSettings.findUnique({ where: { id: "default" } }),
    ]);

    if (!service) {
      return NextResponse.json({ error: "Invalid service" }, { status: 400 });
    }

    await prisma.inquiry.create({
      data: {
        name,
        phone,
        serviceId: service.id,
        serviceName: service.nameEn,
        locale: locale || "en",
      },
    });

    const emailBody = `
New inquiry from Astrorely.com

Name: ${name}
WhatsApp/Phone: ${phone}
Service: ${service.nameEn}
Locale: ${locale || "en"}
`.trim();

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_EMAIL || settings?.email || siteConfig.email;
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
          subject: `[Astrorely] New inquiry from ${name} — ${service.nameEn}`,
          text: emailBody,
        }),
      });

      if (!res.ok) {
        console.error("Resend error:", await res.text());
      }
    } else {
      console.log("=== CONTACT FORM (no RESEND_API_KEY) ===");
      console.log(emailBody);
    }

    const whatsapp = settings?.whatsapp || siteConfig.whatsapp;
    const whatsappMessage = `Hi, I'm ${name} (${phone}). I'm interested in ${service.nameEn} on Astrorely.`;
    const whatsappUrl = buildWhatsAppUrl(whatsapp, whatsappMessage);

    return NextResponse.json({ ok: true, whatsappUrl });
  } catch (err) {
    console.error("Contact form error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const inquiries = await prisma.inquiry.findMany({
    orderBy: { createdAt: "desc" },
    include: { service: true },
  });

  return NextResponse.json(inquiries);
}
