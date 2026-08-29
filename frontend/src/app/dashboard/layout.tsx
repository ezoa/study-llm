import { AppSidebar } from "@/components/layout/dashboard/app-sidebar";
import { ModalRenderer } from "@/components/ui/modals/modal-renderer";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/shadcn/breadcrumb";
import { Separator } from "@/components/ui/shadcn/separator";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/shadcn/sidebar";

export default function DashboardLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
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
