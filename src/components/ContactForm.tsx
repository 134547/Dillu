import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { personalInfo } from '../data/personalInfo';

interface FormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

export function ContactForm() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [fallbackMailto, setFallbackMailto] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const accessKey =
    (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined)?.trim() ||
    personalInfo.contact.web3formsAccessKey;

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!fullName.trim()) {
      next.fullName = 'Please enter your full name.';
    }
    if (!email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!subject.trim()) {
      next.subject = 'Please enter a subject.';
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = 'Please write a message of at least 10 characters.';
    }
    return next;
  };

  const buildMailto = () => {
    const encodedSubject = encodeURIComponent(subject.trim());
    const encodedBody = encodeURIComponent(
      `Name: ${fullName.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    return `mailto:${personalInfo.contact.email}?subject=${encodedSubject}&body=${encodedBody}`;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const mailtoHref = buildMailto();
    setFallbackMailto(mailtoHref);

    if (!accessKey) {
      window.location.href = mailtoHref;
      return;
    }

    setSubmitState('submitting');
    setFeedbackMessage('');

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: fullName.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
          from_name: `${personalInfo.name} Portfolio`,
          botcheck: botcheck ? 'true' : '',
        }),
      });

      const result = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (response.ok && result.success) {
        setSubmitState('success');
        setFeedbackMessage(
          'Your message has been sent successfully. Thank you for reaching out!'
        );
        setFullName('');
        setEmail('');
        setSubject('');
        setMessage('');
        setBotcheck(false);
        setFallbackMailto(null);
      } else {
        setSubmitState('error');
        setFeedbackMessage(
          result.message ||
            'Could not send the message right now. Please try again or use your email app below.'
        );
      }
    } catch {
      setSubmitState('error');
      setFeedbackMessage(
        'Network error while sending your message. Please try again or open your email app below.'
      );
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const inputClass = (hasError: boolean) =>
    `w-full rounded-lg border bg-[#030705]/80 px-4 py-3 text-base sm:text-sm text-[#F8FAFC] placeholder:text-slate-500 transition-colors focus:outline-none disabled:opacity-60 ${
      hasError
        ? 'border-rose-500/80 focus:border-rose-400'
        : 'border-emerald-900/45 focus:border-[#10B981]'
    }`;

  const isSubmitting = submitState === 'submitting';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Hidden honeypot field for spam protection */}
      <input
        type="checkbox"
        name="botcheck"
        checked={botcheck}
        onChange={(e) => setBotcheck(e.target.checked)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-2 block text-sm font-medium text-[#F8FAFC]"
          >
            Full Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            disabled={isSubmitting}
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
              if (submitState !== 'idle') setSubmitState('idle');
            }}
            placeholder="Your name"
            className={inputClass(Boolean(errors.fullName))}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'error-name' : undefined}
          />
          {errors.fullName && (
            <p id="error-name" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-2 block text-sm font-medium text-[#F8FAFC]"
          >
            Email Address
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            disabled={isSubmitting}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              if (submitState !== 'idle') setSubmitState('idle');
            }}
            placeholder="you@example.com"
            className={inputClass(Boolean(errors.email))}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'error-email' : undefined}
          />
          {errors.email && (
            <p id="error-email" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="mb-2 block text-sm font-medium text-[#F8FAFC]"
        >
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          disabled={isSubmitting}
          value={subject}
          onChange={(e) => {
            setSubject(e.target.value);
            if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
            if (submitState !== 'idle') setSubmitState('idle');
          }}
          placeholder="What would you like to discuss?"
          className={inputClass(Boolean(errors.subject))}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? 'error-subject' : undefined}
        />
        {errors.subject && (
          <p id="error-subject" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            <span>{errors.subject}</span>
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-2 block text-sm font-medium text-[#F8FAFC]"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          disabled={isSubmitting}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
            if (submitState !== 'idle') setSubmitState('idle');
          }}
          placeholder="Write your message here..."
          className={inputClass(Boolean(errors.message))}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'error-message' : undefined}
        />
        {errors.message && (
          <p id="error-message" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            <span>{errors.message}</span>
          </p>
        )}
      </div>

      <p className="text-xs leading-relaxed text-[#94A3B8]">
        Messages submitted here are delivered directly via Web3Forms to{' '}
        <span className="text-[#F8FAFC]">{personalInfo.contact.email}</span>.
      </p>

      <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 pt-1">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#10B981] px-6 py-3 text-sm font-semibold text-[#021208] hover:bg-[#34D399] disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>Send Message</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-emerald-800/55 px-4 py-3 text-sm font-medium text-[#F8FAFC] hover:bg-emerald-950/60 transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-[#34D399]" />
              <span>Email Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              <span>Copy Email Address</span>
            </>
          )}
        </button>
      </div>

      {submitState === 'success' && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-emerald-500/40 bg-emerald-950/30 p-4 text-sm text-emerald-200"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
          <div>
            <p className="font-medium text-[#F8FAFC]">Message Sent</p>
            <p className="mt-1 text-xs leading-relaxed text-emerald-200/90">
              {feedbackMessage}
            </p>
          </div>
        </div>
      )}

      {submitState === 'error' && (
        <div
          role="alert"
          className="rounded-xl border border-rose-500/40 bg-rose-950/30 p-4 text-sm text-rose-200"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
            <div>
              <p className="font-medium text-[#F8FAFC]">Unable to send message</p>
              <p className="mt-1 text-xs leading-relaxed text-rose-200/90">
                {feedbackMessage}
              </p>
              {fallbackMailto && (
                <a
                  href={fallbackMailto}
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#34D399] hover:underline"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Open in Email App Instead</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
