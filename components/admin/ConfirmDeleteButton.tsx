'use client';

import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ConfirmDeleteButton({
  onDelete,
  label,
  confirmText,
  redirectTo,
  showLabel = false,
}: {
  onDelete: () => Promise<void>;
  label: string;
  confirmText: string;
  /** Where to go after a successful delete (e.g. back to the list from a detail page). */
  redirectTo?: string;
  /** Show the label as text instead of an icon-only button. */
  showLabel?: boolean;
}) {
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  return (
    <button
      type="button"
      aria-label={showLabel ? undefined : label}
      title={showLabel ? undefined : label}
      disabled={pending}
      onClick={() => {
        if (!window.confirm(confirmText)) return;
        startTransition(async () => {
          try {
            await onDelete();
            if (redirectTo) router.push(redirectTo);
          } catch {
            window.alert('Delete failed. It may already have been deleted, or your session has expired.');
            router.refresh();
          }
        });
      }}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-lg transition-colors disabled:opacity-50',
        showLabel
          ? 'min-h-10 border border-red-200 px-4 text-sm font-semibold text-red-700 hover:bg-red-50'
          : 'h-10 w-10 text-slate-500 hover:bg-red-50 hover:text-red-700'
      )}
    >
      {pending ? <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" /> : <Trash2 aria-hidden="true" className="h-4 w-4" />}
      {showLabel && label}
    </button>
  );
}
