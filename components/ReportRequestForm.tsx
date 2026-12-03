'use client';

import { useActionState, useEffect, useRef } from 'react';
import { submitReportRequest, type FormState } from '@/app/actions';
import { withNetworkFallback } from '@/lib/safe-action';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/data';
import { telHref } from '@/lib/utils';

const initialState: FormState = {};
const safeSubmit = withNetworkFallback(submitReportRequest);

export function ReportRequestForm() {
  const [state, action, isPending] = useActionState(safeSubmit, initialState);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.success) successRef.current?.focus();
  }, [state.success]);

  const err = (name: string) => state.errors?.[name]?.[0];
  const fieldProps = (name: string) => ({
    id: `report-${name}`,
    name,
    defaultValue: state.values?.[name] ?? '',
    'aria-invalid': err(name) ? true : undefined,
    'aria-describedby': err(name) ? `report-${name}-error` : undefined,
  });
  const fieldError = (name: string) =>
    err(name) ? (
      <p id={`report-${name}-error`} className="field-error">
        {err(name)}
      </p>
    ) : null;

  if (state.success) {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="card p-8 text-center outline-none">
        <CheckCircle2 aria-hidden="true" className="mx-auto mb-4 h-12 w-12 text-teal-700" />
        <h2 className="mb-2 font-heading text-2xl font-bold text-slate-900">Request received</h2>
        <p className="mx-auto max-w-md text-slate-600">
          Our team will verify your details and send the report to you. If it is urgent, call us on{' '}
          <a href={telHref(SITE_CONFIG.phone)} className="font-semibold text-teal-700 underline">{SITE_CONFIG.phone}</a>.
        </p>
      </div>
    );
  }

  const deliveryDefault = state.values?.delivery || 'whatsapp';

  return (
    <form action={action} noValidate className="card relative space-y-5 p-6 md:p-8" aria-labelledby="report-title">
      <div>
        <h2 id="report-title" className="font-heading text-2xl font-bold text-slate-900">Request a copy of your report</h2>
        <p className="mt-1 text-sm text-slate-500">
          For your privacy, reports are only sent to the mobile number or email registered at the time of your visit.
        </p>
      </div>

      {state.message && !state.success && (
        <div role="alert" className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <AlertCircle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
          <p>{state.message}</p>
        </div>
      )}

      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="report-website">Website</label>
        <input id="report-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="report-name" className="field-label">Patient name</label>
          <input {...fieldProps('name')} type="text" autoComplete="name" required className="field-input" />
          {fieldError('name')}
        </div>
        <div>
          <label htmlFor="report-labId" className="field-label">Lab ID / bill number</label>
          <input {...fieldProps('labId')} type="text" required placeholder="Printed on your bill" className="field-input" />
          {fieldError('labId')}
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="report-phone" className="field-label">Registered mobile number</label>
          <input {...fieldProps('phone')} type="tel" inputMode="tel" autoComplete="tel" required placeholder="98765 43210" className="field-input" />
          {fieldError('phone')}
        </div>
        <div>
          <label htmlFor="report-email" className="field-label">Email address</label>
          <input {...fieldProps('email')} type="email" autoComplete="email" required placeholder="name@example.com" className="field-input" />
          {fieldError('email')}
        </div>
      </div>

      <fieldset>
        <legend className="field-label">Send my report by</legend>
        <div className="flex flex-wrap gap-3" key={deliveryDefault}>
          {[
            { value: 'whatsapp', label: 'WhatsApp' },
            { value: 'email', label: 'Email' },
          ].map((opt) => (
            <label
              key={opt.value}
              className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded-full border border-slate-300 px-5 py-2 font-medium text-slate-800 has-[:checked]:border-teal-600 has-[:checked]:bg-teal-50 has-[:checked]:text-teal-900"
            >
              <input
                type="radio"
                name="delivery"
                value={opt.value}
                defaultChecked={deliveryDefault === opt.value}
                className="h-4 w-4 accent-teal-700"
              />
              {opt.label}
            </label>
          ))}
        </div>
        {fieldError('delivery')}
      </fieldset>

      <button type="submit" disabled={isPending} className="btn btn-primary w-full rounded-xl py-4">
        {isPending ? (
          <>
            <Loader2 aria-hidden="true" className="h-5 w-5 animate-spin" />
            Sending request…
          </>
        ) : (
          <>
            Request report
            <Send aria-hidden="true" className="h-5 w-5" />
          </>
        )}
      </button>
    </form>
  );
}
