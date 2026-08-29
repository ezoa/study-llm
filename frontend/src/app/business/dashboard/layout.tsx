import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarFooter, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarInset } from "@/components/ui/shadcn/sidebar";
import { DialogRenderer } from "@/components/ui/dialog/DialogRenderer";
import { ModalRenderer } from "@/components/ui/modals/modal-renderer";
import { LogOut, Home, BookOpen, User, Calendar } from "lucide-react";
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
        <Sidebar variant="inset">
          <SidebarHeader>
            <div className="flex items-center gap-2 p-4">
              <img src="/images/emblem.png" alt="Logo" className="w-8 h-8 rounded" />
              <span className="font-bold text-lg">Baracah Agent</span>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/business/dashboard">
                    <Home className="mr-2" /> Tableau de bord
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/business/dashboard/proprietes">
                    <BookOpen className="mr-2" /> Propriétés
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/business/dashboard/reservations">
                    <Calendar className="mr-2" /> Réservations
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/business/dashboard/profil">
                    <User className="mr-2" /> Profil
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
                    <LogOut className="mr-2" /> Déconnexion
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
          <main className="min-h-screen bg-gray-50 p-4">
            {children}
          </main>
        </SidebarInset>
      </SidebarProvider>
      <ModalRenderer />
    </>
  );
} 