'use client';

import { useSearchParams } from 'next/navigation';
import { useRef, useState, useTransition, type FormEvent, type ReactNode } from 'react';
import { sendEnquiry } from '@/app/contact/actions';
import { ButtonFace } from '@/components/ui/Button';
import TextLink from '@/components/ui/TextLink';
import {
  enquiryMailto,
  enquiryText,
  readEnquiry,
  serviceOptions,
  validateEnquiry,
  type Enquiry,
  type EnquiryErrors,
} from '@/lib/enquiry';
import { site } from '@/lib/site';
import styles from './EnquiryForm.module.css';

/**
 * server: the site has email delivery configured, so the form sends directly.
 * email-app: no delivery is configured, so the form prepares a message in the
 * visitor's own email app and says plainly that nothing has been sent yet.
 */
export type DeliveryMode = 'server' | 'email-app';

type Outcome = { kind: 'sent' | 'prepared' | 'failed'; enquiry: Enquiry };

const fieldOrder: (keyof Enquiry)[] = [
  'name',
  'business',
  'email',
  'website',
  'services',
  'details',
];

/** Reads ?service= so that a visitor coming from a service page finds it already chosen. */
export function EnquiryFormFromUrl({ mode }: { mode: DeliveryMode }) {
  return <EnquiryForm mode={mode} preselected={useSearchParams().get('service') ?? undefined} />;
}

export function EnquiryForm({ mode, preselected }: { mode: DeliveryMode; preselected?: string }) {
  const formRef = useRef<HTMLFormElement>(null);
  const outcomeRef = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [pending, startTransition] = useTransition();

  const showErrors = (next: EnquiryErrors) => {
    setErrors(next);
    const first = fieldOrder.find((key) => next[key]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  const showOutcome = (next: Outcome) => {
    setOutcome(next);
    requestAnimationFrame(() => outcomeRef.current?.focus());
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending) return;

    const data = new FormData(event.currentTarget);
    const enquiry = readEnquiry(data);
    const found = validateEnquiry(enquiry);
    setOutcome(null);
    showErrors(found);
    if (Object.keys(found).length > 0) return;

    if (mode === 'email-app') {
      window.location.href = enquiryMailto(enquiry);
      showOutcome({ kind: 'prepared', enquiry });
      return;
    }

    startTransition(async () => {
      try {
        const result = await sendEnquiry(data);
        if (result.status === 'invalid') showErrors(result.errors);
        else showOutcome({ kind: result.status, enquiry });
      } catch {
        showOutcome({ kind: 'failed', enquiry });
      }
    });
  };

  if (outcome?.kind === 'sent') {
    return (
      <div ref={outcomeRef} tabIndex={-1} className={styles.outcome} role="status">
        <h2 className="title">Thank you, {outcome.enquiry.name}.</h2>
        <p>
          Your enquiry has been sent. We will reply to {outcome.enquiry.email}. If you would rather
          talk now, choose a time that suits you.
        </p>
        <TextLink href={site.calendlyUrl}>Book a discovery call</TextLink>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} method="post" noValidate className={styles.form}>
      <div className={styles.pair}>
        <Field label="Your name" name="name" error={errors.name} autoComplete="name" required />
        <Field
          label="Business name"
          name="business"
          error={errors.business}
          autoComplete="organization"
          required
        />
      </div>
      <div className={styles.pair}>
        <Field
          label="Email"
          name="email"
          type="email"
          error={errors.email}
          autoComplete="email"
          required
        />
        <Field
          label="Website"
          hint="optional"
          name="website"
          inputMode="url"
          error={errors.website}
          autoComplete="url"
        />
      </div>

      <fieldset
        className={styles.fieldset}
        aria-describedby={errors.services ? 'services-error' : undefined}
      >
        <legend className={styles.label}>What do you need help with?</legend>
        <p className={styles.hint}>Choose as many as you like.</p>
        <div className={styles.options}>
          {serviceOptions.map((option) => (
            <label key={option.value} className={styles.option}>
              <input
                type="checkbox"
                name="services"
                value={option.value}
                defaultChecked={option.value === preselected}
                aria-invalid={errors.services ? true : undefined}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
        <ErrorText id="services-error">{errors.services}</ErrorText>
      </fieldset>

      <div className={styles.field}>
        <label htmlFor="details" className={styles.label}>
          Project details
        </label>
        <p id="details-hint" className={styles.hint}>
          What are you trying to achieve, and is there a date or budget in mind?
        </p>
        <textarea
          id="details"
          name="details"
          rows={6}
          required
          className={styles.input}
          aria-invalid={errors.details ? true : undefined}
          aria-describedby={errors.details ? 'details-hint details-error' : 'details-hint'}
        />
        <ErrorText id="details-error">{errors.details}</ErrorText>
      </div>

      <div className={styles.trap} aria-hidden="true">
        <label>
          Leave this empty
          <input type="text" name="company_fax" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className={styles.submit}>
        <button type="submit" className="btn" disabled={pending}>
          <ButtonFace>
            {pending ? 'Sending' : mode === 'server' ? 'Send enquiry' : 'Continue in email'}
          </ButtonFace>
        </button>
        {mode === 'email-app' && (
          <p className={styles.hint}>
            This opens your email app with the message filled in, ready for you to send.
          </p>
        )}
      </div>

      {outcome && (
        <div ref={outcomeRef} tabIndex={-1} className={styles.notice} role="status">
          <h2 className="heading">
            {outcome.kind === 'prepared'
              ? 'One more step: press send in your email app'
              : 'We could not send your enquiry'}
          </h2>
          <p>
            {outcome.kind === 'prepared'
              ? `Nothing has reached us yet. If no email window opened, copy the message and send it to ${site.email}.`
              : `Your message is still in the form above. Please try again, or copy it and send it to ${site.email}.`}
          </p>
          <div className={styles.noticeActions}>
            <CopyButton text={enquiryText(outcome.enquiry)} />
            <TextLink href={site.calendlyUrl}>Book a discovery call</TextLink>
          </div>
        </div>
      )}
    </form>
  );
}

function ErrorText({ id, children }: { id: string; children?: ReactNode }) {
  if (!children) return null;
  return (
    <p id={id} className={styles.error}>
      {children}
    </p>
  );
}

type FieldProps = {
  label: string;
  name: string;
  hint?: string;
  error?: string;
  type?: string;
  inputMode?: 'url';
  autoComplete: string;
  required?: boolean;
};

function Field({ label, name, hint, error, type = 'text', ...input }: FieldProps) {
  return (
    <div className={styles.field}>
      <label htmlFor={name} className={styles.label}>
        {label}
        {hint && <span className={styles.optional}> ({hint})</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        className={styles.input}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${name}-error` : undefined}
        {...input}
      />
      <ErrorText id={`${name}-error`}>{error}</ErrorText>
    </div>
  );
}

function CopyButton({ text }: { text: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'blocked'>('idle');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState('copied');
    } catch {
      setState('blocked');
    }
  };

  return (
    <button type="button" className={`link ${styles.copy}`} onClick={copy}>
      {state === 'idle' && 'Copy the message'}
      {state === 'copied' && 'Message copied'}
      {state === 'blocked' && 'Copying is blocked in this browser'}
    </button>
  );
}
