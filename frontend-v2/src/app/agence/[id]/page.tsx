import { useState } from "react";

const renderAgencesInfos = () => (
	<div className="flex flex-col">
		<p>Nom : Mon agence</p>
		<p>Contact : Mon agence</p>
		<p>Email : Mon agence</p>
		<p>Date d'etablissement : Mon agence</p>

		<div className="mt-10">
			<p>Description</p>
			<p className="mt-2">
				Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis voluptatibus quia expedita aliquam delectus asperiores animi assumenda! Architecto ducimus libero,
				voluptatem alias voluptas, cum, ab magnam quibusdam dolores blanditiis harum.
			</p>
		</div>
	</div>
);


const renderAgenceMembers = () => (
	<div className="grid grid-col-4">
		<div>
            Agent 1
        </div>
        <div>
            Agent 1
        </div>
        <div>
            Agent 1
        </div>
	</div>
);




const renderAgenceProjects = () => (
	<div className="grid grid-col-4">
		<div>
            Project 1
        </div>
        <div>
            Project 1
        </div>
        <div>
            Project 1
        </div>
	</div>
);





export default function MyAgencyPage() {
	const { agence, loading } = useCurrentAgence();

	if (loading) {
		return "Chargement ...";
	}
	return (
		<main className="w-full min-h-screen">
			<section className="bg-red-300 h-[300px] rounded-lg shadow relative">
				<div className="absolute bottom-4 bg-white/90 py-2 px-7 rounded-xl left-[10%] sm:left-[18%] md:left-[26%] lg:left-[31%] flex flex-row items-center gap-5">
					<p className="border-r pr-3">Accueil</p>
					<p className="border-r pr-3 ">Projets</p>
					<p className="border-r pr-3">Agents</p>
					<p className="">Souscriptions</p>
				</div>
			</section>

			<section className="bg-white w-full mt-5 grid grid-cols-5 gap-3">
				<div className="hidden sm:flex sm:flex-col md:col-span-1">
					<div className="shadow border rounded-lg w-full relative p-2">
						<img src={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlUuz6Qm7TzHElDzsCUNsBo6VW-Gte0a0Iww&s"} className="w-full rounded-lg object-cover border" />
					</div>
				</div>
				<div className="col-span-4 px-3">
					{renderAgencesInfos()}
                    {renderAgenceMembers()}
				</div>
			</section>
		</main>
	);
}
