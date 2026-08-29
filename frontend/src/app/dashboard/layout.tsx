import { AppSidebar } from "@/components/layout/dashboard/app-sidebar";
import { ModalRenderer } from "@/components/ui/modals/modal-renderer";
import { SidebarInset, SidebarProvider } from "@/components/ui/shadcn/sidebar";
import { getUserSession } from "@/lib/getUserSession";
import ClientUserHydrator from "@/components/ClientUserHydrator";
import { ROUTER } from "@/lib/router";
import { redirect } from "next/navigation";
import { DialogRenderer } from "@/components/ui/dialog/DialogRenderer";

export default async function DashboardLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const user = await getUserSession();
	/**
	 * 
	 * if (!user) {
		redirect(ROUTER.CONNEXION);
	} to remove 
	 
	 */
	return (
		<>
			<DialogRenderer />
			<ClientUserHydrator user={user} />
			<SidebarProvider>
				<AppSidebar />
				<SidebarInset>{children}</SidebarInset>
			</SidebarProvider>
			<ModalRenderer />
		</>
	);
}
