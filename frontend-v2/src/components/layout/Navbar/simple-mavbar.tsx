import { useUserConnexion } from "@/hooks/useUserConnexion";
import { connectedButton, disconnectedButton } from "./components";

export default function SimpleNavBar() {
	const { isUserConnected } = useUserConnexion();
	return (
		<section className="w-full flex flex-row justify-between items-center">
			<div className="hidden sm:flex md:col-span-2 xl:col-span-4">
				<p className="text-xl font-bold italic">Baracah</p>
			</div>
		</section>
	);
}
