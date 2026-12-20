import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAcademyAccess } from "@/lib/academies/access";
import { AcademyAccessEnded } from "@/components/academia/academy-access-ended";

import { DashboardSidebar, SidebarItem } from "@/components/dashboard/sidebar";
import { getCurrentUser } from "@/lib/supabase/user";
import { LayoutDashboard, BookOpenCheck, History, BarChart3, CreditCard, Dumbbell } from "lucide-react";

export const metadata: Metadata = {
  title: "Panel alumno",
  robots: { index: false, follow: false },
};

const baseItems: SidebarItem[] = [
  { label: "Resumen", href: "/alumno", icon: <LayoutDashboard /> },
  { label: "Simulacros", href: "/alumno/simulacros", icon: <BookOpenCheck /> },
  { label: "Práctica", href: "/alumno/practica", icon: <Dumbbell /> },
  { label: "Historial", href: "/alumno/historial", icon: <History /> },
  { label: "Progreso", href: "/alumno/progreso", icon: <BarChart3 /> },
];

export default async function AlumnoLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const displayName = user.profile.full_name || user.email;

  const isIndividual = Boolean(
    (user.profile as unknown as Record<string, unknown>).is_individual
  );

  // Alumno de una academia dada de baja (fin de prueba sin renovar)
  if (!isIndividual && user.profile.academy_id) {
    const access = await getAcademyAccess(user.profile.academy_id);
    if (access.blocked) {
      return (
        <AcademyAccessEnded role="student" academyName={access.academyName} trialEndsAt={access.trialEndsAt} />
      );
    }
  }

  const items: SidebarItem[] = isIndividual
    ? [
        ...baseItems,
        {
          label: "Mi plan",
          href: "/alumno/facturacion",
          icon: <CreditCard />,
        },
      ]
    : baseItems;

  return (
    <div className="flex bg-paper min-h-screen">
      <DashboardSidebar role="Alumno" userName={displayName} items={items} />
      <main className="flex-1 min-w-0">{children}</main>
    </div>
  );
}
