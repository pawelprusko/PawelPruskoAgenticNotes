import { Check, Copy } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { SITE_CONFIG } from '../config/site';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY = '8e33ab9f-9031-431e-8de9-f6a5c92aad96';
const REQUEST_TIMEOUT_MS = 12000;

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honey, setHoney] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [copied, setCopied] = useState(false);

  const isSubmitting = submitState === 'submitting';

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) next.name = 'Please enter your name.';
    if (!email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!message.trim()) next.message = 'Please enter a message.';
    return next;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Honeypot check: silently stop if a bot filled the hidden field.
    if (honey.trim() !== '') {
      return;
    }

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    setSubmitState('submitting');

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          subject: `Agentic Notes: Note from ${trimmedName}`,
          from_name: 'Agentic Notes',
        }),
        signal: controller.signal,
      });

      const contentType = response.headers.get('content-type') ?? '';
      let data: { success?: unknown } | null = null;

      if (contentType.toLowerCase().includes('application/json')) {
        try {
          data = await response.json();
        } catch {
          data = null;
        }
      }

      if (response.ok && data !== null && data.success === true) {
        setName('');
        setEmail('');
        setMessage('');
        setHoney('');
        setSubmitState('success');
      } else {
        setSubmitState('error');
      }
    } catch {
      setSubmitState('error');
    } finally {
      window.clearTimeout(timeoutId);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.contactEmail);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = SITE_CONFIG.contactEmail;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-section-heading"
      className="scroll-mt-20 border-t border-[#E5E5E5] py-14 sm:py-20"
    >
      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#737373]">
        03 / CONTACT
      </p>

      <h2
        id="contact-section-heading"
        className="mt-6 text-2xl font-semibold tracking-[-0.02em] text-[#0A0A0A] sm:text-[30px]"
      >
        Get in touch
      </h2>

      <p className="mt-3 max-w-[60ch] text-[16px] leading-relaxed text-[#525252]">
        Questions about an essay, Agentic UX architecture, or collaboration? Send a note below.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-10 space-y-6">
        {/* Visually hidden honeypot field for spam protection */}
        <input
          type="text"
          name="botcheck"
          value={honey}
          onChange={(event) => setHoney(event.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="sr-only"
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#525252]"
            >
              Name *
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              disabled={isSubmitting}
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
              className="mt-2 block w-full rounded-none border border-[#E5E5E5] bg-white px-4 py-3 text-[15px] text-[#0A0A0A] placeholder:text-[#A3A3A3] transition-colors duration-150 focus:border-[#0A0A0A] focus:outline-none focus:ring-1 focus:ring-[#0A0A0A] disabled:cursor-not-allowed disabled:opacity-60"
              placeholder="Your name"
            />
            {errors.name && (
              <p id="contact-name-error" className="mt-2 text-xs text-[#0A0A0A]">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#525252]"
            >
              Email *
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              disabled={isSubmitting}
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
              className="mt-2 block w-full rounded-none border border-[#E5E5E5] bg-white px-4 py-3 text-[15px] text-[#0A0A0A] placeholder:text-[#A3A3A3] transition-colors duration-150 focus:border-[#0A0A0A] focus:outline-none focus:ring-1 focus:ring-[#0A0A0A] disabled:cursor-not-allowed disabled:opacity-60"
              placeholder="you@example.com"
            />
            {errors.email && (
              <p id="contact-email-error" className="mt-2 text-xs text-[#0A0A0A]">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#525252]"
          >
            Message *
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            disabled={isSubmitting}
            value={message}
            onChange={(event) => {
              setMessage(event.target.value);
              if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
            }}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'contact-message-error' : undefined}
            className="mt-2 block w-full resize-y rounded-none border border-[#E5E5E5] bg-white px-4 py-3 text-[15px] leading-relaxed text-[#0A0A0A] placeholder:text-[#A3A3A3] transition-colors duration-150 focus:border-[#0A0A0A] focus:outline-none focus:ring-1 focus:ring-[#0A0A0A] disabled:cursor-not-allowed disabled:opacity-60"
            placeholder="Write your note..."
          />
          {errors.message && (
            <p id="contact-message-error" className="mt-2 text-xs text-[#0A0A0A]">
              {errors.message}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-5 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-none bg-[#0A0A0A] px-7 py-3 text-sm font-medium text-white transition-opacity duration-150 hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap"
          >
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </button>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#525252]">
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="underline decoration-[#D4D4D4] underline-offset-4 transition-colors duration-150 hover:text-[#0A0A0A] hover:decoration-[#0A0A0A]"
            >
              {SITE_CONFIG.contactEmail}
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#737373] transition-colors duration-150 hover:text-[#0A0A0A] whitespace-nowrap"
              aria-live="polite"
            >
              {copied ? (
                <>
                  <Check aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>Copy email</span>
                </>
              )}
            </button>
          </div>
        </div>

        {submitState === 'success' && (
          <div
            role="status"
            aria-live="polite"
            className="border border-[#E5E5E5] bg-[#F7F7F7] px-5 py-4 text-sm leading-relaxed text-[#525252]"
          >
            <p className="font-medium text-[#0A0A0A]">Message sent.</p>
            <p className="mt-1">Thanks for reaching out. I will get back to you soon.</p>
          </div>
        )}

        {submitState === 'error' && (
          <div
            role="alert"
            className="border border-[#E5E5E5] bg-[#F7F7F7] px-5 py-4 text-sm leading-relaxed text-[#0A0A0A]"
          >
            <p className="font-medium">Could not send your message.</p>
            <p className="mt-1 text-[#525252]">
              Please try again or email {SITE_CONFIG.contactEmail} directly.
            </p>
          </div>
        )}
      </form>
    </section>
  );
}
