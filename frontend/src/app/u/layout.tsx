'use client';
import FooterPage from "@/components/layout/Footer";
import UserSpaceNavBar from "@/components/layout/Navbar/user-space-mavbar";
import { PageLoader } from "@/components/ui/LoadingWrapper/page-loader";
import { ModalRenderer } from "@/components/ui/modals/modal-renderer";
import { useUserConnexion } from "@/hooks/useUserConnexion";
import { ROUTER } from "@/lib/router";
import { useRouter } from "next/navigation";

export default function UserSpaceLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const router = useRouter();
	const { isUserConnected, loading } = useUserConnexion();
	if (loading) {
		return <PageLoader />;
	}
	if (!isUserConnected) {
		router.push(ROUTER.CONNEXION);
		return;
	}
	return (
		<>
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
