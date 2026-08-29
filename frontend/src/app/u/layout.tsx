import FooterPage from "@/components/layout/Footer";
import UserSpaceNavBar from "@/components/layout/Navbar/user-space-mavbar";
import { ModalRenderer } from "@/components/ui/modals/modal-renderer";
import { getUserSession } from "@/lib/getUserSession";
import ClientUserHydrator from "@/components/ClientUserHydrator";
import { ROUTER } from "@/lib/router";
import { redirect } from "next/navigation";

export default async function UserSpaceLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const user = await getUserSession();
	// If not authenticated, redirect to login screen
	if (!user) {
		redirect(ROUTER.CONNEXION);
	}
	return (
		<>
			<ClientUserHydrator user={user} />
			<main className="min-h-screen- w-full bg-white">
				<div className="w-full p-5 shadow">
					<UserSpaceNavBar />
				</div>
				<section className="max-w-6xl mx-auto px-4 sm:px-8 py-6 flex-grow">{children}</section>
				<FooterPage />
			</main>
			<ModalRenderer />
		</>
	);
}
