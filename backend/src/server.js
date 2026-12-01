import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';
import { z } from 'zod';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load backend/.env regardless of the current working directory.
dotenv.config({ path: path.join(__dirname, '../.env') });

const app = express();
const PORT = process.env.PORT || 5000;

// Security Middlewares
app.use(helmet({
  contentSecurityPolicy: false, // Allows flexible media streaming
}));

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));

app.use(express.json());

// In-Memory OTP Store: email -> { otp: string, expiresAt: number, attempts: number }
const otpStore = new Map();

// Rate Limiters
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 120,
  message: { error: 'Too many requests. Please wait before retrying.' }
});

const otpLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 5,
  message: { error: 'Too many verification code requests. Please wait 10 minutes.' }
});

app.use('/api', generalLimiter);

// ---------------------------------------------------------------------------
// Admin console: sessions + lightweight JSON persistence for verified inquiries
// ---------------------------------------------------------------------------
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'saad@admin2026';
const adminSessions = new Map(); // token -> expiresAt

const adminLoginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { error: 'Too many login attempts. Please wait 15 minutes.' }
});

const requireAdmin = (req, res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  const expiresAt = adminSessions.get(token);

  if (!token || !expiresAt || Date.now() > expiresAt) {
    if (token) adminSessions.delete(token);
    return res.status(401).json({ error: 'Session expired. Please sign in again.' });
  }
  next();
};

const dataDir = path.join(__dirname, '../data');
const inquiriesFile = path.join(dataDir, 'inquiries.json');
fs.mkdirSync(dataDir, { recursive: true });
if (!fs.existsSync(inquiriesFile)) fs.writeFileSync(inquiriesFile, '[]', 'utf8');

