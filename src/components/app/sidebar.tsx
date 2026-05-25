"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  MessageSquareText,
  FileText,
  History,
  LayoutDashboard,
  Settings,
  LogOut,
  Lock,
} from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { logoutAction } from "@/lib/auth/actions";
import type { SessionUser } from "@/lib/types";

const baseNav = [
  { href: "/app/chat", label: "Room Chat", icon: MessageSquareText },
  { href: "/app/offers", label: "Penawaran", icon: FileText },
];

const ownerNav = [
  { href: "/app/history", label: "Riwayat", icon: History, ownerOnly: true },
  { href: "/app/dashboard", label: "Dashboard", icon: LayoutDashboard, ownerOnly: true },
];

export function Sidebar({ user }: { user: SessionUser }) {
  const pathname = usePathname();
  const isOwner = user.role === "owner";

  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-border bg-white">
      <div className="flex h-16 items-center border-b border-border px-5">
        <Link href="/app/chat">
          <Logo />
        </Link>
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {baseNav.map((item) => (
          <NavLink key={item.href} {...item} active={pathname.startsWith(item.href)} />
        ))}

        <p className="px-3 pb-1 pt-4 text-xs font-semibold uppercase tracking-wider text-ink-soft/70">
          Khusus Owner
        </p>
        {ownerNav.map((item) =>
          isOwner ? (
            <NavLink
              key={item.href}
              {...item}
              active={pathname.startsWith(item.href)}
            />
          ) : (
            <LockedLink key={item.href} label={item.label} icon={item.icon} />
          ),
        )}
      </nav>

      <div className="border-t border-border p-3">
        <Link
          href="/app/settings"
          className={cn(
            "mb-1 flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-ink transition-colors hover:bg-surface-muted",
            pathname.startsWith("/app/settings") && "bg-surface-muted",
          )}
        >
          <Settings className="h-4 w-4" /> Pengaturan
        </Link>

        <div className="flex items-center gap-3 rounded-lg px-3 py-2">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-blue-dark text-xs font-semibold text-white">
            {user.avatarInitials}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-blue-dark">
              {user.name}
            </p>
            <Badge tone={isOwner ? "blue" : "green"} className="mt-0.5">
              {isOwner ? "Owner" : "CS"}
            </Badge>
          </div>
        </div>

        <form action={logoutAction}>
          <button
            type="submit"
            className="mt-1 flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-ink-soft transition-colors hover:bg-red-50 hover:text-red-600"
          >
            <LogOut className="h-4 w-4" /> Keluar
          </button>
        </form>
      </div>
    </aside>
  );
}

function NavLink({
  href,
  label,
  icon: Icon,
  active,
}: {
  href: string;
  label: string;
  icon: React.ElementType;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
        active
          ? "bg-brand-soft text-brand-strong"
          : "text-ink hover:bg-surface-muted",
      )}
    >
      <Icon className="h-4 w-4" />
      {label}
    </Link>
  );
}

/** Tautan terkunci untuk CS — terlihat tapi tak bisa diklik (sinyal RBAC). */
function LockedLink({
  label,
  icon: Icon,
}: {
  label: string;
  icon: React.ElementType;
}) {
  return (
    <div
      className="flex cursor-not-allowed items-center gap-3 rounded-lg px-3 py-2 text-sm text-ink-soft/50"
      title="Khusus Owner"
    >
      <Icon className="h-4 w-4" />
      <span className="flex-1">{label}</span>
      <Lock className="h-3.5 w-3.5" />
    </div>
  );
}
