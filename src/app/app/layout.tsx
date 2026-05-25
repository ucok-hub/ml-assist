import { requireUser } from "@/lib/auth/guard";
import { Sidebar } from "@/components/app/sidebar";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireUser();

  return (
    <div className="flex h-screen overflow-hidden bg-surface-muted">
      <div className="hidden md:flex">
        <Sidebar user={user} />
      </div>
      <main className="flex-1 overflow-y-auto">{children}</main>
    </div>
  );
}
