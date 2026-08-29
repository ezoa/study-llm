import { useDefaultModalStore } from "@/store/useDefaultModalStore";
import { IOfferTypeDto } from "@/types/offer";
import { useOfferTypeForm } from "../hooks/useOfferTypeForm";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/shadcn/form";
import { LineMdLoadingLoop } from "@/components/ui/icons/loading-animation";

interface OfferTypeFormProps {
	title: string;
	data: IOfferTypeDto;
	shouldReload?: () => void;
}

export const OfferTypeForm: React.FC<OfferTypeFormProps> = ({ data, title , shouldReload}) => {
	const { form, onAdd, onUpdate, loading } = useOfferTypeForm(data);
	const { hideModal } = useDefaultModalStore();

	const onSubmit = async (formValues : any) => {
		if (data) {
			await onUpdate(data, formValues)
		} else {
			await onAdd(formValues);
		}
		hideModal()
		if (shouldReload) {
			shouldReload()
		}
		
	}

	return (
		<div className="flex flex-col">
			<h3 className="text-lg font-semibold mb-10">{title}</h3>
			<Form {...form}>
				<form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5 ">
					<FormField
						control={form.control}
						name="title"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Nom</FormLabel>
								<FormControl>
									<p className="bg-slate-100 p-2 border rounded-lg ">
										<input type="text" {...field} className="outline-none bg-gray-100 w-full" placeholder="nom du type" />
									</p>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					{/* discountPercent */}
					<FormField
						control={form.control}
						name="discountPercent"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Pourcentage de reduction</FormLabel>
								<FormControl>
									<p className="bg-slate-100 p-2 border rounded-lg ">
										<input type="number" {...field} className="outline-none bg-gray-100 w-full" max={100} min={0} placeholder="Mot de passe" />
									</p>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					{/* monthAggregate */}
					<FormField
						control={form.control}
						name="monthAggregate"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Durée de validité</FormLabel>
								<FormControl>
									<p className="bg-slate-100 p-2 border rounded-lg ">
										<input type="number" {...field} className="outline-none bg-gray-100 w-full" max={12} min={0.1} step={0.1} placeholder="Mot de passe" />
									</p>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					<section className="w-full flex flex-row gap-3 mt-5 justify-end">
						<button type="button" className="cursor-pointer text-black px-3 py-1.5 bg-slate-100 rounded" onClick={hideModal}>
							Annuler
						</button>
						<button type="submit" className="cursor-pointer text-white px-3 py-1.5 bg-green-600 rounded font-semibold">
							{loading && <LineMdLoadingLoop />}
							{!loading && "Enregistrer"}
						</button>
					</section>

				</form>
			</Form>
		</div>
	);
};
