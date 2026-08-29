import { useEffect, useState } from "react";
import { getUserSession } from "@/lib/getUserSession";
import { connectedButton, disconnectedButton } from "./components";
import { useRouter } from "next/navigation";
import { ROUTER } from "@/lib/router";
import { IUserDto } from "@/types/user";

export default function SimpleNavBar() {
	const router = useRouter();
	const [user, setUser] = useState<IUserDto | null>(null);

	useEffect(() => {
		(async () => {
			const session = await getUserSession();
			setUser(session);
		})();
	}, []);

	const versHome = () => {
			router.push(ROUTER.HOME);
		}
	return (
		<section className="w-full flex flex-row justify-between items-center">
			<div className="hidden sm:flex md:col-span-2 xl:col-span-4" onClick={versHome}>
			<img src="/images/logo2.png" width={120} alt="" />
			</div>
			{/* Example usage: {user ? connectedButton() : disconnectedButton()} */}
		</section>
	);
}
