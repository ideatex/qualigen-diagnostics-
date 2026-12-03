import Link from "next/link";
import type { Prisma } from "@/lib/generated-client";
import { prisma } from "@/lib/prisma";
import { requireAdminPage } from "@/lib/admin-auth";
import { EnquiryStatusSelect } from "@/components/admin/AppointmentStatusBadge";
import { ConfirmDeleteButton } from "@/components/admin/ConfirmDeleteButton";
import { FilterTabs, Pagination, PAGE_SIZE, SearchBox, pageNumber } from "@/components/admin/ListControls";
import { deleteEnquiry } from "@/app/actions/admin";
import { ENQUIRY_STATUSES, ENQUIRY_TYPES, formatClinicDate } from "@/lib/validation";
import { telHref } from "@/lib/utils";

export const dynamic = 'force-dynamic';

const BASE = '/admin/enquiries';
type Search = { q?: string; status?: string; type?: string; page?: string };

const TYPE_STYLE: Record<string, string> = {
  CONTACT: 'bg-navy-50 text-navy-700',
  REPORT_REQUEST: 'bg-teal-50 text-teal-800',
  NEWSLETTER: 'bg-slate-100 text-slate-700',
};

export default async function EnquiriesPage({ searchParams }: { searchParams: Promise<Search> }) {
  await requireAdminPage();
  const params = await searchParams;
  const q = params.q?.trim().slice(0, 100) || '';
  const status = (ENQUIRY_STATUSES as readonly string[]).includes(params.status ?? '') ? params.status : undefined;
  const type = ENQUIRY_TYPES.some((t) => t.value === params.type) ? params.type : undefined;
  const page = pageNumber(params.page);

  const base: Prisma.EnquiryWhereInput = {
    ...(q ? { OR: [{ name: { contains: q } }, { email: { contains: q } }, { phone: { contains: q.replace(/\s/g, '') } }, { message: { contains: q } }] } : {}),
    ...(type ? { type } : {}),
  };
  const where = { ...base, ...(status ? { status } : {}) };

  const [enquiries, total, statusCounts, typeCounts] = await Promise.all([
    prisma.enquiry.findMany({ where, orderBy: { createdAt: 'desc' }, skip: (page - 1) * PAGE_SIZE, take: PAGE_SIZE }),
    prisma.enquiry.count({ where }),
    prisma.enquiry.groupBy({ by: ['status'], where: base, _count: { _all: true } }),
    prisma.enquiry.groupBy({ by: ['type'], where: q ? { OR: base.OR } : {}, _count: { _all: true } }),
  ]);
  const statusCount = (s: string) => statusCounts.find((c) => c.status === s)?._count._all ?? 0;
  const typeCount = (t: string) => typeCounts.find((c) => c.type === t)?._count._all ?? 0;
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const filtered = Boolean(q || status || type);
  const typeLabel = (t: string) => ENQUIRY_TYPES.find((x) => x.value === t)?.label ?? t;

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
        <h1 className="font-heading text-3xl font-bold text-slate-900">Enquiries</h1>
        <p className="text-sm text-slate-500">Contact messages, report requests and newsletter sign-ups</p>
      </div>

      <div className="mb-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <FilterTabs
          base={BASE}
          params={params}
          name="type"
          label="Filter by type"
          options={[
            { value: '', label: 'All types', count: typeCounts.reduce((n, c) => n + c._count._all, 0) },
            ...ENQUIRY_TYPES.map((t) => ({ value: t.value, label: t.label, count: typeCount(t.value) })),
          ]}
        />
        <SearchBox params={params} keep={['status', 'type']} placeholder="Search name, email, phone or text" />
      </div>
      <div className="mb-6">
        <FilterTabs
          base={BASE}
          params={params}
          name="status"
          label="Filter by status"
          options={[
            { value: '', label: 'All', count: statusCounts.reduce((n, c) => n + c._count._all, 0) },
            ...ENQUIRY_STATUSES.map((s) => ({ value: s, label: s.charAt(0) + s.slice(1).toLowerCase(), count: statusCount(s) })),
          ]}
        />
      </div>

      <div className="card relative overflow-x-auto">
        <table className="w-full min-w-[820px] border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
              <th scope="col" className="p-4 font-semibold">Contact</th>
              <th scope="col" className="w-1/2 p-4 font-semibold">Message</th>
              <th scope="col" className="p-4 font-semibold">Received</th>
              <th scope="col" className="p-4 font-semibold">Status</th>
              <th scope="col" className="p-4 font-semibold"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {enquiries.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-8 text-center text-slate-500">
                  {filtered ? (
                    <>No enquiries match these filters. <Link href={BASE} className="font-semibold text-teal-700 underline">Clear filters</Link></>
                  ) : 'No enquiries yet.'}
                </td>
              </tr>
            ) : (
              enquiries.map((enq) => (
                <tr key={enq.id} className="align-top transition-colors hover:bg-slate-50">
                  <td className="p-4">
                    <div className="font-medium text-slate-900">{enq.name}</div>
                    <a href={`mailto:${enq.email}`} className="block break-all text-sm text-slate-500 hover:underline">{enq.email}</a>
                    {enq.phone && enq.phone !== '-' && (
                      <a href={telHref(enq.phone)} className="block text-sm text-teal-700 hover:underline">{enq.phone}</a>
                    )}
                  </td>
                  <td className="p-4">
                    <span className={`mb-2 inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${TYPE_STYLE[enq.type] ?? TYPE_STYLE.CONTACT}`}>{typeLabel(enq.type)}</span>
                    <p className="whitespace-pre-wrap break-words text-slate-700">{enq.message}</p>
                  </td>
                  <td className="p-4 text-sm text-slate-500">{formatClinicDate(enq.createdAt, true)}</td>
                  <td className="p-4">
                    <EnquiryStatusSelect key={`${enq.id}-${enq.status}`} id={enq.id} status={enq.status} name={enq.name} />
                  </td>
                  <td className="p-4 text-right">
                    <ConfirmDeleteButton
                      onDelete={deleteEnquiry.bind(null, enq.id)}
                      label={`Delete enquiry from ${enq.name}`}
                      confirmText={`Delete this ${typeLabel(enq.type).toLowerCase()} from ${enq.name}? This cannot be undone.`}
                    />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <Pagination base={BASE} params={params} page={page} pageCount={pageCount} total={total} />
    </div>
  );
}