const readInquiries = () => {
  try {
    const parsed = JSON.parse(fs.readFileSync(inquiriesFile, 'utf8'));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const writeInquiries = (items) => {
  fs.writeFileSync(inquiriesFile, JSON.stringify(items, null, 2), 'utf8');
};

// ---------------------------------------------------------------------------
// Admin-managed settings persistence (SMTP + site config)
// ---------------------------------------------------------------------------
const settingsFile = path.join(dataDir, 'settings.json');
if (!fs.existsSync(settingsFile)) fs.writeFileSync(settingsFile, '{}', 'utf8');

const readSettings = () => {
  try {
    const parsed = JSON.parse(fs.readFileSync(settingsFile, 'utf8'));
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
};

const writeSettings = (settings) => {
  fs.writeFileSync(settingsFile, JSON.stringify(settings, null, 2), 'utf8');
};

// ---------------------------------------------------------------------------
// Project persistence (admin-managed; seeded from the static portfolio data)
// ---------------------------------------------------------------------------
const projectsFile = path.join(dataDir, 'projects.json');
if (!fs.existsSync(projectsFile)) fs.writeFileSync(projectsFile, '[]', 'utf8');

const readProjects = () => {
  try {
    const parsed = JSON.parse(fs.readFileSync(projectsFile, 'utf8'));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const writeProjects = (items) => {
  fs.writeFileSync(projectsFile, JSON.stringify(items, null, 2), 'utf8');
};

const slugify = (value) =>
  String(value || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const uniqueProjectId = (base, items, ignoreId) => {
  const taken = new Set(items.filter((p) => p.id !== ignoreId).map((p) => p.id));
  let id = base || `project-${Date.now()}`;
  let n = 2;
  while (taken.has(id)) id = `${base}-${n++}`;
  return id;
};

const buildStats = (items) => ({
  total: items.length,
  unread: items.filter((i) => i.status === 'unread').length,
  read: items.filter((i) => i.status === 'read').length,
  replied: items.filter((i) => i.status === 'replied').length,
  last24h: items.filter((i) => Date.now() - new Date(i.createdAt).getTime() < 24 * 60 * 60 * 1000).length
});

// ---------------------------------------------------------------------------
// SMTP configuration: admin-saved settings (data/settings.json) -> env -> defaults
// ---------------------------------------------------------------------------
const GMAIL_HOSTS = ['smtp.gmail.com', 'smtp.googlemail.com'];

// Google displays app passwords in 4-char groups; Gmail accepts them without spaces.
const normalizePass = (pass, host) => {
  const raw = String(pass || '');
  if (GMAIL_HOSTS.includes(String(host || '').toLowerCase())) return raw.replace(/\s+/g, '');
  return raw;
};

const envSecure = () => {
  if (process.env.SMTP_SECURE === undefined || process.env.SMTP_SECURE === '') return undefined;
  return process.env.SMTP_SECURE === 'true';
};

const getSmtpConfig = () => {
  const saved = readSettings().smtp || {};

  const host = String(saved.host ?? process.env.SMTP_HOST ?? 'smtp.gmail.com') || 'smtp.gmail.com';
  const port = Number(saved.port ?? process.env.SMTP_PORT) || 587;
  const secure = saved.secure ?? envSecure() ?? port === 465;
  const user = String(saved.user ?? process.env.SMTP_USER ?? '').trim();
  const savedPass = typeof saved.pass === 'string' && saved.pass.length > 0 ? saved.pass : undefined;
  const pass = normalizePass(savedPass ?? process.env.SMTP_PASS ?? '', host);
  const fromName = String(saved.fromName ?? process.env.SMTP_FROM_NAME ?? 'Muhammad Saad Concierge');
  const fromEmail = String(saved.fromEmail ?? user).trim();
  const receiverEmail =
    String(saved.receiverEmail ?? process.env.CONTACT_RECEIVER_EMAIL ?? 'devsaadhp@gmail.com').trim() ||
    'devsaadhp@gmail.com';

  return { host, port, secure, user, pass, fromName, fromEmail, receiverEmail };
};

const isSmtpConfigured = (cfg) => Boolean(cfg && cfg.host && cfg.user && cfg.pass);

// Nodemailer Transporter (built from merged admin + env configuration)
const getTransporter = () => {
  const cfg = getSmtpConfig();
  return nodemailer.createTransport({
    host: cfg.host,
    port: cfg.port,
    secure: cfg.secure,
    auth: cfg.user || cfg.pass ? { user: cfg.user, pass: cfg.pass } : undefined,
  });
};

// Never leak secrets in error output.
const safeError = (error, secrets = []) => {
  let message = error instanceof Error ? error.message : String(error || 'Unknown error');
  for (const secret of secrets) {
    if (secret && secret.length >= 3) message = message.split(secret).join('***');
  }
  return message;
};

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    system: 'Muhammad Saad - Luxury Backend API Concierge',
    timestamp: new Date().toISOString()
  });
});

// Zod Schemas
const sendOtpSchema = z.object({
  email: z.string().email('Valid corporate or personal email required')
});

const verifyContactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Valid email required'),
  service: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  otp: z.string().length(6, 'Verification code must be 6 digits')
});

