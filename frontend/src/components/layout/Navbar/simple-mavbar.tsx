import { useUserConnexion } from "@/hooks/useUserConnexion";
import { connectedButton, disconnectedButton } from "./components";
import { useRouter } from "next/navigation";
import { ROUTER } from "@/lib/router";

export default function SimpleNavBar() {
	const router = useRouter();
	const { isUserConnected } = useUserConnexion();
	const versHome = () => {
			router.push(ROUTER.HOME);
		}
	return (
		<section className="w-full flex flex-row justify-between items-center">
			<div className="hidden sm:flex md:col-span-2 xl:col-span-4" onClick={versHome}>
				<p className="text-xl font-bold italic">Baracah</p>
			</div>
		</section>
	);
}
