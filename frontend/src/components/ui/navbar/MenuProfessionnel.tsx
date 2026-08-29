export default function MenuProfessionnel() {
	return (
		<section className="grid grid-cols-2 gap-5" style={{ zIndex : 999999 }}>
			<section className="col-span-1 grid grid-cols-2 gap-7 ">
				<div>
					<h2 className="text-[var(--primary-color)] text-xl mb-5">Agences</h2>
					<ul>
						<li className="px-2 py-1.5 hover:bg-gray-100 hover:rounded-lg cursor-pointer hover:underline">Ajouter mon agence</li>
						<li className="px-2 py-1.5 hover:bg-gray-100 hover:rounded-lg cursor-pointer hover:underline">Rejoindre une agence</li>
						<li className="px-2 py-1.5 hover:bg-gray-100 hover:rounded-lg cursor-pointer hover:underline">Nos offres pour les agences</li>
					</ul>
				</div>
				<div>
					<img className="rounded-lg" src="https://cdn.centris.ca/public/qc/consumersite/images/menu/blog_guide-locataire.jpg" alt="" />
				</div>
			</section>
			<section className="col-span-1 grid grid-cols-2 ">
				<div className="rounded">
					<img className="rounded-lg" src="https://cdn.centris.ca/public/qc/consumersite/images/menu/blog_enquete-prelocation.jpg" alt="" />
				</div>
				<div>
					<h2 className="text-[var(--primary-color)] text-xl mb-5">Promotions immobilieres</h2>
					<ul>
						<li className="px-2 py-1.5 hover:bg-gray-100 hover:rounded-lg cursor-pointer hover:underline">Ajouter une promotion</li>
						<li className="px-2 py-1.5 hover:bg-gray-100 hover:rounded-lg cursor-pointer hover:underline">Nos offres pour les promotions immobilieres</li>
						<li className="px-2 py-1.5 hover:bg-gray-100 hover:rounded-lg cursor-pointer hover:underline">Connexion</li>
					</ul>
				</div>
			</section>

			<section className="col-span-2 border-t flex flex-row gap-7 justify-between pt-2">
				<h3 className="font-semibold text-[var(--primary-color)]  ">Tu ne sais pas dans quel groupe t'inscrire ?</h3>
				<p>Consulte notre guide et obtient toutes les informations sur le profil te correspondant</p>
				<div>
					<button className="cursor-pointer rounded-full px-2 py-1.5 border-2 border-[var(--primary-color)] text-[var(--primary-color)] w-[150px]">Consulter le guide</button>
				</div>
			</section>
		</section>
	);
}
