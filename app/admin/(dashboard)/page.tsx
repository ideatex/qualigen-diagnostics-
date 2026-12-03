import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Calendar, MessageSquare, FileText, Clock, ArrowRight } from "lucide-react";
import { appointmentSlotLabel, formatClinicDate, serviceLabel, todayInClinicTz, ENQUIRY_TYPES } from "@/lib/validation";
import { requireAdminPage } from "@/lib/admin-auth";

export const dynamic = 'force-dynamic';

async function getDashboardData() {
  const todayStart = new Date(`${todayInClinicTz()}T00:00:00+05:30`);
  const tomorrowStart = new Date(todayStart.getTime() + 86400000);
  const [appointments, enquiries, posts, pendingAppointments, newEnquiries, todayAppointments, recentAppointments, recentEnquiries] =
    await Promise.all([
      prisma.appointment.count(),
      prisma.enquiry.count(),
      prisma.blogPost.count(),
      prisma.appointment.count({ where: { status: 'PENDING' } }),
      prisma.enquiry.count({ where: { status: 'NEW' } }),
      prisma.appointment.count({ where: { date: { gte: todayStart, lt: tomorrowStart }, status: { in: ['PENDING', 'CONFIRMED'] } } }),
      prisma.appointment.findMany({ orderBy: { createdAt: 'desc' }, take: 5 }),
      prisma.enquiry.findMany({ orderBy: { createdAt: 'desc' }, take: 5 }),
    ]);

  return { appointments, enquiries, posts, pendingAppointments, newEnquiries, todayAppointments, recentAppointments, recentEnquiries };
}

export default async function AdminDashboard() {
  await requireAdminPage();
  const data = await getDashboardData();

  const cards = [
    { label: "Today's visits", value: data.todayAppointments, icon: Calendar, color: 'bg-navy-50 text-navy-700', href: '/admin/appointments?when=today' },
    { label: 'Pending requests', value: `${data.pendingAppointments} / ${data.appointments}`, icon: Clock, color: 'bg-amber-50 text-amber-700', href: '/admin/appointments?status=PENDING' },
    { label: 'New enquiries', value: `${data.newEnquiries} / ${data.enquiries}`, icon: MessageSquare, color: 'bg-purple-50 text-purple-700', href: '/admin/enquiries?status=NEW' },
    { label: 'Blog Posts', value: data.posts, icon: FileText, color: 'bg-teal-50 text-teal-700', href: '/admin/blog' },
  ];

  return (
    <div>
      <h1 className="mb-8 font-heading text-3xl font-bold text-slate-900">Dashboard</h1>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <Link key={card.label} href={card.href} className="card flex items-center gap-4 p-5 transition-shadow hover:shadow-md">
            <span className={`flex h-12 w-12 items-center justify-center rounded-xl ${card.color}`}>
              <card.icon aria-hidden="true" className="h-6 w-6" />
            </span>
            <div>
              <p className="text-sm font-medium text-slate-500">{card.label}</p>
              <p className="text-2xl font-bold text-slate-900">{card.value}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 xl:grid-cols-2">
        <section className="card p-6" aria-labelledby="recent-appointments">
          <div className="mb-4 flex items-center justify-between">
            <h2 id="recent-appointments" className="text-lg font-bold text-slate-900">Recent appointments</h2>
            <Link href="/admin/appointments" className="link-arrow text-sm">View all <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
          </div>
          {data.recentAppointments.length === 0 ? (
            <p className="text-slate-500">No appointments yet.</p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {data.recentAppointments.map((apt) => (
                <li key={apt.id} className="flex items-start justify-between gap-4 py-3">
                  <div className="min-w-0">
                    <Link href={`/admin/appointments/${apt.id}`} className="font-medium text-slate-900 hover:text-teal-700 hover:underline">{apt.name}</Link>
                    <p className="text-sm text-slate-500">
                      {serviceLabel(apt.service)} · {formatClinicDate(apt.date)}
                      {appointmentSlotLabel(apt) ? `, ${appointmentSlotLabel(apt)}` : ''}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">{apt.status}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card p-6" aria-labelledby="recent-enquiries">
          <div className="mb-4 flex items-center justify-between">
            <h2 id="recent-enquiries" className="text-lg font-bold text-slate-900">Recent enquiries</h2>
            <Link href="/admin/enquiries" className="link-arrow text-sm">View all <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
          </div>
          {data.recentEnquiries.length === 0 ? (
            <p className="text-slate-500">No enquiries yet.</p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {data.recentEnquiries.map((enq) => (
                <li key={enq.id} className="flex items-start justify-between gap-4 py-3">
                  <div className="min-w-0">
                    <p className="font-medium text-slate-900">
                      {enq.name}{' '}
                      <span className="text-xs font-normal text-slate-500">· {ENQUIRY_TYPES.find((t) => t.value === enq.type)?.label ?? enq.type}</span>
                    </p>
                    <p className="line-clamp-1 text-sm text-slate-500">{enq.message}</p>
                  </div>
                  <span className="shrink-0 text-xs text-slate-500">{formatClinicDate(enq.createdAt)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
