import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import nodemailer from 'nodemailer';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const RECIPIENT_EMAIL = (process.env.CONTACT_RECIPIENT_EMAIL || 'swethasivakumar233@gmail.com').trim();
const GENERIC_FAILURE_MESSAGE =
  'Message could not be sent. Please try again or contact me directly through email.';
const SUCCESS_MESSAGE =
  "Thank you! Your message has been sent successfully. I'll get back to you soon.";

interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateLimitMap = new Map<string, RateLimitEntry>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now >= entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_MAX_REQUESTS) {
    return true;
  }
  entry.count += 1;
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function hasHeaderInjection(value: string): boolean {
  return /[\r\n]/.test(value);
}

function validateContactPayload(
  rawBody: unknown
): { valid: true; data: ContactPayload } | { valid: false; error: string } {
  if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
    return { valid: false, error: 'Invalid request payload.' };
  }

  const body = rawBody as Record<string, unknown>;
  if (typeof body._gotcha === 'string' && body._gotcha.trim().length > 0) {
    return { valid: false, error: 'Spam check triggered.' };
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (name.length < 2 || name.length > 120 || hasHeaderInjection(name)) {
    return { valid: false, error: 'Please enter a valid full name (2–120 characters).' };
  }
  if (
    email.length < 5 ||
    email.length > 254 ||
    hasHeaderInjection(email) ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)
  ) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  if (subject.length < 2 || subject.length > 200 || hasHeaderInjection(subject)) {
    return { valid: false, error: 'Please enter a valid subject (2–200 characters).' };
  }
  if (message.length < 10 || message.length > 5000) {
    return { valid: false, error: 'Please enter a message (10–5000 characters).' };
  }

  return { valid: true, data: { name, email, subject, message } };
}

function buildEmailHtml(payload: ContactPayload): string {
  return `
    <div style="font-family:Arial,Helvetica,sans-serif;color:#14213D;line-height:1.6;max-width:600px;">
      <h2 style="margin:0 0 12px;color:#14213D;border-bottom:2px solid #D4A017;padding-bottom:8px;">
        New Portfolio Contact Message
      </h2>
      <p style="margin:6px 0;"><strong>Full Name:</strong> ${escapeHtml(payload.name)}</p>
      <p style="margin:6px 0;"><strong>Email Address:</strong> ${escapeHtml(payload.email)}</p>
      <p style="margin:6px 0;"><strong>Subject:</strong> ${escapeHtml(payload.subject)}</p>
      <div style="margin-top:14px;padding:14px;background:#F8F4E9;border-left:4px solid #D4A017;white-space:pre-wrap;">
        ${escapeHtml(payload.message)}
      </div>
    </div>
  `.trim();
}

function buildEmailText(payload: ContactPayload): string {
  return [
    'New Portfolio Contact Message',
    '-----------------------------',
    `Full Name: ${payload.name}`,
    `Email Address: ${payload.email}`,
    `Subject: ${payload.subject}`,
    '',
    'Message:',
    payload.message,
  ].join('\n');
}

async function sendViaResend(payload: ContactPayload): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return false;

  const fromAddress = (process.env.RESEND_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>').trim();
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromAddress,
      to: [RECIPIENT_EMAIL],
      reply_to: payload.email,
      subject: `[Portfolio] ${payload.subject}`,
      text: buildEmailText(payload),
      html: buildEmailHtml(payload),
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`Resend API error (${res.status}): ${errText.slice(0, 200)}`);
  }
  return true;
}

async function sendViaSmtp(payload: ContactPayload): Promise<boolean> {
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  if (!smtpUser || !smtpPass) return false;

  const smtpHost = (process.env.SMTP_HOST || 'smtp.gmail.com').trim();
  const smtpPort = Number(process.env.SMTP_PORT) || 465;
  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  await transporter.sendMail({
    from: `"Portfolio Contact (${payload.name.replace(/"/g, '')})" <${smtpUser}>`,
    to: RECIPIENT_EMAIL,
    replyTo: payload.email,
    subject: `[Portfolio] ${payload.subject}`,
    text: buildEmailText(payload),
    html: buildEmailHtml(payload),
  });
  return true;
}

async function sendViaEmailJs(payload: ContactPayload): Promise<boolean> {
  const serviceId = process.env.EMAILJS_SERVICE_ID?.trim();
  const templateId = process.env.EMAILJS_TEMPLATE_ID?.trim();
  const publicKey = process.env.EMAILJS_PUBLIC_KEY?.trim();
  if (!serviceId || !templateId || !publicKey) return false;

  const privateKey = process.env.EMAILJS_PRIVATE_KEY?.trim();
  const body: Record<string, unknown> = {
    service_id: serviceId,
    template_id: templateId,
    user_id: publicKey,
    template_params: {
      from_name: payload.name,
      from_email: payload.email,
      reply_to: payload.email,
      subject: payload.subject,
      message: payload.message,
      to_email: RECIPIENT_EMAIL,
    },
  };
  if (privateKey) {
    body.accessToken = privateKey;
  }

  const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`EmailJS API error (${res.status}): ${errText.slice(0, 200)}`);
  }
  return true;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    const configured = Boolean(
      process.env.RESEND_API_KEY?.trim() ||
        (process.env.SMTP_USER?.trim() && process.env.SMTP_PASS?.trim()) ||
        (process.env.EMAILJS_SERVICE_ID?.trim() &&
          process.env.EMAILJS_TEMPLATE_ID?.trim() &&
          process.env.EMAILJS_PUBLIC_KEY?.trim())
    );
    res.json({ ok: true, emailConfigured: configured });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: GENERIC_FAILURE_MESSAGE,
      });
      return;
    }

    const validation = validateContactPayload(req.body);
    if (!validation.valid) {
      res.status(400).json({
        ok: false,
        error: validation.error,
      });
      return;
    }

    try {
      const sent =
        (await sendViaResend(validation.data)) ||
        (await sendViaSmtp(validation.data)) ||
        (await sendViaEmailJs(validation.data));

      if (!sent) {
        console.warn('[contact] Email delivery provider not configured in environment.');
        res.status(503).json({
          ok: false,
          error: GENERIC_FAILURE_MESSAGE,
        });
        return;
      }

      res.status(200).json({
        ok: true,
        message: SUCCESS_MESSAGE,
      });
    } catch (err) {
      console.error('[contact] Delivery failed:', err instanceof Error ? err.message : 'Unknown error');
      res.status(502).json({
        ok: false,
        error: GENERIC_FAILURE_MESSAGE,
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (req: Request, res: Response, next) => {
      if (req.path.startsWith('/api/')) return next();
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
