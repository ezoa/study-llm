'use client';

import { ROUTER } from "@/lib/router";
import { CheckCircle, MapPinHouse, MapPinned } from "lucide-react";
import Link from "next/link";

export default function InscriptionCompletePage() {
	return (
		<div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted p-6 md:p-10">
			<div className="flex w-full max-w-sm flex-col gap-6">
				<a href="#" className="flex items-center gap-2 self-center font-medium">
					<div className="flex items-center justify-center rounded text-primary-foreground">
						<CheckCircle className="w-16 h-16 text-green-500 animate-success" />
					</div>
				</a>
				<p className="text-2xl font-bold text-center text-gray-900 mb-4">Inscription reussie !</p>
			</div>

			<section className="flex flex-col gap-2">
				<Link href={ROUTER.HOME}>
					<div className="cursor-pointer border-b flex flex-row gap-2 items-center pb-3">
						<p className="p-2 rounded-lg bg-green-200 text-green-500">
							<MapPinned />
						</p>
						<p className="font-semibold text-lg">Rechercher une propriété</p>
					</div>
				</Link>

				<Link href={ROUTER.USER_CREATE_PROPRIETE}>
					<div className="cursor-pointer  border-b flex flex-row gap-2 items-center pb-3">
						<p className="p-2 rounded-lg bg-red-200 text-red-500">
							<MapPinHouse />
						</p>
						<p className="font-semibold text-lg">Publier une propriété</p>
					</div>
				</Link>
			</section>
		</div>
	);
}
