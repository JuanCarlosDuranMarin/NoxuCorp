import express from 'express';
import type { Request, Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface ContactInquiry {
  id: string;
  email: string;
  subject: string;
  projectType: string;
  message: string;
  createdAt: string;
}

const recentInquiries: ContactInquiry[] = [];

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT || 3000);
  const isProd = process.env.NODE_ENV === 'production';

  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, company: 'Noxus Corp' });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const { email, subject, projectType, message } = req.body ?? {};

    if (
      typeof email !== 'string' ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      res.status(400).json({
        ok: false,
        error: 'Ingresa un correo electrónico válido para responder tu cotización.',
      });
      return;
    }

    if (typeof subject !== 'string' || subject.trim().length < 3) {
      res.status(400).json({
        ok: false,
        error: 'Ingresa un asunto descriptivo de al menos 3 caracteres.',
      });
      return;
    }

    if (typeof message !== 'string' || message.trim().length < 10) {
      res.status(400).json({
        ok: false,
        error: 'Cuéntanos un poco más sobre tu idea o necesidad (mínimo 10 caracteres).',
      });
      return;
    }

    const cleanEmail = email.trim();
    const cleanSubject = subject.trim();
    const cleanType =
      typeof projectType === 'string' && projectType.trim()
        ? projectType.trim()
        : 'Desarrollo personalizado';
    const cleanMessage = message.trim();

    const inquiry: ContactInquiry = {
      id: `NX-${Date.now().toString(36).toUpperCase()}`,
      email: cleanEmail,
      subject: cleanSubject,
      projectType: cleanType,
      message: cleanMessage,
      createdAt: new Date().toISOString(),
    };

    recentInquiries.unshift(inquiry);
    if (recentInquiries.length > 100) {
      recentInquiries.pop();
    }

    const targetEmail = 'juanduranmarin25@gmail.com';
    const mailBody = [
      `Solicitud de cotización para Noxus Corp`,
      `Referencia: ${inquiry.id}`,
      `Correo del interesado: ${cleanEmail}`,
      `Tipo de proyecto: ${cleanType}`,
      ``,
      `Mensaje:`,
      cleanMessage,
    ].join('\n');

    const mailtoUrl = `mailto:${targetEmail}?subject=${encodeURIComponent(
      `[Noxus Corp] ${cleanSubject}`
    )}&body=${encodeURIComponent(mailBody)}`;

    const resendKey = process.env.RESEND_API_KEY;
    let emailDispatched = false;

    if (resendKey) {
      try {
        const resendRes = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: process.env.RESEND_FROM_EMAIL || 'Noxus Corp <onboarding@resend.dev>',
            to: [targetEmail],
            reply_to: cleanEmail,
            subject: `[Noxus Corp] ${cleanSubject}`,
            text: mailBody,
          }),
        });
        emailDispatched = resendRes.ok;
      } catch {
        emailDispatched = false;
      }
    }

    res.json({
      ok: true,
      id: inquiry.id,
      targetEmail,
      emailDispatched,
      mailtoUrl,
      createdAt: inquiry.createdAt,
    });
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Noxus Corp server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
