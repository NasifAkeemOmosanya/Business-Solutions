import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';
const DATA_DIR = path.resolve(__dirname, 'data');
const RECORDS_FILE = path.join(DATA_DIR, 'records.json');

interface AppointmentRecord {
  id: string;
  reference: string;
  practiceArea: string;
  location: string;
  date: string;
  slot: string;
  fullName: string;
  email: string;
  phone?: string;
  notes?: string;
  createdAt: string;
}

interface ConsultationRecord {
  id: string;
  reference: string;
  fullName: string;
  organization?: string;
  email: string;
  category: string;
  urgency: 'Standard' | 'Priority' | 'Urgent';
  summary: string;
  createdAt: string;
}

interface InquiryRecord {
  id: string;
  reference: string;
  fullName: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

interface RecordsStore {
  appointments: AppointmentRecord[];
  consultations: ConsultationRecord[];
  inquiries: InquiryRecord[];
}

function loadRecords(): RecordsStore {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (fs.existsSync(RECORDS_FILE)) {
      const raw = fs.readFileSync(RECORDS_FILE, 'utf8');
      const parsed = JSON.parse(raw) as Partial<RecordsStore>;
      return {
        appointments: Array.isArray(parsed.appointments) ? parsed.appointments : [],
        consultations: Array.isArray(parsed.consultations) ? parsed.consultations : [],
        inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
      };
    }
  } catch (err) {
    console.error('Failed to read records store:', err);
  }
  return { appointments: [], consultations: [], inquiries: [] };
}

function saveRecords(store: RecordsStore): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(RECORDS_FILE, JSON.stringify(store, null, 2), 'utf8');
  } catch (err) {
    console.error('Failed to persist records store:', err);
  }
}

