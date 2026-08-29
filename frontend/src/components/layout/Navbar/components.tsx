import {
	DropdownMenu,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
	DropdownMenuContent,
	DropdownMenuLabel,
	DropdownMenuGroup,
} from "@/components/ui/shadcn/dropdown-menu";
import { IUserDto } from "@/types/user";
import { AlignJustify, User, UserRound } from "lucide-react";
import Link from "next/link";

export const connectedButton = (deconnexionFn: any, userInfos: IUserDto | null) => {
	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<div className="cursor-pointer flex flex-row items-center gap-2 border py-1 shadow pr-3 rounded-full">
					<div className="p-2 rounded-full bg-gray-100">
						<User size={18} />
					</div>
					<p className="font-semibold min-w-[60px]">{userInfos?.firstName ?? "non trouvé"} {userInfos?.lastName} </p>
					<AlignJustify size={18} />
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
			<div className="cursor-pointer py-2 px-3  shadow rounded-full bg-[var(--primary-color)] text-white flex flex-row items-center gap-2">
				<span className="font-semibold">Connexion</span>
				<UserRound size={16}/>
			</div>
		</Link>
	);
};
