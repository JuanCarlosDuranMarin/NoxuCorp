import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { Check, Lock, Send } from 'lucide-react';

interface ContactPrefill {
  projectType: string;
  subject: string;
  nonce: number;
}

interface ContactSectionProps {
  prefill?: ContactPrefill | null;
}

interface SubmitSuccess {
  id: string;
  targetEmail: string;
}

interface ContactApiResponse {
  ok: boolean;
  error?: string;
  id?: string;
  targetEmail?: string;
}

function isContactApiResponse(value: unknown): value is ContactApiResponse {
  if (typeof value !== 'object' || value === null) return false;

  const response = value as Record<string, unknown>;
  return (
    typeof response.ok === 'boolean' &&
    (response.error === undefined || typeof response.error === 'string') &&
    (response.id === undefined || typeof response.id === 'string') &&
    (response.targetEmail === undefined ||
      typeof response.targetEmail === 'string')
  );
}

export function ContactSection({ prefill }: ContactSectionProps) {
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('Aplicación Móvil');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<SubmitSuccess | null>(null);

  const ownerEmail = 'juanduranmarin25@gmail.com';

  useEffect(() => {
    if (prefill) {
      if (prefill.projectType) setProjectType(prefill.projectType);
      if (prefill.subject) setSubject(prefill.subject);
    }
  }, [prefill]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Por favor ingresa un correo electrónico válido.');
      return;
    }
    if (subject.trim().length < 3) {
      setErrorMsg('Por favor escribe un asunto breve para identificar tu idea.');
      return;
    }
    if (message.trim().length < 10) {
      setErrorMsg(
        'Cuéntanos un poco más en el mensaje (mínimo 10 caracteres) para poder cotizar.'
      );
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          projectType,
          subject: subject.trim(),
          message: message.trim(),
        }),
      });

      let responseData: unknown;
      try {
        responseData = await response.json();
      } catch {
        setErrorMsg('El servidor respondió de forma inesperada. Inténtalo nuevamente.');
        return;
      }

      if (!isContactApiResponse(responseData)) {
        setErrorMsg('El servidor respondió de forma inesperada. Inténtalo nuevamente.');
        return;
      }

      const data = responseData;
      if (!response.ok || !data.ok) {
        setErrorMsg(
          data.error || 'No se pudo procesar tu solicitud. Inténtalo nuevamente.'
        );
        return;
      }

      if (typeof data.id !== 'string' || typeof data.targetEmail !== 'string') {
        setErrorMsg('El servidor respondió de forma inesperada. Inténtalo nuevamente.');
        return;
      }

      setSuccessData({
        id: data.id,
        targetEmail: data.targetEmail,
      });
    } catch {
      setErrorMsg(
        'Ocurrió un error de conexión al enviar tu solicitud. Intenta nuevamente.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSuccessData(null);
    setSubject('');
    setMessage('');
    setErrorMsg(null);
  };

  return (
    <section
      id="contacto"
      className="min-h-[100svh] px-[5.5vw] pt-[130px] pb-[80px] max-[760px]:px-[6vw] max-[760px]:pt-[120px]"
    >
      <div className="mx-auto w-full max-w-[780px]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8"
        >
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#171714] text-balance sm:text-4xl">
            Contactos y cotizaciones
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#171714]/85">
            Cuéntanos tu idea por correo mediante este formulario. Evaluaremos tu proyecto para
            entregarte una cotización personalizada, asegurando la protección y desarrollo a
            medida de tu software.
          </p>
        </motion.div>

        {/* Solo el formulario de cotización por correo */}
        <div className="rounded-2xl border border-[#171714]/20 bg-[#171714] p-6 text-[#fffef9] shadow-lg sm:p-8">
          {successData ? (
            <div className="py-4">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#fab327] text-[#171714]">
                <Check className="h-6 w-6" />
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold text-white">
                Solicitud enviada a NOXUCORP
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                Tu consulta con asunto <strong className="text-white">“{subject}”</strong> fue
                enviada a{' '}
                <strong className="font-mono text-[#fab327]">
                  {successData.targetEmail}
                </strong>{' '}
                con referencia{' '}
                <span className="font-mono text-white tabular-nums">
                  {successData.id}
                </span>
                .
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="cursor-pointer rounded-xl border border-white/20 px-4 py-3 text-xs font-semibold text-white hover:bg-white/10 whitespace-nowrap"
                >
                  Enviar otra consulta
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="border-b border-white/10 pb-4">
                <h2 className="font-display text-xl font-bold text-white">
                  Formulario de cotización
                </h2>
                <p className="mt-1 text-xs text-neutral-400">
                  Se enviará a: <span className="font-mono text-[#fab327]">{ownerEmail}</span>
                </p>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-400/40 bg-red-950/60 px-4 py-3 text-xs font-medium text-red-200"
                >
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold text-neutral-200"
                  >
                    Tu correo electrónico
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nombre@correo.com"
                    className="w-full rounded-xl border border-white/15 bg-[#1f1f1b] px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:border-[#fab327] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-type"
                    className="mb-1.5 block text-xs font-semibold text-neutral-200"
                  >
                    Tipo de software
                  </label>
                  <select
                    id="contact-type"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#1f1f1b] px-3.5 py-2.5 text-sm text-white focus:border-[#fab327] focus:outline-none"
                  >
                    <option value="Aplicación Móvil">Aplicación Móvil</option>
                    <option value="Programa para Ordenador">
                      Programa para Ordenador
                    </option>
                    <option value="Idea Personalizada">
                      Idea Personalizada / Asesoría
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-semibold text-neutral-200"
                >
                  Asunto
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Ej: Cotización para app o programa a medida"
                  className="w-full rounded-xl border border-white/15 bg-[#1f1f1b] px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:border-[#fab327] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold text-neutral-200"
                >
                  Mensaje y detalles de tu proyecto
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Cuéntanos qué necesitas resolver, si es para celular o computador y cómo imaginas tu proyecto..."
                  className="w-full rounded-xl border border-white/15 bg-[#1f1f1b] px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:border-[#fab327] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <span className="inline-flex items-center gap-1.5 text-xs text-neutral-400">
                  <Lock className="h-3.5 w-3.5 text-[#fab327]" />
                  Protección y desarrollo personalizado de tu idea
                </span>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#fab327] px-6 py-3 text-sm font-extrabold text-[#171714] transition-colors hover:bg-[#ffe66d] disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap shrink-0"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? 'Enviando solicitud...' : 'Enviar cotización'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
