import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { resend } from "@/lib/resend";

const schema = z
  .object({
    name: z.string().trim().min(2, "Full name is required"),
    company: z.string().trim().optional(),
    email: z.string().trim().optional(),
    phone: z.string().trim().optional(),
    contact: z.string().trim().optional(),
    service: z.string().trim().optional(),
    message: z.string().trim().min(10, "Please share a few details (at least 10 characters)"),
  })
  .superRefine((data, ctx) => {
    const emailVal = data.email || "";
    const contactVal = data.contact || "";

    if (emailVal) {
      const emailCheck = z.string().email().safeParse(emailVal);
      if (!emailCheck.success) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["email"],
          message: "Please enter a valid email address",
        });
      }
      return;
    }

    if (!contactVal) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["contact"],
        message: "Please enter your email or phone number",
      });
      return;
    }

    const looksLikeEmail = contactVal.includes("@");
    if (looksLikeEmail) {
      const emailCheck = z.string().email().safeParse(contactVal);
      if (!emailCheck.success) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["contact"],
          message: "Please enter a valid email address",
        });
      }
    } else {
      const digits = contactVal.replace(/\D/g, "");
      if (digits.length < 7) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["contact"],
          message: "Please enter a valid email or phone number",
        });
      }
    }
  });

// Simple in-memory rate limiter
const rateLimit = new Map<string, { count: number; timestamp: number }>();

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") || req.headers.get("remote-addr") || "unknown";
    const now = Date.now();
    const windowMs = 60 * 1000;
    const maxRequests = 4;

    const record = rateLimit.get(ip) || { count: 0, timestamp: now };
    if (now - record.timestamp > windowMs) {
      record.count = 0;
      record.timestamp = now;
    }
    if (record.count >= maxRequests) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }
    record.count += 1;
    rateLimit.set(ip, record);

    const body = await req.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid form data", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { name, company, email, phone, contact, service, message } = parsed.data;
    const resolvedContact = email || contact || phone || "";
    const resolvedService = service || "General Inquiry";

    if (!resend) {
      console.log("Contact form submission (Resend not configured):", {
        name,
        contact: resolvedContact,
        company,
        phone,
        service: resolvedService,
        message,
      });
      return NextResponse.json({ success: true });
    }

    await resend.emails.send({
      from: "NAFI Solutions <onboarding@resend.dev>",
      to: process.env.CONTACT_EMAIL || "support@nafisolutions.com.et",
      subject: `New Project Inquiry from ${name}`,
      html: `
        <div style="font-family: Inter, sans-serif; max-width: 600px; margin: 0 auto; background: #090D0B; color: #F3F5F4; padding: 32px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.08);">
          <h1 style="color: #22C58B; font-size: 22px; margin-bottom: 24px;">New Project Inquiry</h1>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.08); color: #9CA8A2; font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; width: 140px;">Name</td>
              <td style="padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.08); font-size: 14px;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.08); color: #9CA8A2; font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em;">Contact</td>
              <td style="padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.08); font-size: 14px;">${resolvedContact}</td>
            </tr>
            ${company ? `<tr>
              <td style="padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.08); color: #9CA8A2; font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em;">Company</td>
              <td style="padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.08); font-size: 14px;">${company}</td>
            </tr>` : ""}
            ${phone && phone !== resolvedContact ? `<tr>
              <td style="padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.08); color: #9CA8A2; font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em;">Phone</td>
              <td style="padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.08); font-size: 14px;">${phone}</td>
            </tr>` : ""}
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.08); color: #9CA8A2; font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em;">Topic</td>
              <td style="padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.08); font-size: 14px;">${resolvedService}</td>
            </tr>
          </table>
          <div style="margin-top: 24px; padding: 16px; background: #0F1512; border: 1px solid rgba(255,255,255,0.08); border-radius: 8px;">
            <p style="color: #9CA8A2; font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; margin: 0 0 8px 0;">Project Details</p>
            <p style="font-size: 14px; line-height: 1.6; margin: 0; white-space: pre-wrap;">${message}</p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Failed to send message. Please try again." },
      { status: 500 }
    );
  }
}
