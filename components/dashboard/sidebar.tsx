"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/shared/logo";
import { LogoutButton } from "@/components/auth/logout-button";
import { cn } from "@/lib/utils";

export interface SidebarItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  /** Número opcional que se muestra a la derecha (p. ej. tareas pendientes). */
  badge?: number;
}

interface DashboardSidebarProps {
  role: string;
  userName: string;
  items: SidebarItem[];
}

export function DashboardSidebar({ role, userName, items }: DashboardSidebarProps) {
  const pathname = usePathname();
  return (
    <aside data-app-sidebar className="w-60 shrink-0 border-r border-rule bg-white flex flex-col h-screen sticky top-0">
      <div className="px-5 h-16 flex items-center border-b border-rule">
        <Link href="/" aria-label="Inicio">
          <Logo className="h-6" />
        </Link>
      </div>

      <div className="px-5 py-4">
        <p className="text-[10px] uppercase tracking-wider text-muted">{role}</p>
        <p className="text-sm text-ink font-medium truncate">{userName}</p>
      </div>

      <nav className="px-3 flex-1 space-y-0.5">
        {items.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-2.5 px-2.5 py-2 rounded text-sm transition-colors",
                active
                  ? "bg-navy-50 text-navy font-medium"
                  : "text-muted hover:bg-paper hover:text-ink"
              )}
            >
              <span className="shrink-0 [&>svg]:h-4 [&>svg]:w-4">{item.icon}</span>
              <span className="flex-1">{item.label}</span>
              {item.badge ? (
                <span className="rounded-full bg-mint px-1.5 py-0.5 text-[11px] font-semibold leading-none text-navy tabular-nums">
                  {item.badge}
                </span>
              ) : null}
            </Link>
          );
        })}
      </nav>

      <div className="px-3 py-4 border-t border-rule">
        <LogoutButton />
      </div>
    </aside>
  );
}