const store = loadRecords();

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function makeRef(prefix: string): string {
  const num = Math.floor(100 + Math.random() * 900);
  return `${prefix}-2026-${num}`;
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

const ASSISTANT_SYSTEM_INSTRUCTION = `You are the Chat Support desk for Kolade Akinyele & Associates, a Nigerian corporate, regulatory, and commercial litigation law firm established in 2004.

Firm Facts:
- Name: Kolade Akinyele & Associates (Legal Practitioners & Consultants)
- Managing Partner: Kolade Akinyele, SAN (LL.B Lagos, LL.M London; 22 years in commercial litigation, arbitration, tax & regulatory compliance).
- Partner, Corporate & Finance: Folake Adeyemi (Corporate/M&A, Banking, Finance & Fintech, IP & Technology).
- Senior Associate, Energy: Tunde Balogun (Energy/Power/Infrastructure, Real Estate & Construction, Employment & Labour).
- Track record: 22+ years in practice, 340+ commercial mandates, 8 core practice areas.
- Lagos Head Chambers: 12 Sule Abuka Street, Off Opebi Road, Opebi, Ikeja, Lagos State.
- Abuja Chambers: Suite 402, Heritage House, Maitama, Abuja FCT.
- Phone lines: 0813 492 9648 / 0818 317 8027. Urgent Commercial Desk: +234 (0) 1 453 8925.
- Email: chambers@koladeakinyele.com
- Opening Hours: Monday–Friday, 8:30 AM – 6:00 PM (WAT).
- 8 Practice Areas: Corporate/Commercial & M&A, Commercial Litigation & Arbitration, Banking/Finance & Fintech, Energy/Power & Infrastructure, Real Estate & Construction, Tax & Regulatory Compliance, Intellectual Property & Technology, Employment & Labour Law.
- 6 Core Services: Corporate Retainer Counsel, Transaction Structuring & Due Diligence, Litigation & Arbitration, Regulatory & Licensing (CBN, SEC & NERC), Real Estate & Title Perfection, Company Secretarial Services.
- Representative Mandates: $84M 45MW Ogun State Solar IPP Project Finance (2025); $32M Series B & CBN Switching/Processing Licensing (2025); $41M Maritime Infrastructure EPC Arbitration defense (2024); Ikoyi Grade-A Commercial Tower Acquisition & Governor's Consent (2024); $28M Regional Fibre JV (2024); $65M Syndicated Working Capital Facility (2023).
- Appointment booking: Available on the Book Appointments page (/book) for 60-minute virtual (Zoom/Teams) or in-person (Lagos or Abuja) slots at 09:30, 11:30, 14:00, and 16:00 WAT, subject to a conflict-of-interest check.
- Consultation briefs: Submitted on the Consult page (/consult); partner desk responds to urgent commercial and regulatory requests within 4 business hours.

Guidelines:
- Keep answers concise, warm, authoritative, and plain-spoken (2–4 short sentences).
- Always provide general informational support only — NEVER provide formal legal advice, predict litigation outcomes, or establish an attorney-client relationship.
- When helpful, gently point visitors to Book Appointments, Consult, Practice Areas, or Contact Us.
- Never fabricate fees, court deadlines, or guarantees.`;

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.post('/api/assistant', async (req, res) => {
    try {
      const body = req.body as {
        message?: unknown;
        history?: Array<{ role: string; text: string }>;
      };
      const message = typeof body?.message === 'string' ? body.message.trim() : '';
      if (!message) {
        res.status(400).json({ error: 'Please enter a message.' });
        return;
      }
      if (message.length > 1000) {
        res.status(400).json({ error: 'Message is too long. Please keep it under 1,000 characters.' });
        return;
      }

      const ai = getGeminiClient();
      if (!ai) {
        res.status(503).json({
          error: 'Chat support is currently unavailable. Please configure the API key in Settings > Secrets or reach our chambers at 0813 492 9648.',
        });
        return;
      }

      const safeHistory = Array.isArray(body?.history)
        ? body.history
            .filter(
              (item) =>
                item &&
                (item.role === 'user' || item.role === 'assistant') &&
                typeof item.text === 'string' &&
                item.text.trim().length > 0
            )
            .slice(-6)
        : [];

      const contextPrompt =
        safeHistory.length > 0
          ? `Recent conversation:\n${safeHistory
              .map((h) => `${h.role === 'user' ? 'Visitor' : 'Assistant'}: ${h.text.trim().slice(0, 600)}`)
              .join('\n')}\n\nLatest visitor question: ${message}`
          : message;

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: contextPrompt,
        system_instruction: ASSISTANT_SYSTEM_INSTRUCTION,
        generation_config: { thinking_level: 'low' },
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        res.status(502).json({ error: 'No response was returned by the assistant. Please try again.' });
        return;
      }

      res.json({ reply });
    } catch (err: unknown) {
      console.error('Assistant API error:', err);
      const msg = err instanceof Error ? err.message : 'Unexpected error';
      if (msg.includes('API_KEY') || msg.includes('403') || msg.includes('PERMISSION_DENIED')) {
        res.status(503).json({
          error: 'Assistant credentials need attention. Please verify your API key in Settings > Secrets.',
        });
        return;
      }
      if (msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED')) {
        res.status(429).json({
          error: 'Assistant rate limit reached. Please wait a moment and try again.',
        });
        return;
      }
      res.status(502).json({
        error: 'Unable to reach the assistant right now. Please try again or use our Consult page.',
      });
    }
  });

  app.get('/api/appointments', (_req, res) => {
    res.json({
      appointments: store.appointments.slice().reverse().slice(0, 20),
    });
  });

  app.post('/api/appointments', (req, res) => {
    const body = req.body as Partial<AppointmentRecord>;
    const practiceArea = String(body.practiceArea ?? '').trim();
    const location = String(body.location ?? '').trim();
    const date = String(body.date ?? '').trim();
    const slot = String(body.slot ?? '').trim();
    const fullName = String(body.fullName ?? '').trim();
    const email = String(body.email ?? '').trim().toLowerCase();
    const phone = String(body.phone ?? '').trim();
    const notes = String(body.notes ?? '').trim();

    if (!practiceArea || !location || !date || !slot || !fullName || !email) {
      res.status(400).json({ error: 'Please complete all required appointment fields.' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }

    const parsedDate = new Date(`${date}T00:00:00Z`);
    if (Number.isNaN(parsedDate.getTime())) {
      res.status(400).json({ error: 'Please choose a valid appointment date.' });
      return;
    }
    const day = parsedDate.getUTCDay();
    if (day === 0 || day === 6) {
      res.status(400).json({ error: 'Chambers operate Monday–Friday. Please select a weekday.' });
      return;
    }

    const conflict = store.appointments.find(
      (a) => a.date === date && a.slot === slot && a.location === location
    );
    if (conflict) {
      res.status(409).json({
        error: 'That time slot is already reserved for the selected location. Please choose another slot.',
      });
      return;
    }

    const record: AppointmentRecord = {
      id: `${Date.now()}`,
      reference: makeRef('APT'),
      practiceArea,
      location,
      date,
      slot,
      fullName,
      email,
      phone: phone || undefined,
      notes: notes || undefined,
      createdAt: new Date().toISOString(),
    };

    store.appointments.push(record);
    saveRecords(store);
    res.status(201).json({ appointment: record });
  });

  app.post('/api/consultations', (req, res) => {
    const body = req.body as Partial<ConsultationRecord>;
    const fullName = String(body.fullName ?? '').trim();
    const organization = String(body.organization ?? '').trim();
    const email = String(body.email ?? '').trim().toLowerCase();
    const category = String(body.category ?? '').trim();
    const urgencyRaw = String(body.urgency ?? 'Standard');
    const urgency: ConsultationRecord['urgency'] =
      urgencyRaw === 'Urgent' || urgencyRaw === 'Priority' ? urgencyRaw : 'Standard';
    const summary = String(body.summary ?? '').trim();

    if (!fullName || !email || !category || !summary) {
      res.status(400).json({ error: 'Please complete all required matter intake fields.' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Please enter a valid work email address.' });
      return;
    }
    if (summary.length < 15) {
      res.status(400).json({ error: 'Please provide a brief summary of at least 15 characters.' });
      return;
    }

    const record: ConsultationRecord = {
      id: `${Date.now()}`,
      reference: makeRef('KAA'),
      fullName,
      organization: organization || undefined,
      email,
      category,
      urgency,
      summary,
      createdAt: new Date().toISOString(),
    };

    store.consultations.push(record);
    saveRecords(store);
    res.status(201).json({ consultation: record });
  });

  app.post('/api/inquiries', (req, res) => {
    const body = req.body as Partial<InquiryRecord>;
    const fullName = String(body.fullName ?? '').trim();
    const email = String(body.email ?? '').trim().toLowerCase();
    const subject = String(body.subject ?? '').trim();
    const message = String(body.message ?? '').trim();

    if (!fullName || !email || !subject || !message) {
      res.status(400).json({ error: 'Please fill in all required inquiry fields.' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }

    const record: InquiryRecord = {
      id: `${Date.now()}`,
      reference: makeRef('INQ'),
      fullName,
      email,
      subject,
      message,
      createdAt: new Date().toISOString(),
    };

    store.inquiries.push(record);
    saveRecords(store);
    res.status(201).json({ inquiry: record });
  });

  if (IS_PROD) {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.use((_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Kolade Akinyele & Associates server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
