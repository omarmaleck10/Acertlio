import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { getAcademyAccess } from "@/lib/academies/access";
import { AcademyAccessEnded } from "@/components/academia/academy-access-ended";

import { DashboardSidebar, SidebarItem } from "@/components/dashboard/sidebar";
import { getCurrentUser } from "@/lib/supabase/user";
import {
  LayoutDashboard,
  Ticket,
  GraduationCap,
  Users,
  BarChart3,
  Receipt,
  Settings,
  Users2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Panel academia",
  robots: { index: false, follow: false },
};

const items: SidebarItem[] = [
  { label: "Resumen", href: "/academia", icon: <LayoutDashboard /> },
  { label: "Licencias", href: "/academia/licencias", icon: <Ticket /> },
  { label: "Profesores", href: "/academia/profesores", icon: <Users /> },
  { label: "Alumnos", href: "/academia/alumnos", icon: <GraduationCap /> },
  { label: "Grupos", href: "/academia/grupos", icon: <Users2 /> },
  { label: "Estadísticas", href: "/academia/estadisticas", icon: <BarChart3 /> },
  { label: "Facturación", href: "/academia/facturacion", icon: <Receipt /> },
  { label: "Configuración", href: "/academia/configuracion", icon: <Settings /> },
];

export default async function AcademiaLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  // Fin de prueba sin renovar: solo queda abierta Facturación
  const access = await getAcademyAccess(user.profile.academy_id);
  const pathname = (await headers()).get("x-pathname") ?? "";
  if (access.blocked && !pathname.startsWith("/academia/facturacion")) {
    return (
      <AcademyAccessEnded
        role="academy_admin"
        academyName={access.academyName}
        trialEndsAt={access.trialEndsAt}
      />
    );
  }

  // Cargar el nombre de la academia (respetando RLS)
  const displayName = user.profile.full_name || user.email;

  return (
    <div className="flex bg-paper min-h-screen">
      <DashboardSidebar
        role="Academia"
        userName={displayName}
        items={items}
      />
      <main className="flex-1 min-w-0">{children}</main>
    </div>
  );
}
