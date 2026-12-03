'use client';

import { useState, useTransition } from "react";
import { updateAppointmentStatus, updateEnquiryStatus } from "@/app/actions/admin";
import { cn } from "@/lib/utils";
import { APPOINTMENT_STATUSES, ENQUIRY_STATUSES } from "@/lib/validation";

const COLORS: Record<string, string> = {
  PENDING: "bg-amber-100 text-amber-800",
  CONFIRMED: "bg-blue-100 text-blue-800",
  COMPLETED: "bg-green-100 text-green-800",
  CANCELLED: "bg-red-100 text-red-800",
  NEW: "bg-purple-100 text-purple-800",
  CONTACTED: "bg-blue-100 text-blue-800",
  CLOSED: "bg-slate-200 text-slate-700",
};

function StatusSelect({
  status,
  options,
  label,
  onSave,
}: {
  status: string;
  options: readonly string[];
  label: string;
  onSave: (status: string) => Promise<void>;
}) {
  const [current, setCurrent] = useState(status);
  const [error, setError] = useState(false);
  const [pending, startTransition] = useTransition();

  const handleChange = (next: string) => {
    const previous = current;
    setCurrent(next);
    setError(false);
    startTransition(async () => {
      try {
        await onSave(next);
      } catch {
        setCurrent(previous);
        setError(true);
      }
    });
  };

  return (
    <div>
      <select
        aria-label={label}
        value={current}
        onChange={(e) => handleChange(e.target.value)}
        disabled={pending}
        className={cn(
          "cursor-pointer rounded-full border-0 py-1.5 pl-3 pr-8 text-xs font-bold",
          COLORS[current] ?? "bg-slate-100 text-slate-700",
          pending && "opacity-50"
        )}
      >
        {options.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>
      {error && <p className="mt-1 text-xs text-red-700" role="alert">Could not save. Try again.</p>}
    </div>
  );
}

export function AppointmentStatusBadge({ id, status, patient }: { id: string; status: string; patient?: string }) {
  return (
    <StatusSelect
      status={status}
      options={APPOINTMENT_STATUSES}
      label={`Appointment status${patient ? ` for ${patient}` : ''}`}
      onSave={(s) => updateAppointmentStatus(id, s)}
    />
  );
}

export function EnquiryStatusSelect({ id, status, name }: { id: string; status: string; name?: string }) {
  return (
    <StatusSelect
      status={status}
      options={ENQUIRY_STATUSES}
      label={`Enquiry status${name ? ` for ${name}` : ''}`}
      onSave={(s) => updateEnquiryStatus(id, s)}
    />
  );
}
