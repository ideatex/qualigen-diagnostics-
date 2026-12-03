'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { z } from 'zod';
import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { AlertCircle, CheckCircle2, Info, Loader2 } from 'lucide-react';
import { SERVICES, SITE_CONFIG } from '@/lib/data';
import { submitAppointment } from '@/app/actions';
import { telHref } from '@/lib/utils';
import {
  appointmentSchema,
  EXTRA_SERVICE_OPTIONS,
  maxBookingDate,
  serviceLabel,
  TIME_SLOTS,
  todayInClinicTz,
  type AppointmentInput,
} from '@/lib/validation';

type AppointmentOutput = z.output<typeof appointmentSchema>;
type FieldName = keyof AppointmentInput;

const FIELD_NAMES: FieldName[] = ['name', 'phone', 'email', 'service', 'date', 'time', 'notes'];

export function AppointmentForm() {
  const searchParams = useSearchParams();
  const requested = searchParams.get('service') || '';
  const validServices = [...SERVICES.map((s) => s.slug), ...EXTRA_SERVICE_OPTIONS.map((o) => o.value)];
  const initialService = validServices.includes(requested) ? requested : '';

  const [submitted, setSubmitted] = useState<AppointmentOutput | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const today = todayInClinicTz();
  const maxDate = maxBookingDate();

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<AppointmentInput, unknown, AppointmentOutput>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: { service: initialService, website: '' },
    shouldFocusError: true,
  });

  useEffect(() => {
    if (submitted) successRef.current?.focus();
  }, [submitted]);

  const onSubmit = async (data: AppointmentOutput) => {
    setServerError(null);
    setNotice(null);
    try {
      const result = await submitAppointment(data);
      if (result.success) {
        setSubmitted(data);
        return;
      }
      if (result.duplicate) {
        setNotice(result.message ?? 'We already have this booking request.');
        return;
      }
      if (result.errors) {
        for (const name of FIELD_NAMES) {
          const msg = result.errors[name]?.[0];
          if (msg) setError(name, { type: 'server', message: msg }, { shouldFocus: true });
        }
      }
      setServerError(result.message ?? 'We could not book your appointment. Please try again.');
    } catch {
      setServerError('We could not reach the server. Please check your connection and try again.');
    }
  };

  const fieldProps = (name: FieldName) => ({
    id: `appt-${name}`,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `appt-${name}-error` : undefined,
  });

  const fieldError = (name: FieldName) =>
    errors[name] ? (
      <p id={`appt-${name}-error`} className="field-error" role="alert">
        {errors[name]?.message}
      </p>
    ) : null;

  if (submitted) {
    const slot = TIME_SLOTS.find((s) => s.value === submitted.time)?.label;
    const prettyDate = new Date(`${submitted.date}T12:00:00+05:30`).toLocaleDateString('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'Asia/Kolkata',
    });
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="card p-8 text-center outline-none md:p-10"
      >
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-teal-50 text-teal-700">
          <CheckCircle2 aria-hidden="true" className="h-8 w-8" />
        </div>
        <h2 className="mb-2 font-heading text-2xl font-bold text-slate-900">Appointment request received</h2>
        <p className="mx-auto mb-6 max-w-md text-slate-600">
          Thank you, {submitted.name}. Our team will call you on {submitted.phone} to confirm your slot.
        </p>
        <dl className="mx-auto mb-8 grid max-w-md grid-cols-[auto_1fr] gap-x-6 gap-y-2 rounded-xl bg-slate-50 p-5 text-left text-sm">
          <dt className="text-slate-500">Service</dt>
          <dd className="font-semibold text-slate-900">{serviceLabel(submitted.service)}</dd>
          <dt className="text-slate-500">Date</dt>
          <dd className="font-semibold text-slate-900">{prettyDate}</dd>
          <dt className="text-slate-500">Time</dt>
          <dd className="font-semibold text-slate-900">{slot}</dd>
        </dl>
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => {
              reset({ service: '', website: '' });
              setSubmitted(null);
            }}
            className="btn btn-secondary"
          >
            Book another appointment
          </button>
          <a href={telHref(SITE_CONFIG.phone)} className="btn btn-primary">
            Call us now
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="card relative p-6 shadow-sm md:p-8" aria-labelledby="appt-title">
      <h2 id="appt-title" className="font-heading text-2xl font-bold text-slate-900">Book your visit</h2>
      <p className="mb-6 mt-1 text-sm text-slate-500">All fields are required unless marked optional.</p>

      {notice && (
        <div role="status" className="mb-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          <Info aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
          <p>
            {notice} Need to change it? Call{' '}
            <a href={telHref(SITE_CONFIG.phone)} className="font-semibold underline">{SITE_CONFIG.phone}</a>.
          </p>
        </div>
      )}

      {serverError && (
        <div role="alert" className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <AlertCircle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
          <p>
            {serverError} You can also call us on{' '}
            <a href={telHref(SITE_CONFIG.phone)} className="font-semibold underline">{SITE_CONFIG.phone}</a>.
          </p>
        </div>
      )}

      {/* Honeypot: hidden from people, tempting for bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="appt-website">Website</label>
        <input id="appt-website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      <div className="space-y-5">
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label htmlFor="appt-name" className="field-label">Full name</label>
            <input {...register('name')} {...fieldProps('name')} autoComplete="name" className="field-input" placeholder="e.g. Priya Sundaram" />
            {fieldError('name')}
          </div>
          <div>
            <label htmlFor="appt-phone" className="field-label">Mobile number</label>
            <input {...register('phone')} {...fieldProps('phone')} type="tel" inputMode="tel" autoComplete="tel" className="field-input" placeholder="98765 43210" />
            {fieldError('phone')}
          </div>
        </div>

        <div>
          <label htmlFor="appt-email" className="field-label">Email address</label>
          <input {...register('email')} {...fieldProps('email')} type="email" autoComplete="email" className="field-input" placeholder="name@example.com" />
          {fieldError('email')}
        </div>

        <div>
          <label htmlFor="appt-service" className="field-label">Service</label>
          <select {...register('service')} {...fieldProps('service')} className="field-input">
            <option value="">Choose a service…</option>
            <optgroup label="Diagnostic services">
              {SERVICES.map((s) => (
                <option key={s.slug} value={s.slug}>{s.title}</option>
              ))}
            </optgroup>
            <optgroup label="Other">
              {EXTRA_SERVICE_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </optgroup>
          </select>
          {fieldError('service')}
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label htmlFor="appt-date" className="field-label">Preferred date</label>
            <input {...register('date')} {...fieldProps('date')} type="date" min={today} max={maxDate} className="field-input" />
            {fieldError('date')}
          </div>
          <div>
            <label htmlFor="appt-time" className="field-label">Preferred time</label>
            <select {...register('time')} {...fieldProps('time')} defaultValue="" className="field-input">
              <option value="" disabled>Select a time slot…</option>
              {TIME_SLOTS.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
            {fieldError('time')}
          </div>
        </div>

        <div>
          <label htmlFor="appt-notes" className="field-label">
            Notes <span className="font-normal text-slate-500">(optional)</span>
          </label>
          <textarea
            {...register('notes')}
            {...fieldProps('notes')}
            rows={3}
            className="field-input resize-y"
            placeholder="Doctor's prescription details, symptoms or special requirements"
          />
          {fieldError('notes')}
        </div>

        <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full rounded-xl py-4">
          {isSubmitting ? (
            <>
              <Loader2 aria-hidden="true" className="h-5 w-5 animate-spin" />
              Sending request…
            </>
          ) : (
            'Request appointment'
          )}
        </button>
        <p className="text-center text-xs text-slate-500">
          We will call to confirm your slot. Your details are handled as described in our{' '}
          <Link href="/privacy-policy" className="underline hover:text-teal-700">privacy policy</Link>.
        </p>
      </div>
    </form>
  );
}
