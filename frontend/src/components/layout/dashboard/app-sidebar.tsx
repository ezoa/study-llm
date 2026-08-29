"use client";

import * as React from "react";
import { BookOpen, Bot, Command, Frame, LifeBuoy, Map, PieChart, Send, Settings2, SquareTerminal , Loader} from "lucide-react";

import { NavMain } from "@/components/layout/dashboard/nav-main";
import { NavProjects } from "@/components/layout/dashboard/nav-projects";
import { NavSecondary } from "@/components/layout/dashboard/nav-secondary";
import { NavUser } from "@/components/layout/dashboard/nav-user";
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/shadcn/sidebar";
import { IAdminDto } from "@/types/admin";
import { useAdminConnexion } from "@/hooks/auth/useAdminConnexion";

const data = (user: IAdminDto | null) => {
	return {
		user: {
			name: user?.firstName ?? "non défini",
			email: user?.email ?? "non défini",
			avatar: "/avatars/shadcn.jpg",
		},
		navMain: [
			{
				title: "Utilisateurs",
				url: "/dashboard/client",
				icon: Bot,
				items: [
					{
						title: "Visiteurs",
						url: "/dashboard/client",
					},
					{
						title: "Proprietaires",
						url: "/dashboard/owner",
					},
					{
						title: "Agences",
						url: "/dashboard/agence",
					},
					{
						title: "Administrateurs",
						url: "/dashboard/admin",
					},
				],
			},
			{
				title: "Propriétés",
				url: "/dashboard/propriete",
				icon: BookOpen,
				items: [
					{
						title: "Propriétés",
						url: "/dashboard/propriete",
					},
					{
						title: "Reservations",
						url: "/dashboard/reservation",
					},
					{
						title: "Demandes de visites",
						url: "/dashboard/visites",
					},
					{
						title: "Historique",
						url: "/dashboard/historique",
					},
				],
			},
			{
				title: "Parametres",
				url: "/dashboard/type-propriete",
				icon: Settings2,
				items: [
					{
						title: "Types de propriétés", // gestion des zones, des marques et models
						url: "/dashboard/type-propriete",
					},
					{
						title: "Commodités",
						url: "/dashboard/commodites",
					},
					{
						title: "Offres",
						url: "/dashboard/offers",
					},
					{
						title: "Type offres",
						url: "/dashboard/offer-types",
					},
					{
						title: "Codes promo",
						url: "/dashboard/promotions",
					},
				],
			},
		],
		navSecondary: [
			{
				title: "Agences",
				url: "/dashboard/agence",
				icon: LifeBuoy,
			},
		],
		projects: [
			{
				name: "Transactions",
				url: "/dashboard/transaction",
				icon: Frame,
			},
			{
				name: "Statistiques",
				url: "#",
				icon: PieChart,
			},
		],
	};
};
const sideBarHeader = (
	<SidebarHeader>
		<SidebarMenu>
			<SidebarMenuItem>
				<SidebarMenuButton size="lg" asChild>
					<a href="/dashboard">
						<div className="flex aspect-square size-8 items-center justify-center rounded-lg">
							<img src="/images/emblem.png" alt="" />
						</div>
						<div className="grid flex-1 text-left text-sm leading-tight">
							<span className="truncate font-semibold">Baracah</span>
							<span className="truncate text-xs">Administration</span>
						</div>
					</a>
				</SidebarMenuButton>
			</SidebarMenuItem>
		</SidebarMenu>
	</SidebarHeader>
);
export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
	const { isAdminConnected, loading, adminConnected } = useAdminConnexion();

	
	const objectInfos = data(adminConnected);
	return (
		<Sidebar variant="inset" {...props}>
			{sideBarHeader}
			<SidebarContent>
				<NavMain items={objectInfos.navMain} />
				<NavProjects projects={objectInfos.projects} />
				<NavSecondary items={objectInfos.navSecondary} className="mt-auto" />
			</SidebarContent>
			<SidebarFooter>
				<NavUser user={objectInfos.user} />
			</SidebarFooter>
		</Sidebar>
	);
}
