'use client';

import { ArrowLeft, Camera, Pencil } from "lucide-react";
import { useState } from "react";
import { AccueilAgence } from "./components/accueil";
import { UpdateAgence } from "./components/detail-update-form";
import { useUserAgenceDetail } from "@/hooks/agency/useUserAgenceDetail";
import { IAgency } from "@/types/agency";
import { UsersAgence } from "./components/users";
import { ProjectAgence } from "./components/project";

export default function MyAgencyPage() {
	const [displaySection, setDisplaySection] = useState(0);
	const { agence, loading } = useUserAgenceDetail();

	if (loading) {
		return "Chargement ...";
	}


	const renderSections = () => {
		if (!agence) {
			return "nous rencontrons des difficultés pour l&apos;affichage des informations de l&apos;agence , veuillez reessayer";
		}
		if (displaySection == 0) {
			return <AccueilAgence agence={agence as IAgency} toggleEdit={() => setDisplaySection(1)} />;
		}
		if (displaySection == 1) {
			return <UpdateAgence agence={agence as IAgency} toggleClose={() => setDisplaySection(0)} />;
		}
		if (displaySection == 2) {
			return <ProjectAgence agence={agence as IAgency} />;
		}
		if (displaySection == 3) {
			return <UsersAgence agence={agence as IAgency} />;
		}
		return <></>;
	};

	return (
		<main className="w-full min-h-screen">
			<section className="bg-red-300 h-[300px] rounded-lg shadow relative">
				<button className="absolute top-4 right-4 bg-white/90 p-2 rounded-full hover:bg-white transition-colors">
					<Camera className="w-5 h-5 text-gray-700" />
				</button>
				<div className="absolute bottom-4 bg-white/90 py-2 px-7 rounded-xl left-[10%] sm:left-[18%] md:left-[26%] lg:left-[31%] flex flex-row items-center gap-5">
					<p onClick={() => setDisplaySection(0)} className="cursor-pointer border-r pr-3">Accueil</p>
					<p onClick={() => setDisplaySection(2)} className="cursor-pointer border-r pr-3 ">Projets</p>
					<p onClick={() => setDisplaySection(3)} className="cursor-pointer border-r pr-3">Agents</p>
					<p onClick={() => setDisplaySection(4)} className="cursor-pointer ">Souscriptions</p>
				</div>
			</section>

			<section className="bg-white w-full mt-5 grid grid-cols-5 gap-3">
				<div className="hidden sm:flex sm:flex-col md:col-span-1">
					<div className="shadow border rounded-lg w-full relative p-2">
						<button className="absolute top-4 border-2 right-4 bg-white/90 p-2 rounded-full hover:bg-white transition-colors">
							<Camera className="w-5 h-5 text-gray-700" />
						</button>
						<img src={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlUuz6Qm7TzHElDzsCUNsBo6VW-Gte0a0Iww&s"} className="w-full rounded-lg object-cover border" />
					</div>
				</div>
				<div className="col-span-4 px-3">
					{renderSections()}
				</div>
			</section>
		</main>
	);
}



