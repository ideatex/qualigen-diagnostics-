import Link from "next/link";
import type { Prisma } from "@/lib/generated-client";
import { prisma } from "@/lib/prisma";
import { requireAdminPage } from "@/lib/admin-auth";
import { AppointmentStatusBadge } from "@/components/admin/AppointmentStatusBadge";
import { ConfirmDeleteButton } from "@/components/admin/ConfirmDeleteButton";
import { FilterTabs, Pagination, PAGE_SIZE, SearchBox, pageNumber } from "@/components/admin/ListControls";
import { deleteAppointment } from "@/app/actions/admin";
import { APPOINTMENT_STATUSES, appointmentSlotLabel, formatClinicDate, serviceLabel, todayInClinicTz } from "@/lib/validation";
import { telHref } from "@/lib/utils";
import { MessageSquareText } from "lucide-react";

export const dynamic = 'force-dynamic';

const BASE = '/admin/appointments';
type Search = { q?: string; status?: string; when?: string; page?: string };

export default async function AppointmentsPage({ searchParams }: { searchParams: Promise<Search> }) {
  await requireAdminPage();
  const params = await searchParams;
  const q = params.q?.trim().slice(0, 100) || '';
  const status = (APPOINTMENT_STATUSES as readonly string[]).includes(params.status ?? '') ? params.status : undefined;
  const when = ['upcoming', 'today', 'past'].includes(params.when ?? '') ? params.when : undefined;
  const page = pageNumber(params.page);

  // Day boundaries in IST
  const todayStart = new Date(`${todayInClinicTz()}T00:00:00+05:30`);
  const tomorrowStart = new Date(todayStart.getTime() + 86400000);

  const where: Prisma.AppointmentWhereInput = {
    ...(q ? { OR: [{ name: { contains: q } }, { phone: { contains: q.replace(/\s/g, '') } }, { email: { contains: q } }] } : {}),
    ...(when === 'upcoming' ? { date: { gte: todayStart } } : {}),
    ...(when === 'today' ? { date: { gte: todayStart, lt: tomorrowStart } } : {}),
    ...(when === 'past' ? { date: { lt: todayStart } } : {}),
  };
  // Upcoming and today's lists read best in visit order; everything else newest request first.
  const orderBy: Prisma.AppointmentOrderByWithRelationInput[] =
    when === 'upcoming' || when === 'today' ? [{ date: 'asc' }, { createdAt: 'asc' }] : [{ createdAt: 'desc' }];

  const [appointments, total, statusCounts] = await Promise.all([
    prisma.appointment.findMany({ where: { ...where, ...(status ? { status } : {}) }, orderBy, skip: (page - 1) * PAGE_SIZE, take: PAGE_SIZE }),
    prisma.appointment.count({ where: { ...where, ...(status ? { status } : {}) } }),
    prisma.appointment.groupBy({ by: ['status'], where, _count: { _all: true } }),
  ]);
  const countOf = (s: string) => statusCounts.find((c) => c.status === s)?._count._all ?? 0;
  const allCount = statusCounts.reduce((n, c) => n + c._count._all, 0);
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const filtered = Boolean(q || status || when);

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
        <h1 className="font-heading text-3xl font-bold text-slate-900">Appointments</h1>
        <p className="text-sm text-slate-500">Times in IST</p>
      </div>

      <div className="mb-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <FilterTabs
          base={BASE}
          params={params}
          name="when"
          label="Filter by date"
          options={[
            { value: '', label: 'All dates' },
            { value: 'today', label: 'Today' },
            { value: 'upcoming', label: 'Upcoming' },
            { value: 'past', label: 'Past' },
          ]}
        />
        <SearchBox params={params} keep={['status', 'when']} placeholder="Search name, phone or email" />
      </div>
      <div className="mb-6">
        <FilterTabs
          base={BASE}
          params={params}
          name="status"
          label="Filter by status"
          options={[
            { value: '', label: 'All', count: allCount },
            ...APPOINTMENT_STATUSES.map((s) => ({ value: s, label: s.charAt(0) + s.slice(1).toLowerCase(), count: countOf(s) })),
          ]}
        />
      </div>

      <div className="card relative overflow-x-auto">
        <table className="w-full min-w-[820px] border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
              <th scope="col" className="p-4 font-semibold">Patient</th>
              <th scope="col" className="p-4 font-semibold">Service</th>
              <th scope="col" className="p-4 font-semibold">Preferred slot</th>
              <th scope="col" className="p-4 font-semibold">Requested</th>
              <th scope="col" className="p-4 font-semibold">Status</th>
              <th scope="col" className="p-4 font-semibold"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {appointments.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-slate-500">
                  {filtered ? (
                    <>No appointments match these filters. <Link href={BASE} className="font-semibold text-teal-700 underline">Clear filters</Link></>
                  ) : 'No appointments yet.'}
                </td>
              </tr>
            ) : (
              appointments.map((apt) => {
                const slot = appointmentSlotLabel(apt);
                return (
                  <tr key={apt.id} className="align-top transition-colors hover:bg-slate-50">
                    <td className="p-4">
                      <Link href={`${BASE}/${apt.id}`} className="font-medium text-slate-900 hover:text-teal-700 hover:underline">{apt.name}</Link>
                      <a href={telHref(apt.phone)} className="block text-sm text-teal-700 hover:underline">{apt.phone}</a>
                      {apt.email && <a href={`mailto:${apt.email}`} className="block text-sm text-slate-500 hover:underline">{apt.email}</a>}
                    </td>
                    <td className="p-4 text-slate-700">
                      {serviceLabel(apt.service)}
                      {apt.notes && (
                        <p className="mt-1 flex items-start gap-1.5 text-sm text-slate-500" title={apt.notes}>
                          <MessageSquareText aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                          <span className="line-clamp-2"><span className="sr-only">Patient note: </span>{apt.notes}</span>
                        </p>
                      )}
                    </td>
                    <td className="p-4 text-slate-700">
                      <div className="font-medium">{formatClinicDate(apt.date)}</div>
                      <div className="text-sm text-slate-500">{slot ?? 'Time not recorded'}</div>
                    </td>
                    <td className="p-4 text-sm text-slate-500">{formatClinicDate(apt.createdAt, true)}</td>
                    <td className="p-4">
                      <AppointmentStatusBadge key={`${apt.id}-${apt.status}`} id={apt.id} status={apt.status} patient={apt.name} />
                    </td>
                    <td className="p-4">
                      <div className="flex justify-end gap-1">
                        <Link href={`${BASE}/${apt.id}`} className="btn btn-secondary btn-sm min-h-10 px-3">
                          Manage<span className="sr-only"> appointment for {apt.name}</span>
                        </Link>
                        <ConfirmDeleteButton
                          onDelete={deleteAppointment.bind(null, apt.id)}
                          label={`Delete appointment for ${apt.name}`}
                          confirmText={`Delete the appointment for ${apt.name}? This cannot be undone. To keep a record, set the status to Cancelled instead.`}
                        />
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
      <Pagination base={BASE} params={params} page={page} pageCount={pageCount} total={total} />
    </div>
  );
}
