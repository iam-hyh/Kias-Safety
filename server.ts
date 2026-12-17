import express from 'express';
import type { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface InspectionRequestRecord {
  referenceId: string;
  submittedAt: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  equipment?: string;
  quantity?: number;
  site?: string;
  notes?: string;
}

const submittedRequests: InspectionRequestRecord[] = [];
let sequenceCounter = 1041;

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/inspection-requests', (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const company = typeof body.company === 'string' ? body.company.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const service =
      typeof body.service === 'string' && body.service.trim()
        ? body.service.trim().slice(0, 120)
        : 'General Inspection Inquiry';
    const equipment =
      typeof body.equipment === 'string' ? body.equipment.trim().slice(0, 160) : '';
    const site = typeof body.site === 'string' ? body.site.trim().slice(0, 200) : '';
    const notes = typeof body.notes === 'string' ? body.notes.trim().slice(0, 1500) : '';
    const consent = body.consent === true;
    const rawQty = body.quantity;
    const quantity =
      typeof rawQty === 'number' && Number.isFinite(rawQty) && rawQty > 0
        ? Math.floor(rawQty)
        : undefined;

    if (!name || !company || !email || !phone || !consent) {
      res.status(400).json({
        error: 'Name, company, valid email, phone number, and consent are required.',
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: 'Please provide a valid work email address.' });
      return;
    }

    if (phone.replace(/\D/g, '').length < 7) {
      res.status(400).json({ error: 'Please provide a valid contact phone number.' });
      return;
    }

    sequenceCounter += 1;
    const referenceId =
      typeof body.referenceId === 'string' && /^KIAS-REQ-\d{4,6}$/.test(body.referenceId.trim())
        ? body.referenceId.trim()
        : `KIAS-REQ-${sequenceCounter}`;
    const submittedAt = new Date().toISOString();

    const record: InspectionRequestRecord = {
      referenceId,
      submittedAt,
      name: name.slice(0, 120),
      company: company.slice(0, 160),
      email: email.slice(0, 160),
      phone: phone.slice(0, 40),
      service,
      equipment,
      quantity,
      site,
      notes,
    };

    submittedRequests.push(record);
    if (submittedRequests.length > 500) {
      submittedRequests.shift();
    }

    res.status(201).json({
      referenceId: record.referenceId,
      submittedAt: record.submittedAt,
    });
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
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`KIAS Safety Consultancy server running on port ${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
