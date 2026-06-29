import AdminSidebar from "@/components/admin/AdminSidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[var(--cream)]" dir="rtl">
      <AdminSidebar />
      <main className="flex-1 p-4 md:p-10 overflow-x-hidden">{children}</main>
    </div>
  );
}
