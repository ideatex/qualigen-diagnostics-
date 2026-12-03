import type { FormState } from '@/app/actions';

const NETWORK_ERROR = 'We could not reach the server, so nothing was sent. Check your connection and try again, or call us.';

/**
 * Wraps a form server action for useActionState so a network failure shows an
 * error and keeps what the user typed, instead of crashing the page.
 */
export function withNetworkFallback(action: (prev: FormState, formData: FormData) => Promise<FormState>) {
  return async (prev: FormState, formData: FormData): Promise<FormState> => {
    try {
      return await action(prev, formData);
    } catch {
      const values: Record<string, string> = {};
      formData.forEach((v, k) => {
        if (typeof v === 'string' && k !== 'website' && !k.startsWith('$')) values[k] = v;
      });
      return { success: false, message: NETWORK_ERROR, values };
    }
  };
}
