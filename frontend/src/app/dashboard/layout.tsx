'use client';

import { AppSidebar } from "@/components/layout/dashboard/app-sidebar";
import { PageLoader } from "@/components/ui/LoadingWrapper/page-loader";
import { ModalRenderer } from "@/components/ui/modals/modal-renderer";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/shadcn/sidebar";
import { useAdminConnexion } from "@/hooks/auth/useAdminConnexion";
import { ROUTER } from "@/lib/router";
import { useRouter } from "next/navigation";

export default function DashboardLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {

	/**
	 * const router = useRouter();
		const { isAdminConnected, loading } = useAdminConnexion();
		if (loading) {
			return <PageLoader/>;
		}
		if (!isAdminConnected) {
			router.push(ROUTER.DASHBOARD_AUTH);
			return;
		}
	 */
	return (
		<>
			<SidebarProvider>
				<AppSidebar />
				<SidebarInset>{children}</SidebarInset>
			</SidebarProvider>
			<ModalRenderer />
		</>
	);
}
