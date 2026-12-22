import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
} from 'lucide-react';
import {
  BUDGET_OPTIONS,
  SERVICE_OPTIONS,
  STUDIO_CONTACT,
} from '../data/siteContent';

export interface EnquiryPrefill {
  service?: string;
  budget?: string;
  message?: string;
  label?: string;
  token: number;
}

interface ContactSectionProps {
  prefill: EnquiryPrefill | null;
}

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  budget?: string;
  message?: string;
}

export function ContactSection({ prefill }: ContactSectionProps) {
  const nameInputRef = useRef<HTMLInputElement>(null);
  const inFlightRef = useRef(false);
  const lastSubmittedRef = useRef<{ signature: string; at: number } | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('');
  const [budget, setBudget] = useState('');
  const [message, setMessage] = useState('');
  const [prefillBanner, setPrefillBanner] = useState<string | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitState>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    if (!prefill) return;
    if (prefill.service) setService(prefill.service);
    if (prefill.budget) setBudget(prefill.budget);
    if (prefill.message) setMessage(prefill.message);
    setPrefillBanner(prefill.label ?? null);
    setStatus('idle');
    setStatusMessage('');
    setErrors({});

    const timer = window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 450);
    return () => window.clearTimeout(timer);
  }, [prefill]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 7) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!service.trim()) {
      next.service = 'Please choose a required service.';
    }
    if (!budget.trim()) {
      next.budget = 'Please select an estimated budget.';
    }
    if (message.trim().length < 10) {
      next.message =
        'Please share a short project description (at least 10 characters).';
    }
    return next;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `New project enquiry — ${service || 'TANTRAX'}`,
    );
    const body = encodeURIComponent(
      `Customer Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nService Required: ${service}\nBudget: ${budget}\n\nProject Description:\n${message}`,
    );
    return `mailto:${STUDIO_CONTACT.email}?subject=${subject}&body=${body}`;
  };

  const buildWhatsAppHref = () => {
    const lines = [
      'Hi TANTRAX, I would like to enquire about a project.',
      name.trim() ? `Name: ${name.trim()}` : null,
      email.trim() ? `Email: ${email.trim()}` : null,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      service.trim() ? `Service: ${service.trim()}` : null,
      budget.trim() ? `Budget: ${budget.trim()}` : null,
      message.trim() ? `Project details: ${message.trim()}` : null,
    ].filter(Boolean);
    return `${STUDIO_CONTACT.whatsappUrl}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (inFlightRef.current) return;

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatus('idle');
      return;
    }

    const payload = {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      service: service.trim(),
      budget: budget.trim(),
      message: message.trim(),
    };
    const signature = JSON.stringify(payload);
    const now = Date.now();

    if (
      lastSubmittedRef.current &&
      lastSubmittedRef.current.signature === signature &&
      now - lastSubmittedRef.current.at < 60_000
    ) {
      setStatus('error');
      setStatusMessage(
        'This exact enquiry was just submitted. Please wait a moment before sending again.',
      );
      return;
    }

    inFlightRef.current = true;
    setStatus('submitting');
    setStatusMessage('Sending your enquiry…');

    try {
      const response = await fetch(STUDIO_CONTACT.formSubmitEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `New project enquiry — ${payload.service} (${payload.budget})`,
          _template: 'table',
          ...payload,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || data?.success === 'false' || data?.success === false) {
        const msg =
          typeof data?.message === 'string' && data.message.trim()
            ? data.message
            : 'FormSubmit could not confirm delivery yet. If this is the first live submission, please check contacttantraxtech@gmail.com for the FormSubmit activation email and retry.';
        setStatus('error');
        setStatusMessage(msg);
        return;
      }

      lastSubmittedRef.current = { signature, at: Date.now() };
      setStatus('success');
      setStatusMessage(
        'Enquiry submitted to contacttantraxtech@gmail.com. If this is your first FormSubmit request, open the activation email in that inbox to complete setup.',
      );
      setPrefillBanner(null);
      setName('');
      setEmail('');
      setPhone('');
      setService('');
      setBudget('');
      setMessage('');
    } catch {
      setStatus('error');
      setStatusMessage(
        'Could not reach the email delivery service right now. Please send your enquiry using Email or WhatsApp below.',
      );
    } finally {
      inFlightRef.current = false;
    }
  };

  return (
    <section id="contact" className="bg-mist py-20 md:py-28">
      <div className="mx-auto grid max-w-[1160px] grid-cols-1 gap-12 px-6 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
        {/* Left: Direct contact info */}
        <div className="flex flex-col justify-between">
          <div>
            <p className="text-[12px] font-medium tracking-[0.04em] text-ink-muted">
              06 — Contact us
            </p>

            <h2 className="mt-6 font-display text-[clamp(2.3rem,4.6vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.045em] text-ink">
              Let&apos;s make your next idea{' '}
              <span className="text-cobalt">happen.</span>
            </h2>

            <p className="mt-5 max-w-[40ch] text-[15px] leading-[1.65] text-ink-muted">
              Share your requirements, budget range and timeline. Every enquiry
              goes directly to the TANTRAX inbox.
            </p>

            <div className="mt-9 flex flex-col gap-3.5 border-t border-ink/15 pt-7">
              <a
                href={`mailto:${STUDIO_CONTACT.email}`}
                className="inline-flex min-h-[36px] w-fit items-center gap-2 text-[14px] font-semibold text-ink transition-colors hover:text-cobalt focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt"
              >
                {STUDIO_CONTACT.email}
                <ArrowUpRight className="h-4 w-4 text-cobalt" aria-hidden="true" />
              </a>

              <a
                href={buildWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] w-fit items-center gap-2 text-[14px] font-semibold text-ink tabular-nums transition-colors hover:text-whatsapp focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt"
              >
                WhatsApp: {STUDIO_CONTACT.whatsappDisplay}
                <ArrowUpRight className="h-4 w-4 text-whatsapp" aria-hidden="true" />
              </a>

              <a
                href={STUDIO_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] w-fit items-center gap-2 text-[14px] font-semibold text-ink transition-colors hover:text-ember focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt"
              >
                Instagram: {STUDIO_CONTACT.instagramHandle}
                <ArrowUpRight className="h-4 w-4 text-ember" aria-hidden="true" />
              </a>
            </div>
          </div>

          <p className="mt-10 max-w-[42ch] text-[12px] leading-[1.6] text-ink-muted">
            Direct enquiries go straight to owners P. Praveen and Arief for a
            prompt, practical response.
          </p>
        </div>

        {/* Right: Validated FormSubmit form */}
        <form
          id="enquiryForm"
          noValidate
          onSubmit={handleSubmit}
          className="bg-canvas p-6 sm:p-9"
        >
          {prefillBanner && (
            <div className="mb-5 flex items-center justify-between gap-3 border-b border-cobalt/30 pb-3 text-[12px] text-ink">
              <span>
                Selected:{' '}
                <strong className="font-semibold">{prefillBanner}</strong>
              </span>
              <button
                type="button"
                onClick={() => setPrefillBanner(null)}
                className="text-ink-muted underline underline-offset-2 hover:text-ink"
              >
                Clear
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4">
            <div>
              <label
                htmlFor="enquiry-name"
                className="block text-[12px] font-semibold text-ink"
              >
                Customer Name <span className="text-ember">*</span>
              </label>
              <input
                ref={nameInputRef}
                id="enquiry-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                placeholder="Enter your full name"
                aria-invalid={Boolean(errors.name)}
                className="mt-1.5 w-full border border-line-strong bg-transparent px-3.5 py-3 text-[14px] text-ink placeholder:text-ink-muted/70 focus:border-cobalt focus:outline-none"
              />
              {errors.name && (
                <p className="mt-1 text-[12px] text-[#b42318]">{errors.name}</p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="enquiry-email"
                  className="block text-[12px] font-semibold text-ink"
                >
                  Email Address <span className="text-ember">*</span>
                </label>
                <input
                  id="enquiry-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className="mt-1.5 w-full border border-line-strong bg-transparent px-3.5 py-3 text-[14px] text-ink placeholder:text-ink-muted/70 focus:border-cobalt focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1 text-[12px] text-[#b42318]">{errors.email}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="enquiry-phone"
                  className="block text-[12px] font-semibold text-ink"
                >
                  Phone Number <span className="text-ember">*</span>
                </label>
                <input
                  id="enquiry-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                  }}
                  placeholder="+91"
                  aria-invalid={Boolean(errors.phone)}
                  className="mt-1.5 w-full border border-line-strong bg-transparent px-3.5 py-3 text-[14px] text-ink placeholder:text-ink-muted/70 focus:border-cobalt focus:outline-none"
                />
                {errors.phone && (
                  <p className="mt-1 text-[12px] text-[#b42318]">{errors.phone}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="serviceSelect"
                  className="block text-[12px] font-semibold text-ink"
                >
                  Service Required <span className="text-ember">*</span>
                </label>
                <select
                  id="serviceSelect"
                  name="service"
                  required
                  value={service}
                  onChange={(e) => {
                    setService(e.target.value);
                    if (errors.service) setErrors((prev) => ({ ...prev, service: undefined }));
                  }}
                  aria-invalid={Boolean(errors.service)}
                  className="mt-1.5 w-full border border-line-strong bg-canvas px-3.5 py-3 text-[14px] text-ink focus:border-cobalt focus:outline-none"
                >
                  <option value="">Choose a service</option>
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <p className="mt-1 text-[12px] text-[#b42318]">{errors.service}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="budgetSelect"
                  className="block text-[12px] font-semibold text-ink"
                >
                  Budget <span className="text-ember">*</span>
                </label>
                <select
                  id="budgetSelect"
                  name="budget"
                  required
                  value={budget}
                  onChange={(e) => {
                    setBudget(e.target.value);
                    if (errors.budget) setErrors((prev) => ({ ...prev, budget: undefined }));
                  }}
                  aria-invalid={Boolean(errors.budget)}
                  className="mt-1.5 w-full border border-line-strong bg-canvas px-3.5 py-3 text-[14px] text-ink focus:border-cobalt focus:outline-none"
                >
                  <option value="">Select budget range</option>
                  {BUDGET_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.budget && (
                  <p className="mt-1 text-[12px] text-[#b42318]">{errors.budget}</p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="enquiry-message"
                className="block text-[12px] font-semibold text-ink"
              >
                Project Description <span className="text-ember">*</span>
              </label>
              <textarea
                id="enquiry-message"
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                placeholder="Tell us about your business, goals and what you have in mind..."
                aria-invalid={Boolean(errors.message)}
                className="mt-1.5 w-full resize-y border border-line-strong bg-transparent px-3.5 py-3 text-[14px] text-ink placeholder:text-ink-muted/70 focus:border-cobalt focus:outline-none"
              />
              {errors.message && (
                <p className="mt-1 text-[12px] text-[#b42318]">{errors.message}</p>
              )}
            </div>

            <div className="mt-1 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex min-h-[48px] w-full items-center justify-between bg-obsidian px-5 py-3.5 text-[13px] font-semibold text-white transition-colors duration-150 hover:bg-cobalt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt disabled:cursor-not-allowed disabled:opacity-70"
              >
                <span>
                  {status === 'submitting' ? 'Sending enquiry…' : 'Send Enquiry'}
                </span>
                {status === 'submitting' ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                )}
              </button>

              <a
                href={buildWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-between border border-whatsapp/45 bg-transparent px-5 py-3.5 text-[13px] font-semibold text-[#116f45] transition-colors duration-150 hover:bg-whatsapp hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp"
              >
                <span>WhatsApp Enquiry</span>
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {status === 'success' && (
              <div
                role="status"
                className="flex items-start gap-2.5 border border-[#168d58]/40 bg-[#168d58]/10 p-3.5 text-[13px] leading-relaxed text-[#0e5a38]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <p>{statusMessage}</p>
              </div>
            )}

            {status === 'error' && (
              <div
                role="alert"
                className="space-y-3 border border-[#b42318]/35 bg-[#b42318]/8 p-3.5 text-[13px] leading-relaxed text-[#7a1b13]"
              >
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <p>{statusMessage}</p>
                </div>
                <div className="flex flex-wrap gap-4 pl-6">
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-1.5 font-semibold text-ink underline underline-offset-4 hover:text-cobalt"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    Open in email app
                  </a>
                  <a
                    href={buildWhatsAppHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-ink underline underline-offset-4 hover:text-whatsapp"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    Send on WhatsApp
                  </a>
                </div>
              </div>
            )}

            {status === 'idle' && (
              <p className="text-[12px] text-ink-muted">
                Enquiries are sent to{' '}
                <span className="font-medium text-ink">
                  {STUDIO_CONTACT.email}
                </span>{' '}
                via FormSubmit.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
