import { useDefaultModalStore } from "@/store/useDefaultModalStore";
import { IOfferDto } from "@/types/offer";
import { useOfferForm } from "../hooks/useOfferForm";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/shadcn/form";
import { LineMdLoadingLoop } from "@/components/ui/icons/loading-animation";
import { Checkbox } from "@/components/ui/shadcn/checkbox";
import { Textarea } from "@/components/ui/shadcn/textarea";

interface OfferFormProps {
	title: string;
	data: IOfferDto;
	shouldReload?: () => void;
}

export const OfferForm: React.FC<OfferFormProps> = ({ data, title, shouldReload }) => {
	const { form, onAdd, onUpdate, loading } = useOfferForm(data);
	const { hideModal } = useDefaultModalStore();

	const onSubmit = async (formValues: any) => {
		if (data) {
			await onUpdate(data, formValues);
		} else {
			await onAdd(formValues);
		}
		hideModal();
		if (shouldReload) {
			shouldReload();
		}
	};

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
										<input type="text" {...field} className="outline-none bg-gray-100 w-full" placeholder="nom de l&apos;offre" />
									</p>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					{/* propertyNumber */}
					<FormField
						control={form.control}
						name="propertyNumber"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Nombre de propriété</FormLabel>
								<FormControl>
									<p className="bg-slate-100 p-2 border rounded-lg ">
										<input type="number" {...field} className="outline-none bg-gray-100 w-full"  min={0} placeholder="Entrer un nombre" />
									</p>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					{/* durationValidityDays */}
					<FormField
						control={form.control}
						name="durationValidityDays"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Durée de validité (en jour)</FormLabel>
								<FormControl>
									<p className="bg-slate-100 p-2 border rounded-lg ">
										<input type="number" {...field} className="outline-none bg-gray-100 w-full"  min={1} step={1} placeholder="Mot de passe" />
									</p>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					{/* cooldownPeriodInDays */}
					<FormField
						control={form.control}
						name="cooldownPeriodInDays"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Periode d&apos;essai (en jour)</FormLabel>
								<FormControl>
									<p className="bg-slate-100 p-2 border rounded-lg ">
										<input type="number" {...field} className="outline-none bg-gray-100 w-full"  min={0} step={1} placeholder="Mot de passe" />
									</p>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					{/* price */}
					<FormField
						control={form.control}
						name="price"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Prix</FormLabel>
								<FormControl>
									<p className="bg-slate-100 p-2 border rounded-lg ">
										<input type="number" {...field} className="outline-none bg-gray-100 w-full"  min={1} step={1} placeholder="Mot de passe" />
									</p>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					{/* hideAnnounceOnPlanTermination */}
					<FormField
						control={form.control}
						name="hideAnnounceOnPlanTermination"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Masquage de propriété</FormLabel>
								<FormControl>
									<p className="bg-slate-100 p-2 border rounded-lg ">
										<Checkbox {...field} aria-label="Select row" />
									</p>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					{/* hideAnnounceOnPlanTermination */}
					<FormField
						control={form.control}
						name="description"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Description</FormLabel>
								<FormControl>
									<p className="bg-slate-100 p-2 border rounded-lg ">
										<Textarea rows={3} id="description" {...field} placeholder="..." className="outline-none" />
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
