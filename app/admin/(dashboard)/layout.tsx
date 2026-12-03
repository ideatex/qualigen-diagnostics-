import { requireAdminPage } from "@/lib/admin-auth";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAdminPage();

  return (
    <div className="min-h-screen bg-slate-50">
      <AdminSidebar />
      <main id="main-content" className="min-h-screen md:ml-64">
        <div className="p-4 pt-20 sm:p-6 sm:pt-20 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
