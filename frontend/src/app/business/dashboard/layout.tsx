import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarFooter, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarInset } from "@/components/ui/shadcn/sidebar";
import { DialogRenderer } from "@/components/ui/dialog/DialogRenderer";
import { ModalRenderer } from "@/components/ui/modals/modal-renderer";
import { LogOut, Home, BookOpen, User, Calendar, Eye, Users, Building2, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function AgentDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <DialogRenderer />
      <SidebarProvider>
        <Sidebar variant="inset" className="bg-white shadow-lg font-[var(--font-onest-sans)] text-gray-900 border-r border-gray-200 min-h-screen">
          <SidebarHeader>
            <div className="flex items-center bg-white gap-3 p-6 border-b border-gray-100">
              <img src="/images/emblem.png" alt="Logo" className="w-10 h-10 rounded shadow" />
              <span className="font-extrabold text-2xl tracking-tight">Baracah Agent</span>
            </div>
          </SidebarHeader>
          <SidebarContent className="bg-white">
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/business/dashboard">
                    <Home className="mr-3" /> <span className="font-semibold">Tableau de bord</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/business/dashboard/agents">
                    <Users className="mr-3" /> <span className="font-semibold">Agents</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/business/dashboard/projets">
                    <Building2 className="mr-3" /> <span className="font-semibold">Projets immobiliers</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/business/dashboard/mon-agence">
                    <ShieldCheck className="mr-3" /> <span className="font-semibold">Mon agence</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/business/dashboard/proprietes">
                    <BookOpen className="mr-3" /> <span className="font-semibold">Propriétés</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/business/dashboard/reservations">
                    <Calendar className="mr-3" /> <span className="font-semibold">Réservations</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/business/dashboard/visites">
                    <Eye className="mr-3" /> <span className="font-semibold">Visites</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/business/dashboard/profil">
                    <User className="mr-3" /> <span className="font-semibold">Profil</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/logout">
                    <LogOut className="mr-3" /> <span className="font-semibold">Déconnexion</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
          <main className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 p-8 font-[var(--font-onest-sans)] text-gray-900">
            {children}
          </main>
        </SidebarInset>
      </SidebarProvider>
      <ModalRenderer />
    </>
  );
} 