import { useState, type SubmitEvent } from 'react';
import { Icon } from './Icon';
import { CheckCircleIcon, AlertCircleIcon, SendIcon } from '../icons';
import type { Locale } from '../../i18n/utils';

export interface ContactFormProps {
  locale: Locale;
  labels: {
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    honeypotLabel: string;
    submit: string;
    submitting: string;
    successTitle: string;
    successFallbackNote: string;
    successDeliveredNote: string;
    sendAnother: string;
    errorGeneric: string;
    validation: {
      nameRequired: string;
      emailInvalid: string;
      subjectRequired: string;
      messageRequired: string;
    };
  };
}

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm({ locale, labels }: ContactFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [delivered, setDelivered] = useState(false);
  const [serverError, setServerError] = useState('');

  const clearFieldError = (field: keyof FieldErrors) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (name.trim().length < 2) next.name = labels.validation.nameRequired;
    if (!EMAIL_RE.test(email.trim())) next.email = labels.validation.emailInvalid;
    if (subject.trim().length < 3) next.subject = labels.validation.subjectRequired;
    if (message.trim().length < 10) next.message = labels.validation.messageRequired;
    return next;
  };

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError('');

    const clientErrors = validate();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setErrors({});
    setStatus('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
          website,
          locale,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        delivered?: boolean;
        errors?: Record<string, string>;
      };

      if (!response.ok || !data.ok) {
        if (data.errors) {
          const mapped: FieldErrors = {};
          if (data.errors.name) mapped.name = labels.validation.nameRequired;
          if (data.errors.email) mapped.email = labels.validation.emailInvalid;
          if (data.errors.subject) mapped.subject = labels.validation.subjectRequired;
          if (data.errors.message) mapped.message = labels.validation.messageRequired;
          setErrors(mapped);
          setStatus('idle');
          return;
        }
        setStatus('error');
        setServerError(labels.errorGeneric);
        return;
      }

      setDelivered(Boolean(data.delivered));
      setStatus('success');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setWebsite('');
    } catch {
      setStatus('error');
      setServerError(labels.errorGeneric);
    }
  };

  const getFieldClassName = (hasError: boolean) =>
    `w-full rounded-xl border bg-white/[0.02] font-sans-body text-[14.5px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 transition-colors duration-200 focus:bg-white/[0.035] focus:outline-none ${
      hasError
        ? 'border-[var(--status-danger)]/55 focus:border-[var(--status-danger)]'
        : 'border-white/[0.08] hover:border-white/[0.14] focus:border-white/[0.26]'
    }`;

  if (status === 'success') {
    return (
      <div
        role="status"
        className="rounded-2xl border border-white/[0.08] bg-white/[0.015] p-8 sm:p-10 space-y-6"
      >
        <div className="flex items-start gap-4">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--status-success)]/25 bg-[var(--status-success)]/[0.08] text-[var(--status-success)]">
            <Icon icon={CheckCircleIcon} size={19} />
          </span>

          <div className="space-y-2 pt-0.5">
            <h3 className="font-display text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[var(--text-primary)]">
              {labels.successTitle}
            </h3>
            <p className="font-sans-body text-[15px] leading-[1.68] text-[var(--text-secondary)] max-w-lg">
              {delivered ? labels.successDeliveredNote : labels.successFallbackNote}
            </p>
          </div>
        </div>

        <div className="pt-1">
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="btn-secondary cursor-pointer"
          >
            <span>{labels.sendAnother}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-white/[0.06] bg-white/[0.012] p-6 sm:p-8 lg:p-10 space-y-6"
    >
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">{labels.honeypotLabel}</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-2">
          <label
            htmlFor="contact-name"
            className="block font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]"
          >
            {labels.nameLabel}
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              clearFieldError('name');
            }}
            placeholder={labels.namePlaceholder}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            className={`h-11 px-4 ${getFieldClassName(Boolean(errors.name))}`}
          />
          {errors.name && (
            <p
              id="contact-name-error"
              role="alert"
              className="font-mono-tech text-[11px] text-[var(--status-danger)]"
            >
              {errors.name}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="contact-email"
            className="block font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]"
          >
            {labels.emailLabel}
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              clearFieldError('email');
            }}
            placeholder={labels.emailPlaceholder}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            className={`h-11 px-4 ${getFieldClassName(Boolean(errors.email))}`}
          />
          {errors.email && (
            <p
              id="contact-email-error"
              role="alert"
              className="font-mono-tech text-[11px] text-[var(--status-danger)]"
            >
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="contact-subject"
          className="block font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]"
        >
          {labels.subjectLabel}
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          required
          value={subject}
          onChange={(e) => {
            setSubject(e.target.value);
            clearFieldError('subject');
          }}
          placeholder={labels.subjectPlaceholder}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
          className={`h-11 px-4 ${getFieldClassName(Boolean(errors.subject))}`}
        />
        {errors.subject && (
          <p
            id="contact-subject-error"
            role="alert"
            className="font-mono-tech text-[11px] text-[var(--status-danger)]"
          >
            {errors.subject}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <label
          htmlFor="contact-message"
          className="block font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]"
        >
          {labels.messageLabel}
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            clearFieldError('message');
          }}
          placeholder={labels.messagePlaceholder}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          className={`p-4 resize-y leading-relaxed ${getFieldClassName(Boolean(errors.message))}`}
        />
        {errors.message && (
          <p
            id="contact-message-error"
            role="alert"
            className="font-mono-tech text-[11px] text-[var(--status-danger)]"
          >
            {errors.message}
          </p>
        )}
      </div>

      {status === 'error' && serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-[var(--status-danger)]/30 bg-[var(--status-danger)]/[0.06] px-4 py-3 text-xs text-[var(--status-danger)]"
        >
          <Icon icon={AlertCircleIcon} size={15} className="shrink-0 mt-0.5" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="pt-2">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="btn-primary cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <span>{status === 'submitting' ? labels.submitting : labels.submit}</span>
          <Icon icon={SendIcon} size={15} />
        </button>
      </div>
    </form>
  );
}