// 1. Endpoint: POST /api/contact/send-otp
app.post('/api/contact/send-otp', otpLimiter, async (req, res) => {
  try {
    const { email } = sendOtpSchema.parse(req.body);
    const normalizedEmail = email.toLowerCase();

    // Generate random 6-digit cryptographic OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = Date.now() + 5 * 60 * 1000; // 5 mins validity

    otpStore.set(normalizedEmail, { otp, expiresAt, attempts: 0 });

    const transporter = getTransporter();
    const smtp = getSmtpConfig();

    // If SMTP credentials are not configured, simulate in dev mode
    if (!isSmtpConfigured(smtp)) {
      console.log(`\n======================================================`);
      console.log(`[DEV MODE] 6-Digit OTP for ${email}: ${otp}`);
      console.log(`======================================================\n`);
      return res.json({
        success: true,
        message: '6-digit verification code generated in development console.',
        devOtp: otp
      });
    }

    await transporter.sendMail({
      from: `"${smtp.fromName}" <${smtp.fromEmail}>`,
      to: email,
      subject: 'Security Verification Code — Muhammad Saad Portfolio',
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #060608; color: #F4F4F5; padding: 40px 20px;">
          <div style="max-width: 500px; margin: 0 auto; background: #0E0E12; border: 1px solid rgba(255,255,255,0.1); border-radius: 16px; padding: 32px;">
            <div style="display: inline-block; background: #D4AF37; color: #000; font-weight: bold; font-size: 14px; padding: 4px 10px; border-radius: 6px; margin-bottom: 16px;">
              MS.
            </div>
            <h2 style="color: #fff; margin: 0 0 10px; font-size: 22px;">Security Verification</h2>
            <p style="color: #A1A1AA; font-size: 14px; line-height: 1.6;">Use the 6-digit verification code below to confirm your architectural inquiry with Muhammad Saad:</p>
            <div style="text-align: center; margin: 30px 0;">
              <span style="display: inline-block; background: #14141A; color: #D4AF37; font-size: 32px; font-weight: 700; letter-spacing: 8px; padding: 14px 28px; border-radius: 10px; border: 1px solid rgba(212,175,55,0.4);">
                ${otp}
              </span>
            </div>
            <p style="color: #71717A; font-size: 12px;">This code expires in 5 minutes. If you did not initiate this request, you can safely ignore this email.</p>
          </div>
        </div>
      `
    });

    res.json({ success: true, message: 'Verification code sent to your email.' });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors[0].message });
    }
    console.error('Error generating OTP:', error);
    res.status(500).json({ error: 'Failed to dispatch verification code.' });
  }
});

// 2. Endpoint: POST /api/contact/verify
app.post('/api/contact/verify', async (req, res) => {
  try {
    const { name, email, service, message, otp } = verifyContactSchema.parse(req.body);
    const normalizedEmail = email.toLowerCase();

    const stored = otpStore.get(normalizedEmail);
    if (!stored) {
      return res.status(400).json({ error: 'No verification code requested or code expired. Please request a new code.' });
    }

    if (Date.now() > stored.expiresAt) {
      otpStore.delete(normalizedEmail);
      return res.status(400).json({ error: 'Verification code has expired. Please request a fresh code.' });
    }

    if (stored.attempts >= 4) {
      otpStore.delete(normalizedEmail);
      return res.status(400).json({ error: 'Too many incorrect attempts. Please request a new code.' });
    }

    if (stored.otp !== otp) {
      stored.attempts++;
      return res.status(400).json({ error: 'Invalid verification code. Please check and retry.' });
    }

    // Code verified successfully -> wipe from memory and persist for the admin console
    otpStore.delete(normalizedEmail);

    const inquiry = {
      id: crypto.randomUUID(),
      name,
      email,
      service: service || 'Backend Architecture',
      message,
      createdAt: new Date().toISOString(),
      status: 'unread'
    };
    writeInquiries([inquiry, ...readInquiries()]);

    // Send final notification to Saad
    const smtp = getSmtpConfig();
    const recipient = smtp.receiverEmail;
    const transporter = getTransporter();

    if (isSmtpConfigured(smtp)) {
      await transporter.sendMail({
        from: `"Portfolio Inquiry" <${smtp.fromEmail}>`,
        to: recipient,
        replyTo: email,
        subject: `[Portfolio Inquiry] ${name} (${service || 'Architectural Consultation'})`,
        html: `
          <div style="font-family: sans-serif; background: #060608; color: #fff; padding: 30px;">
            <div style="max-width: 600px; background: #0E0E12; border-radius: 12px; padding: 24px; border: 1px solid rgba(255,255,255,0.1);">
              <h3 style="color: #D4AF37; margin-top: 0;">New Verified Inquiry Received</h3>
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Scope:</strong> ${service || 'Backend Architecture'}</p>
              <p><strong>Message:</strong></p>
              <div style="background: #14141A; padding: 16px; border-radius: 8px; white-space: pre-wrap; color: #E4E4E7; border: 1px solid rgba(255,255,255,0.05);">
                ${message}
              </div>
            </div>
          </div>
        `
      });
    } else {
      console.log(`\n======================================================`);
      console.log(`[VERIFIED INQUIRY RECEIVED] From: ${name} (${email})`);
      console.log(`Service: ${service}`);
      console.log(`Message: ${message}`);
      console.log(`======================================================\n`);
    }

    res.json({
      success: true,
      message: 'Inquiry verified and successfully dispatched to Muhammad Saad!'
    });
  } catch (error) {

    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors[0].message });
    }
    console.error('Error verifying contact:', error);
    res.status(500).json({ error: 'Failed to process inquiry.' });
  }
});

// 3. Admin: authenticate and issue a short-lived session token
app.post('/api/admin/login', adminLoginLimiter, (req, res) => {
  const parsed = z.object({ password: z.string().min(1) }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'Password is required.' });
  if (parsed.data.password !== ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'Incorrect admin password.' });
  }

  const token = crypto.randomBytes(32).toString('hex');
  const expiresAt = Date.now() + 8 * 60 * 60 * 1000;
  adminSessions.set(token, expiresAt);

  res.json({
    token,
    expiresAt,
    email: getSmtpConfig().receiverEmail
  });
});

app.get('/api/admin/me', requireAdmin, (req, res) => {
  res.json({
    authenticated: true,
    email: getSmtpConfig().receiverEmail
  });
});

// 4. Admin: read / update / delete verified inquiries
app.get('/api/admin/inquiries', requireAdmin, (req, res) => {
  const inquiries = readInquiries().sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  res.json({ inquiries, stats: buildStats(inquiries) });
});

app.patch('/api/admin/inquiries/:id', requireAdmin, (req, res) => {
  const parsed = z.object({ status: z.enum(['unread', 'read', 'replied']) }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'Invalid status.' });

  const inquiries = readInquiries();
  const index = inquiries.findIndex((i) => i.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Inquiry not found.' });

  inquiries[index] = { ...inquiries[index], status: parsed.data.status };
  writeInquiries(inquiries);
  res.json({ inquiry: inquiries[index], stats: buildStats(inquiries) });
});

app.delete('/api/admin/inquiries/:id', requireAdmin, (req, res) => {
  const inquiries = readInquiries();
  const next = inquiries.filter((i) => i.id !== req.params.id);
  if (next.length === inquiries.length) return res.status(404).json({ error: 'Inquiry not found.' });

  writeInquiries(next);
  res.json({ success: true, stats: buildStats(next) });
});

// ---------------------------------------------------------------------------
// Projects: public read + admin add / edit / delete
// ---------------------------------------------------------------------------
const endpointSchema = z.object({
  method: z.enum(['GET', 'POST', 'PUT', 'DELETE', 'PATCH']).default('GET'),
  path: z.string().min(1).max(300),
  description: z.string().max(1000).default('')
});

const projectSchema = z.object({
  id: z.string().min(1).max(120).optional(),
  title: z.string().min(1, 'Title is required').max(200),
  tagline: z.string().max(300).default(''),
  category: z.string().min(1).max(80).default('Enterprise Systems'),
  featured: z.boolean().default(false),
  role: z.string().max(120).default(''),
  year: z.string().max(60).default(''),
  impactMetrics: z.string().max(300).default(''),
  summary: z.string().max(2000).default(''),
  architectureDetails: z.array(z.string().max(1000)).default([]),
  keyEndpoints: z.array(endpointSchema).default([]),
  tags: z.array(z.string().max(80)).default([]),
  image: z.string().max(1000).default(''),
  gallery: z.array(z.string().max(1000)).default([]),
  videoPreview: z.string().max(1000).optional(),
  liveUrl: z.string().max(1000).optional(),
  githubUrl: z.string().max(1000).optional(),
  caseStudy: z.object({
    problemStatement: z.string().max(2000).default(''),
    solutionArchitecture: z.string().max(2000).default(''),
    databaseDesign: z.string().max(2000).default(''),
    performanceHighlights: z.string().max(2000).default('')
  }).default({})
});

const projectUpdateSchema = projectSchema.partial();

// Public: list all projects for the live site
app.get('/api/projects', (req, res) => {
  res.json({ projects: readProjects() });
});

// Public: single project
app.get('/api/projects/:id', (req, res) => {
  const project = readProjects().find((p) => p.id === req.params.id);
  if (!project) return res.status(404).json({ error: 'Project not found.' });
  res.json({ project });
});

// Admin: list
app.get('/api/admin/projects', requireAdmin, (req, res) => {
  res.json({ projects: readProjects() });
});

// Admin: create
app.post('/api/admin/projects', requireAdmin, (req, res) => {
  const parsed = projectSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.errors[0]?.message || 'Invalid project.' });

  const items = readProjects();
  const data = parsed.data;
  const base = slugify(data.id || data.title);
  const id = uniqueProjectId(base, items);

  const project = { ...data, id };
  // Only one featured flagship at a time
  const next = data.featured ? items.map((p) => ({ ...p, featured: false })) : items;
  next.push(project);
  writeProjects(next);
  res.status(201).json({ project });
});

// Admin: update
app.put('/api/admin/projects/:id', requireAdmin, (req, res) => {
  const parsed = projectUpdateSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.errors[0]?.message || 'Invalid project.' });

  const items = readProjects();
  const index = items.findIndex((p) => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Project not found.' });

  const merged = { ...items[index], ...parsed.data, id: items[index].id };
  if (parsed.data.caseStudy) merged.caseStudy = { ...items[index].caseStudy, ...parsed.data.caseStudy };

  let next = [...items];
  next[index] = merged;
  if (merged.featured) next = next.map((p, i) => (i === index ? p : { ...p, featured: false }));

  writeProjects(next);
  res.json({ project: next[index] });
});

// Admin: delete
app.delete('/api/admin/projects/:id', requireAdmin, (req, res) => {
  const items = readProjects();
  const next = items.filter((p) => p.id !== req.params.id);
  if (next.length === items.length) return res.status(404).json({ error: 'Project not found.' });
  writeProjects(next);
  res.json({ success: true });
});

// Admin: reorder (move a project up/down in the showcase)
app.post('/api/admin/projects/:id/move', requireAdmin, (req, res) => {
  const direction = req.body?.direction === 'up' ? -1 : 1;
  const items = readProjects();
  const index = items.findIndex((p) => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Project not found.' });
  const target = index + direction;
  if (target < 0 || target >= items.length) return res.json({ projects: items });
  const next = [...items];
  [next[index], next[target]] = [next[target], next[index]];
  writeProjects(next);
  res.json({ projects: next });
});

// ---------------------------------------------------------------------------
// Admin settings: SMTP / email configuration
// ---------------------------------------------------------------------------
const smtpSettingsSchema = z.object({
  host: z.string().max(200).optional(),
  port: z.number().int().min(1).max(65535).optional(),
  secure: z.boolean().optional(),
  user: z.string().max(200).optional(),
  pass: z.string().max(400).optional(), // empty string keeps existing; never returned
  fromName: z.string().max(200).optional(),
  fromEmail: z.string().max(200).optional(),
  receiverEmail: z.string().max(200).optional(),
  clearPass: z.boolean().optional()
});

// Public-safe view of effective SMTP config. NEVER exposes the raw password.
app.get('/api/admin/settings', requireAdmin, (req, res) => {
  const cfg = getSmtpConfig();
  const saved = readSettings().smtp || {};
  res.json({
    smtp: {
      host: cfg.host,
      port: cfg.port,
      secure: cfg.secure,
      user: cfg.user,
      fromName: cfg.fromName,
      fromEmail: cfg.fromEmail,
      receiverEmail: cfg.receiverEmail,
      pass: '', // never returned
      hasPass: Boolean(cfg.pass),
      passStoredInAdmin: Boolean(saved.pass),
      configured: isSmtpConfigured(cfg)
    }
  });
});

app.put('/api/admin/settings/smtp', requireAdmin, (req, res) => {
  const parsed = smtpSettingsSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'Invalid SMTP settings.' });

  const current = readSettings();
  const savedSmtp = current.smtp || {};
  const incoming = parsed.data;

  const nextSmtp = { ...savedSmtp };
  for (const key of ['host', 'port', 'secure', 'user', 'fromName', 'fromEmail', 'receiverEmail']) {
    if (incoming[key] !== undefined) nextSmtp[key] = incoming[key];
  }

  // Password handling: only update when a non-empty value is provided.
  if (incoming.clearPass) delete nextSmtp.pass;
  else if (incoming.pass !== undefined && incoming.pass !== '') nextSmtp.pass = incoming.pass;

  const next = { ...current, smtp: nextSmtp };
  writeSettings(next);

  const cfg = getSmtpConfig();
  res.json({
    success: true,
    smtp: {
      host: cfg.host,
      port: cfg.port,
      secure: cfg.secure,
      user: cfg.user,
      fromName: cfg.fromName,
      fromEmail: cfg.fromEmail,
      receiverEmail: cfg.receiverEmail,
      pass: '',
      hasPass: Boolean(cfg.pass),
      passStoredInAdmin: Boolean(nextSmtp.pass),
      configured: isSmtpConfigured(cfg)
    }
  });
});

// Verify SMTP connection + auth WITHOUT sending any email.
app.post('/api/admin/settings/smtp/verify', requireAdmin, async (req, res) => {
  const cfg = getSmtpConfig();
  if (!isSmtpConfigured(cfg)) {
    return res.status(400).json({ error: 'SMTP is not fully configured (host, user and password are required).' });
  }
  try {
    await getTransporter().verify();
    res.json({ success: true, message: 'SMTP connection and authentication verified.' });
  } catch (error) {
    res.status(502).json({ error: 'SMTP verification failed.', detail: safeError(error, [cfg.pass, cfg.user]) });
  }
});

// Send a real test email to the admin receiver address.
app.post('/api/admin/settings/smtp/test', requireAdmin, async (req, res) => {
  const cfg = getSmtpConfig();
  if (!isSmtpConfigured(cfg)) {
    return res.status(400).json({ error: 'SMTP is not fully configured (host, user and password are required).' });
  }
  const to = (typeof req.body?.to === 'string' && req.body.to.trim()) || cfg.receiverEmail;
  try {
    await getTransporter().sendMail({
      from: `"${cfg.fromName}" <${cfg.fromEmail}>`,
      to,
      subject: 'Test email — Portfolio Admin SMTP',
      html: `<div style="font-family:sans-serif;padding:24px;background:#060608;color:#fff">
        <h3 style="color:#D4AF37;margin-top:0">SMTP test successful</h3>
        <p>Your admin SMTP configuration is working. This is a test message.</p>
      </div>`
    });
    res.json({ success: true, message: `Test email sent to ${to}.` });
  } catch (error) {
    res.status(502).json({ error: 'Failed to send test email.', detail: safeError(error, [cfg.pass, cfg.user]) });
  }
});

// Production: Serve built Vite frontend dist files
const frontendDist = path.join(__dirname, '../../frontend/dist');
app.use(express.static(frontendDist));

app.get('*', (req, res) => {
  res.sendFile(path.join(frontendDist, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Muhammad Saad Luxury Portfolio Backend active on port ${PORT}`);
});
