import { NextResponse } from "next/server";
import { z } from "zod";

const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(100, "Name is too long."),
  contact: z
    .string()
    .trim()
    .min(5, "Please share a valid email address or phone number.")
    .max(120, "Contact detail is too long.")
    .refine(
      (value) => {
        const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        const isPhone = /^[+\d()\s-]{7,24}$/.test(value);
        return isEmail || isPhone;
      },
      { message: "Enter a valid email address or phone number." }
    ),
  date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid preferred date."),
  time: z
    .string()
    .trim()
    .regex(/^\d{2}:\d{2}$/, "Please choose a valid preferred time."),
  partySize: z.coerce
    .number()
    .int()
    .min(1, "Party size must be at least 1 guest.")
    .max(20, "For parties larger than 20, please note it in your message."),
  message: z
    .string()
    .trim()
    .max(1000, "Message must be 1,000 characters or fewer.")
    .optional()
    .default(""),
  /** Honeypot spam trap — real visitors leave this empty. */
  website: z.string().max(0).optional().default(""),
  formRenderedAt: z.number().optional(),
});

// Light in-memory throttle for basic spam resistance per IP in single-instance dev/node hosting.
const requestLog = new Map<string, number[]>();
const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 5;

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "local-client";
    const now = Date.now();
    const recent = (requestLog.get(ip) || []).filter((t) => now - t < WINDOW_MS);
    if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
      return NextResponse.json(
        {
          ok: false,
          error: "Too many enquiries sent in a short window. Please wait a minute and try again.",
        },
        { status: 429 }
      );
    }

    const body = await request.json();

    // Silent drop for bots filling the honeypot field.
    if (typeof body?.website === "string" && body.website.length > 0) {
      return NextResponse.json({
        ok: true,
        mode: "request_received",
        reference: "EO-REQ-0000",
        message: "Your enquiry request has been received.",
      });
    }

    const parsed = enquirySchema.safeParse(body);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || "form");
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      return NextResponse.json(
        {
          ok: false,
          error: "Please review the highlighted fields.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    // Reject implausibly rapid bot submissions (< 1.2s from render).
    if (
      parsed.data.formRenderedAt &&
      now - parsed.data.formRenderedAt < 1200
    ) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please take a moment to review your details before submitting.",
        },
        { status: 400 }
      );
    }

    recent.push(now);
    requestLog.set(ip, recent);

    const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
    const reference = `EO-${String(now).slice(-6)}`;

    if (webhookUrl) {
      const webhookResponse = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reference,
          receivedAt: new Date(now).toISOString(),
          name: parsed.data.name,
          contact: parsed.data.contact,
          date: parsed.data.date,
          time: parsed.data.time,
          partySize: parsed.data.partySize,
          message: parsed.data.message,
        }),
      });

      if (!webhookResponse.ok) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "We could not forward your enquiry right now. Please try again shortly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        mode: "forwarded",
        reference,
        message:
          "Your visit request has been sent to the café team. Please note this is an enquiry only—not a confirmed reservation—until the team replies directly.",
      });
    }

    // Transparent non-confirmed demo mode when no external webhook/backend is configured.
    return NextResponse.json({
      ok: true,
      mode: "demo_request_only",
      reference,
      message:
        "Enquiry validated and logged in preview mode only. No live reservation system or email webhook is connected yet (configure ENQUIRY_WEBHOOK_URL to deliver requests).",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to process your enquiry. Please check your input and try again.",
      },
      { status: 400 }
    );
  }
}
