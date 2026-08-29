import { useUserConnexion } from "@/hooks/useUserConnexion";
import { connectedButton, disconnectedButton } from "./components";
import Link from "next/link";
import { ROUTER } from "@/lib/router";
import { useRouter } from "next/navigation";

export default function UserSpaceNavBar() {
	const router = useRouter();
	const { isUserOwner, logout, userConnected } = useUserConnexion();

	const versHome = () => {
		router.push(ROUTER.HOME);
	};
	return (
		<section className="w-full flex flex-row justify-between items-center">
			<div className="flex" onClick={versHome}>
				<img src="/images/logo2.png" width={120} alt="" />
			</div>

			<div className="hidden lg:flex flex-row gap-6 items-center">
				<Link href={ROUTER.USER_HOME}>
					<p className="cursor-pointer font-semibold text-gray-600">Resumé</p>
				</Link>
				<Link href={ROUTER.USER_VISITES}>
					<p className="cursor-pointer font-semibold text-gray-600">Mes visites</p>
				</Link>
				<Link href={ROUTER.USER_RESERVATION}>
					<p className="cursor-pointer font-semibold text-gray-600">Mes reservations</p>
				</Link>

				{!isUserOwner && (
					<Link href={ROUTER.USER_PROPRIETE}>
						<p className="cursor-pointer font-semibold text-gray-600">Mes propriétés</p>
					</Link>
				)}
				{!isUserOwner && (
					<Link href={ROUTER.USER_AGENCY}>
						<p className="cursor-pointer font-semibold text-gray-600">Mon agence</p>
					</Link>
				)}
			</div>

			<div className="flex">{connectedButton(logout, userConnected)}</div>
		</section>
	);
}
