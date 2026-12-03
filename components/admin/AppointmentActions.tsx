'use client';

import { useActionState, useEffect, useRef, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { CalendarClock, Check, Loader2, StickyNote, X } from 'lucide-react';
import { addAppointmentNote, rescheduleAppointment, updateAppointmentStatus, type AdminActionResult } from '@/app/actions/admin';
import { TIME_SLOTS } from '@/lib/validation';

const initial: AdminActionResult = { success: false };

function Message({ state }: { state: AdminActionResult }) {
  if (!state.message) return null;
  return (
    <p role={state.success ? 'status' : 'alert'} className={state.success ? 'text-sm font-medium text-teal-800' : 'text-sm font-medium text-red-700'}>
      {state.message}
    </p>
  );
}

export function RescheduleForm({ id, date, time, min, max }: { id: string; date: string; time: string; min: string; max: string }) {
  const [state, action, pending] = useActionState(
    async (_prev: AdminActionResult, formData: FormData) => {
      try {
        return await rescheduleAppointment(id, formData);
      } catch {
        return { success: false, message: 'Could not save. Your session may have expired; sign in again.' };
      }
    },
    initial
  );
  const err = (n: string) => state.errors?.[n]?.[0];

  return (
    <form action={action} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="reschedule-date" className="field-label">New date</label>
          <input id="reschedule-date" name="date" type="date" defaultValue={date} min={min} max={max} required className="field-input"
            aria-invalid={err('date') ? true : undefined} aria-describedby={err('date') ? 'reschedule-date-error' : undefined} />
          {err('date') && <p id="reschedule-date-error" className="field-error">{err('date')}</p>}
        </div>
        <div>
          <label htmlFor="reschedule-time" className="field-label">New time slot</label>
          <select id="reschedule-time" name="time" defaultValue={time} required className="field-input"
            aria-invalid={err('time') ? true : undefined} aria-describedby={err('time') ? 'reschedule-time-error' : undefined}>
            <option value="" disabled>Select a slot…</option>
            {TIME_SLOTS.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
          {err('time') && <p id="reschedule-time-error" className="field-error">{err('time')}</p>}
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={pending} className="btn btn-primary btn-sm rounded-lg">
          {pending ? <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" /> : <CalendarClock aria-hidden="true" className="h-4 w-4" />}
          Reschedule
        </button>
        <Message state={state} />
      </div>
    </form>
  );
}

export function AddNoteForm({ id }: { id: string }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, action, pending] = useActionState(
    async (_prev: AdminActionResult, formData: FormData) => {
      try {
        return await addAppointmentNote(id, formData);
      } catch {
        return { success: false, message: 'Could not save. Your session may have expired; sign in again.' };
      }
    },
    initial
  );
  useEffect(() => {
    if (state.success) formRef.current?.reset();
  }, [state]);
  const err = state.errors?.note?.[0];

  return (
    <form ref={formRef} action={action} className="space-y-3" noValidate>
      <label htmlFor="appointment-note" className="field-label">Add a staff note</label>
      <textarea id="appointment-note" name="note" rows={3} maxLength={4000} className="field-input"
        placeholder="e.g. Called patient, confirmed fasting instructions"
        aria-invalid={err ? true : undefined} aria-describedby={err ? 'appointment-note-error' : undefined} />
      {err && <p id="appointment-note-error" className="field-error">{err}</p>}
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={pending} className="btn btn-secondary btn-sm rounded-lg">
          {pending ? <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" /> : <StickyNote aria-hidden="true" className="h-4 w-4" />}
          Add note
        </button>
        <Message state={state} />
      </div>
    </form>
  );
}

/** One-click Confirm / Complete / Cancel buttons for the detail page. */
export function StatusButtons({ id, status }: { id: string; status: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const set = (next: string, confirmText?: string) => {
    if (confirmText && !window.confirm(confirmText)) return;
    setError(null);
    startTransition(async () => {
      try {
        await updateAppointmentStatus(id, next);
        router.refresh();
      } catch {
        setError('Could not update the status. Try again.');
      }
    });
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        {status !== 'CONFIRMED' && status !== 'COMPLETED' && (
          <button type="button" disabled={pending} onClick={() => set('CONFIRMED')} className="btn btn-primary btn-sm rounded-lg">
            <Check aria-hidden="true" className="h-4 w-4" /> Confirm
          </button>
        )}
        {status === 'CONFIRMED' && (
          <button type="button" disabled={pending} onClick={() => set('COMPLETED')} className="btn btn-primary btn-sm rounded-lg">
            <Check aria-hidden="true" className="h-4 w-4" /> Mark completed
          </button>
        )}
        {status !== 'CANCELLED' && (
          <button type="button" disabled={pending} onClick={() => set('CANCELLED', 'Cancel this appointment?')} className="btn btn-sm rounded-lg border border-red-200 text-red-700 hover:bg-red-50">
            <X aria-hidden="true" className="h-4 w-4" /> Cancel appointment
          </button>
        )}
        {(status === 'CANCELLED' || status === 'COMPLETED') && (
          <button type="button" disabled={pending} onClick={() => set('PENDING')} className="btn btn-secondary btn-sm rounded-lg">
            Reopen as pending
          </button>
        )}
      </div>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
    </div>
  );
}
