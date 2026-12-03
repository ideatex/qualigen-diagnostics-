import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Mail, Phone } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { requireAdminPage } from "@/lib/admin-auth";
import { AppointmentStatusBadge } from "@/components/admin/AppointmentStatusBadge";
import { ConfirmDeleteButton } from "@/components/admin/ConfirmDeleteButton";
import { AddNoteForm, RescheduleForm, StatusButtons } from "@/components/admin/AppointmentActions";
import { deleteAppointment } from "@/app/actions/admin";
import { appointmentSlotLabel, clinicDateString, formatClinicDate, maxRescheduleDate, serviceLabel, todayInClinicTz } from "@/lib/validation";
import { telHref } from "@/lib/utils";

export const dynamic = 'force-dynamic';

export default async function AppointmentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdminPage();
  const { id } = await params;
  const apt = await prisma.appointment.findUnique({ where: { id } });
  if (!apt) notFound();

  const slot = appointmentSlotLabel(apt);
  const today = todayInClinicTz();
  const maxDate = maxRescheduleDate();
  const currentDate = clinicDateString(apt.date);

  return (
    <div className="max-w-4xl">
      <div className="mb-6 flex items-center gap-4">
        <Link href="/admin/appointments" aria-label="Back to appointments"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-slate-900">
          <ArrowLeft aria-hidden="true" className="h-5 w-5" />
        </Link>
        <div className="min-w-0">
          <h1 className="font-heading text-2xl font-bold text-slate-900 md:text-3xl">{apt.name}</h1>
          <p className="text-sm text-slate-500">Appointment · requested {formatClinicDate(apt.createdAt, true)}</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <section aria-labelledby="details" className="card p-6">
          <h2 id="details" className="mb-4 text-lg font-bold text-slate-900">Booking details</h2>
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-sm">
            <dt className="text-slate-500">Service</dt>
            <dd className="font-semibold text-slate-900">{serviceLabel(apt.service)}</dd>
            <dt className="text-slate-500">Date</dt>
            <dd className="font-semibold text-slate-900">{formatClinicDate(apt.date)}</dd>
            <dt className="text-slate-500">Time</dt>
            <dd className="font-semibold text-slate-900">{slot ?? 'Not recorded'}</dd>
            <dt className="text-slate-500">Phone</dt>
            <dd><a href={telHref(apt.phone)} className="inline-flex items-center gap-1.5 font-semibold text-teal-700 hover:underline"><Phone aria-hidden="true" className="h-4 w-4" />{apt.phone}</a></dd>
            <dt className="text-slate-500">Email</dt>
            <dd>{apt.email ? <a href={`mailto:${apt.email}`} className="inline-flex items-center gap-1.5 text-slate-700 hover:underline"><Mail aria-hidden="true" className="h-4 w-4" />{apt.email}</a> : '—'}</dd>
            <dt className="text-slate-500">Status</dt>
            <dd><AppointmentStatusBadge key={apt.status} id={apt.id} status={apt.status} patient={apt.name} /></dd>
            {apt.updatedAt && (
              <>
                <dt className="text-slate-500">Last updated</dt>
                <dd className="text-slate-700">{formatClinicDate(apt.updatedAt, true)}</dd>
              </>
            )}
          </dl>

          <h3 className="mb-2 mt-6 text-sm font-semibold text-slate-500">Patient&apos;s note</h3>
          <p className="whitespace-pre-wrap break-words rounded-xl bg-slate-50 p-4 text-sm text-slate-800">{apt.notes || 'No note left with the booking.'}</p>

          <div className="mt-6 border-t border-slate-100 pt-6">
            <StatusButtons id={apt.id} status={apt.status} />
          </div>
        </section>

        <div className="space-y-6">
          <section aria-labelledby="reschedule" className="card p-6">
            <h2 id="reschedule" className="mb-4 text-lg font-bold text-slate-900">Reschedule</h2>
            <RescheduleForm id={apt.id} date={currentDate >= today ? currentDate : today} time={apt.timeSlot ?? ''} min={today} max={maxDate} />
          </section>

          <section aria-labelledby="history" className="card p-6">
            <h2 id="history" className="mb-4 text-lg font-bold text-slate-900">Staff notes &amp; history</h2>
            {apt.adminNotes ? (
              <ol className="mb-5 space-y-2 text-sm">
                {apt.adminNotes.split('\n').map((line, i) => (
                  <li key={i} className="break-words rounded-lg bg-slate-50 px-3 py-2 text-slate-700">{line}</li>
                ))}
              </ol>
            ) : (
              <p className="mb-5 text-sm text-slate-500">No staff notes yet. Status changes and reschedules are recorded here automatically.</p>
            )}
            <AddNoteForm id={apt.id} />
          </section>

          <ConfirmDeleteButton
            onDelete={deleteAppointment.bind(null, apt.id)}
            label="Delete appointment"
            confirmText={`Delete the appointment for ${apt.name}? This cannot be undone. To keep a record, cancel it instead.`}
            redirectTo="/admin/appointments"
            showLabel
          />
        </div>
      </div>
    </div>
  );
}
