import AdminShell from "@/components/admin/AdminShell";

export const metadata = {
  title: "لوحة التحكم | Bariko",
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AdminShell>{children}</AdminShell>;
}
