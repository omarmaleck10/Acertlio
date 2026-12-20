import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAcademyAccess } from "@/lib/academies/access";
import { AcademyAccessEnded } from "@/components/academia/academy-access-ended";

import { DashboardSidebar, SidebarItem } from "@/components/dashboard/sidebar";
import { getCurrentUser } from "@/lib/supabase/user";
import { countPendingWritings } from "@/lib/writing/teacher-scope";
import { LayoutDashboard, Users, ClipboardCheck, FileText, BarChart3, ClipboardList, Users2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Panel profesor",
  robots: { index: false, follow: false },
};

const items: SidebarItem[] = [
  { label: "Resumen", href: "/profesor", icon: <LayoutDashboard /> },
  { label: "Alumnos", href: "/profesor/alumnos", icon: <Users /> },
  { label: "Grupos", href: "/profesor/grupos", icon: <Users2 /> },
  { label: "Asignaciones", href: "/profesor/asignaciones", icon: <ClipboardList /> },
  { label: "Simulacros", href: "/profesor/simulacros", icon: <ClipboardCheck /> },
  { label: "Writings", href: "/profesor/writing", icon: <FileText /> },
  { label: "Estadísticas", href: "/profesor/estadisticas", icon: <BarChart3 /> },
];

export default async function ProfesorLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const access = await getAcademyAccess(user.profile.academy_id);
  if (access.blocked) {
    return (
      <AcademyAccessEnded role="teacher" academyName={access.academyName} trialEndsAt={access.trialEndsAt} />
    );
  }

  const displayName = user.profile.full_name || user.email;
  const pending = await countPendingWritings(user.profile).catch(() => 0);
  const navItems = items.map((i) => (i.href === "/profesor/writing" ? { ...i, badge: pending } : i));

  return (
    <div className="flex bg-paper min-h-screen">
      <DashboardSidebar role="Profesor" userName={displayName} items={navItems} />
      <main className="flex-1 min-w-0">{children}</main>
    </div>
  );
}
