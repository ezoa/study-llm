import { useDefaultModalStore } from "@/store/useDefaultModalStore";


interface DeleteDefaultdialogProps {
	title?: string;
	message?: string;
	buttonText? : string
	onDelete: () => void;
}

export function DeleteDefaultdialog({ message, title, onDelete, buttonText }: DeleteDefaultdialogProps) {
	const { hideModal } = useDefaultModalStore();

	return (
		<div className="flex flex-col">
			{title && <h3 className="text-lg font-semibold">{title}</h3>}
			{message && <p className="">{message}</p>}

			<section className="w-full flex flex-row gap-3 mt-5 justify-end">
				<button className="cursor-pointer text-black px-3 py-1.5 bg-slate-100 rounded" onClick={hideModal}>
					Annuler
				</button>
				<button className="cursor-pointer text-white px-3 py-1.5 bg-red-600 rounded font-semibold" onClick={() => {
						onDelete()
						hideModal()
					}}>
					{buttonText ?? "Supprimer"}
				</button>
			</section>
		</div>
	);
}
