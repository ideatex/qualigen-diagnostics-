'use client';

import { useActionState, useEffect, useRef } from 'react';
import { submitEnquiry, type FormState } from '@/app/actions';
import { withNetworkFallback } from '@/lib/safe-action';
import { Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

const initialState: FormState = {};
const safeSubmit = withNetworkFallback(submitEnquiry);

export function ContactForm() {
  const [state, action, isPending] = useActionState(safeSubmit, initialState);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.success) successRef.current?.focus();
  }, [state.success]);

  const err = (name: string) => state.errors?.[name]?.[0];
  const fieldProps = (name: string) => ({
    id: `contact-${name}`,
    name,
    defaultValue: state.values?.[name] ?? '',
    'aria-invalid': err(name) ? true : undefined,
    'aria-describedby': err(name) ? `contact-${name}-error` : undefined,
  });
  const fieldError = (name: string) =>
    err(name) ? (
      <p id={`contact-${name}-error`} className="field-error">
        {err(name)}
      </p>
    ) : null;

  return (
    <div className="card p-6 md:p-8">
      <h2 className="font-heading text-2xl font-bold text-slate-900">Send us a message</h2>
      <p className="mb-6 mt-1 text-sm text-slate-500">We usually reply within one working day.</p>

      {state.success ? (
        <div
          ref={successRef}
          tabIndex={-1}
          role="status"
          className="rounded-2xl border border-teal-200 bg-teal-50 p-6 text-center text-teal-900 outline-none"
        >
          <CheckCircle2 aria-hidden="true" className="mx-auto mb-3 h-10 w-10 text-teal-700" />
          <p className="mb-1 text-lg font-semibold">Message sent</p>
          <p>Thank you for reaching out. We will get back to you shortly.</p>
        </div>
      ) : (
        <form action={action} noValidate className="relative space-y-5">
          {state.message && !state.success && (
            <div role="alert" className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
              <AlertCircle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
              <p>{state.message}</p>
            </div>
          )}

          {/* Honeypot */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor="contact-website">Website</label>
            <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="field-label">Name</label>
              <input {...fieldProps('name')} type="text" autoComplete="name" required placeholder="Your name" className="field-input" />
              {fieldError('name')}
            </div>
            <div>
              <label htmlFor="contact-phone" className="field-label">Phone</label>
              <input {...fieldProps('phone')} type="tel" inputMode="tel" autoComplete="tel" required placeholder="98765 43210" className="field-input" />
              {fieldError('phone')}
            </div>
          </div>

          <div>
            <label htmlFor="contact-email" className="field-label">Email</label>
            <input {...fieldProps('email')} type="email" autoComplete="email" required placeholder="name@example.com" className="field-input" />
            {fieldError('email')}
          </div>

          <div>
            <label htmlFor="contact-message" className="field-label">Message</label>
            <textarea {...fieldProps('message')} rows={5} required placeholder="How can we help you?" className="field-input resize-y" />
            {fieldError('message')}
          </div>

          <button type="submit" disabled={isPending} className="btn btn-primary w-full rounded-xl py-4">
            {isPending ? (
              <>
                <Loader2 aria-hidden="true" className="h-5 w-5 animate-spin" />
                Sending…
              </>
            ) : (
              <>
                Send message
                <Send aria-hidden="true" className="h-5 w-5" />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
