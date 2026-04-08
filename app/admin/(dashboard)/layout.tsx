import { AdminSidebar } from '@/components/AdminSidebar';

export default function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="adminPanel">
      <AdminSidebar />
      <div className="adminPanel__stage">
        <div className="adminPanel__glow" aria-hidden />
        <main className="adminPanel__main">{children}</main>
      </div>
    </div>
  );
}
