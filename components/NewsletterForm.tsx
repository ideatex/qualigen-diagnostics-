'use client';

import { useActionState } from 'react';
import { subscribeNewsletter, type FormState } from '@/app/actions';
import { withNetworkFallback } from '@/lib/safe-action';
import { CheckCircle2, Loader2 } from 'lucide-react';

const initialState: FormState = {};
const safeSubmit = withNetworkFallback(subscribeNewsletter);

export function NewsletterForm() {
  const [state, action, isPending] = useActionState(safeSubmit, initialState);
  const error = state.errors?.email?.[0] ?? (!state.success ? state.message : undefined);

  if (state.success) {
    return (
      <p role="status" className="flex items-center gap-2 rounded-2xl bg-teal-50 px-5 py-4 font-medium text-teal-900">
        <CheckCircle2 aria-hidden="true" className="h-5 w-5 shrink-0 text-teal-700" />
        {state.message}
      </p>
    );
  }

  return (
    <form action={action} noValidate className="relative pt-2">
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="newsletter-website">Website</label>
        <input id="newsletter-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">Email address</label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          defaultValue={state.values?.email ?? ''}
          placeholder="Your email address"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'newsletter-error' : undefined}
          className="field-input flex-grow rounded-full px-6"
        />
        <button type="submit" disabled={isPending} className="btn btn-primary shrink-0 px-8">
          {isPending && <Loader2 aria-hidden="true" className="h-5 w-5 animate-spin" />}
          Subscribe
        </button>
      </div>
      {error && (
        <p id="newsletter-error" className="field-error">
          {error}
        </p>
      )}
    </form>
  );
}
