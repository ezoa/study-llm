import { Mail, Phone } from "lucide-react";

const renderAgencesInfos = () => (
	<div className="flex flex-col">
		<h1 className="text-3xl mb-5"> Mon agence</h1>
		<p className="flex flex-row gap-3 items-center">
			{" "}
			<Phone size={19} /> <span className="text-lg">0777597758</span>
		</p>
		<p className="flex flex-row gap-3 items-center">
			{" "}
			<Mail size={19} /> <span className="text-lg">mon-agence@mail.com</span>
		</p>
		<p className="mt-3">Ouvert depuis : 22/10/2005</p>

		<div className="mt-10">
			<p className="text-lg">Description</p>
			<p className="mt-2 text-base">
				Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis voluptatibus quia expedita aliquam delectus asperiores animi assumenda! Architecto ducimus libero,
				voluptatem alias voluptas, cum, ab magnam quibusdam dolores blanditiis harum.
			</p>
		</div>
	</div>
);

const renderAgenceMembers = () => (
	<div className="mt-10">
		<p className="text-lg">Agents</p>
		<div className="grid grid-cols-4">
			<div className="col-span-1">Agent 1</div>
			<div className="col-span-1">Agent 1</div>
			<div className="col-span-1">Agent 1</div>
		</div>
	</div>
);

const renderAgenceProjects = () => (
	<div className="mt-10">
		<p className="text-lg">Projets</p>
		<div className="grid grid-cols-4">
			<div className="col-span-1">Projet 1</div>
			<div className="col-span-1">Projet 1</div>
			<div className="col-span-1">Projet 1</div>
		</div>
	</div>
);

export default function MyAgencyPage() {
	//const { agence, loading } = useCurrentAgence();

	return (
		<main className="w-full min-h-screen">
			<section className="bg-slate-500 h-[310px] shadow relative"></section>

			<section className="relative top-[-100px] bg-white max-w-7xl p-5 rounded mx-auto mt-5 grid grid-cols-5 gap-3">
				<div className="hidden sm:flex sm:flex-col md:col-span-1">
					<div className="shadow border rounded-lg w-full relative p-2">
						<img alt="sdf" src={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlUuz6Qm7TzHElDzsCUNsBo6VW-Gte0a0Iww&s"} className="w-full rounded-lg object-cover border" />
					</div>
				</div>
				<div className="col-span-4 px-3">
					<div className="flex flex-row text-xl mb-10">
						<p className="border-r px-5">Accueil</p>
						<p className="border-r px-5 ">Projets</p>
						<p className="border-r px-5">Agents</p>
					</div>
					{renderAgencesInfos()}
					{renderAgenceMembers()}
					{renderAgenceProjects()}
				</div>
			</section>
		</main>
	);
}
/**
 * <div className="absolute bottom-4 bg-white/90 py-2 px-7 rounded-xl left-[10%] sm:left-[18%] md:left-[26%] lg:left-[31%] flex flex-row items-center gap-5">
					<p className="border-r pr-3">Accueil</p>
					<p className="border-r pr-3 ">Projets</p>
					<p className="border-r pr-3">Agents</p>
					<p className="">Souscriptions</p>
				</div>
 */
