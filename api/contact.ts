interface ApiRequest {
  method?: string;
  body: unknown;
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  json: (body: unknown) => void;
}

const TARGET_EMAIL = 'juanduranmarin25@gmail.com';

interface ContactInquiry {
  id: string;
  email: string;
  subject: string;
  projectType: string;
  message: string;
  createdAt: string;
}

interface ContactDeliveryConfig {
  apiKey?: string;
  fromEmail?: string;
}

interface ContactApiBody {
  ok: boolean;
  error?: string;
  id?: string;
  targetEmail?: string;
  emailDispatched?: boolean;
  createdAt?: string;
}

interface ContactApiResult {
  status: number;
  body: ContactApiBody;
}

export async function sendContactInquiry(
  body: unknown,
  config: ContactDeliveryConfig
): Promise<ContactApiResult> {
  if (typeof body !== 'object' || body === null) {
    return {
      status: 400,
      body: { ok: false, error: 'No se recibieron los datos de la cotización.' },
    };
  }

  const { email, subject, projectType, message } = body as Record<string, unknown>;

  if (
    typeof email !== 'string' ||
    email.trim().length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  ) {
    return {
      status: 400,
      body: {
        ok: false,
        error: 'Ingresa un correo electrónico válido para responder tu cotización.',
      },
    };
  }

  if (
    typeof subject !== 'string' ||
    subject.trim().length < 3 ||
    subject.trim().length > 160 ||
    /[\r\n]/.test(subject)
  ) {
    return {
      status: 400,
      body: {
        ok: false,
        error: 'Ingresa un asunto descriptivo de entre 3 y 160 caracteres.',
      },
    };
  }

  if (
    typeof message !== 'string' ||
    message.trim().length < 10 ||
    message.trim().length > 5000
  ) {
    return {
      status: 400,
      body: {
        ok: false,
        error: 'El mensaje debe tener entre 10 y 5000 caracteres.',
      },
    };
  }

  if (
    projectType !== undefined &&
    (typeof projectType !== 'string' || projectType.trim().length > 80)
  ) {
    return {
      status: 400,
      body: { ok: false, error: 'El tipo de proyecto no es válido.' },
    };
  }

  const apiKey = config.apiKey?.trim();
  if (!apiKey) {
    return {
      status: 503,
      body: {
        ok: false,
        error:
          'El envío de cotizaciones aún no está configurado. Inténtalo más tarde.',
      },
    };
  }

  const inquiry: ContactInquiry = {
    id: `NX-${Date.now().toString(36).toUpperCase()}`,
    email: email.trim(),
    subject: subject.trim(),
    projectType:
      typeof projectType === 'string' && projectType.trim()
        ? projectType.trim()
        : 'Desarrollo personalizado',
    message: message.trim(),
    createdAt: new Date().toISOString(),
  };
  const mailBody = [
    'Solicitud de cotización para Noxus Corp',
    `Referencia: ${inquiry.id}`,
    `Correo del interesado: ${inquiry.email}`,
    `Tipo de proyecto: ${inquiry.projectType}`,
    '',
    'Mensaje:',
    inquiry.message,
  ].join('\n');

  let resendResponse: Response;
  try {
    resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: config.fromEmail?.trim() || 'Noxus Corp <onboarding@resend.dev>',
        to: [TARGET_EMAIL],
        reply_to: inquiry.email,
        subject: `[Noxus Corp] ${inquiry.subject}`,
        text: mailBody,
      }),
    });
  } catch (error) {
    console.error('Contact email delivery request failed:', error);
    return {
      status: 502,
      body: {
        ok: false,
        error: 'No se pudo conectar con el servicio de correo. Inténtalo más tarde.',
      },
    };
  }

  if (!resendResponse.ok) {
    const providerError = await resendResponse.text();
    console.error(
      `Contact email delivery was rejected (${resendResponse.status}):`,
      providerError
    );
    return {
      status: 502,
      body: {
        ok: false,
        error:
          'No se pudo enviar la cotización. Revisa la configuración del servicio de correo e inténtalo más tarde.',
      },
    };
  }

  return {
    status: 200,
    body: {
      ok: true,
      id: inquiry.id,
      targetEmail: TARGET_EMAIL,
      emailDispatched: true,
      createdAt: inquiry.createdAt,
    },
  };
}

export default async function handler(
  req: ApiRequest,
  res: ApiResponse
): Promise<void> {
  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Método no permitido.' });
    return;
  }

  const result = await sendContactInquiry(req.body, {
    apiKey: process.env.RESEND_API_KEY,
    fromEmail: process.env.RESEND_FROM_EMAIL,
  });

  res.status(result.status).json(result.body);
}
