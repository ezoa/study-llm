import {
	DropdownMenu,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuSub,
	DropdownMenuSubTrigger,
	DropdownMenuSubContent,
	DropdownMenuPortal,
	DropdownMenuShortcut,
	DropdownMenuTrigger,
	DropdownMenuContent,
	DropdownMenuLabel,
	DropdownMenuGroup,
} from "@/components/ui/shadcn/dropdown-menu";
import { AlignJustify, User } from "lucide-react";
import Link from "next/link";

export const connectedButton = (deconnexionFn: any) => {
	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<div className="flex flex-row items-center gap-2 border py-1 shadow pr-3 rounded-full">
					<div className="p-2 rounded-full bg-gray-100">
						<User size={20} />
					</div>
					<p className="font-semibold min-w-[60px]">Adiko yann</p>
					<AlignJustify />
				</div>
			</DropdownMenuTrigger>
			<DropdownMenuContent className="w-56">
				<DropdownMenuLabel>Mon espace</DropdownMenuLabel>
				<DropdownMenuSeparator />
				<DropdownMenuGroup>
					<Link href="/u">
						<DropdownMenuItem>Accueil</DropdownMenuItem>
					</Link>
					<Link href="/u/profile">
						<DropdownMenuItem>Profil</DropdownMenuItem>
					</Link>
				</DropdownMenuGroup>
				<DropdownMenuSeparator />
				<DropdownMenuItem onClick={deconnexionFn}>Deconnexion</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	);
};
//<Link href="/u">		</Link>
export const disconnectedButton = () => {
	return (
		<Link href="/connexion">
			<div className="cursor-pointer py-2 px-5 border shadow rounded-full font-semibold">Connexion</div>
		</Link>
	);
};
