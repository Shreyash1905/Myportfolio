import type { IncomingMessage, ServerResponse } from "node:http";
import nodemailer from "nodemailer";

interface ContactBody {
  name?: string;
  email?: string;
  title?: string;
  message?: string;
}

type VercelRequest = IncomingMessage & {
  method?: string;
  body?: ContactBody | string;
};

type VercelResponse = ServerResponse & {
  status: (code: number) => VercelResponse;
  json: (data: Record<string, unknown>) => void;
};

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function sendContactEmail(payload: ContactBody) {
  const name = (payload.name ?? "").trim();
  const email = (payload.email ?? "").trim();
  const subject = (payload.title ?? "").trim() || `Portfolio Inquiry from ${name}`;
  const message = (payload.message ?? "").trim();

  if (!name || !email || !message) {
    return { status: 400, body: { error: "Name, email, and message are required." } };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: 400, body: { error: "Please provide a valid email address." } };
  }

  if (message.length < 10) {
    return { status: 400, body: { error: "Message must be at least 10 characters." } };
  }

  const host = process.env.SMTP_HOST || "smtp.gmail.com";
  const port = Number(process.env.SMTP_PORT || 465);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const toEmail = process.env.CONTACT_TO_EMAIL || "helloshreyash0@gmail.com";

  if (!user || !pass) {
    return {
      status: 500,
      body: {
        error: "SMTP is not configured on the server (missing SMTP_USER or SMTP_PASS).",
      },
    };
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: `"${name.replace(/"/g, "")}" <${user}>`,
    to: toEmail,
    replyTo: email,
    subject: `[Portfolio] ${subject}`,
    text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #111016; line-height: 1.6;">
        <h2 style="margin-bottom: 12px;">New Portfolio Contact Message</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <hr style="border: none; border-top: 1px solid #D9D7DF; margin: 16px 0;" />
        <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
      </div>
    `,
  });

  return { status: 200, body: { ok: true, message: "Message sent successfully." } };
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  try {
    let parsed: ContactBody = {};
    if (typeof req.body === "string") {
      parsed = JSON.parse(req.body || "{}") as ContactBody;
    } else if (req.body && typeof req.body === "object") {
      parsed = req.body;
    }

    const result = await sendContactEmail(parsed);
    res.status(result.status).json(result.body);
  } catch (err) {
    console.error("SMTP send error:", err);
    res.status(500).json({ error: "Failed to send email via SMTP server." });
  }
}
