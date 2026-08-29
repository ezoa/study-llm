import { useDefaultModalStore } from "@/store/useDefaultModalStore";
import { Property } from "@/types/property";
import { usePropertyForm } from "../hooks/usePropertyForm";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/shadcn/form";
import { LineMdLoadingLoop } from "@/components/ui/icons/loading-animation";
import { Textarea } from "@/components/ui/shadcn/textarea";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/shadcn/select";
import { PropertyTypeSelector , onPropertyTypeSelect } from "@/components/ui/PropertySelector/select-property-type.component";
import { Input } from "@/components/ui/shadcn/input";

interface PropertyFormProps {
	title: string;
	data: Property;
	shouldReload?: () => void;
}

export const PropertyForm: React.FC<PropertyFormProps> = ({ data, title, shouldReload }) => {
	const { form, onAdd, onUpdate, loading } = usePropertyForm(data);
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
						name="propertyType.id"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Type de propriété</FormLabel>
								<FormControl>
									<Select defaultValue={field.value} onValueChange={onPropertyTypeSelect(field)}>
										<SelectTrigger className="w-full bg-gray-100 rounded-xl py-5.5">
											<SelectValue placeholder="Selectionner le type" />
										</SelectTrigger>
										<SelectContent>
											<SelectGroup>
												<PropertyTypeSelector />
											</SelectGroup>
										</SelectContent>
									</Select>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					
					{/* description */}
					<FormField
						control={form.control}
						name="description"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Description</FormLabel>
								<FormControl>
									<Textarea rows={3} id="description" {...field} placeholder="..." required />
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					{/* Nombre Etage 2 == Duplex | 3 == triplex ... */}
					<FormField
						control={form.control}
						name="floors"
						render={({ field }) => (
							<FormItem>
								<div className="grid grid-cols-9 gap-3">
									<FormLabel className="col-span-7">Nombre d&apos;étages</FormLabel>
									<FormControl className="col-span-2">
										<Input id="floors" type="number" {...field} placeholder="0" required />
									</FormControl>
								</div>
								<FormMessage />
							</FormItem>
						)}
					/>

					{/* Nombre chambre. */}
					<FormField
						control={form.control}
						name="bedrooms"
						render={({ field }) => (
							<FormItem>
								<div className="grid grid-cols-9 gap-3">
									<FormLabel className="col-span-7">Nombre de chambres</FormLabel>
									<FormControl className="col-span-2">
										<Input id="bedrooms" type="number" {...field} placeholder="0" required />
									</FormControl>
								</div>
								<FormMessage />
							</FormItem>
						)}
					/>

					{/* Nombre Douche.  */}
					<FormField
						control={form.control}
						name="bathrooms"
						render={({ field }) => (
							<FormItem>
								<div className="grid grid-cols-9 gap-3">
									<FormLabel className="col-span-7">Nombre de douches</FormLabel>
									<FormControl className="col-span-2">
										<Input id="bathrooms" type="number" {...field} placeholder="0" required />
									</FormControl>
								</div>
								<FormMessage />
							</FormItem>
						)}
					/>

					{/* Nombre de salon.   */}
					<FormField
						control={form.control}
						name="saloon"
						render={({ field }) => (
							<FormItem>
								<div className="grid grid-cols-9 gap-3">
									<FormLabel className="col-span-7">Nombre de salon</FormLabel>
									<FormControl className="col-span-2">
										<Input id="saloon" type="number" {...field} placeholder="0" required />
									</FormControl>
								</div>
								<FormMessage />
							</FormItem>
						)}
					/>

					{/* Nombre Maximum de personnes (residences). */}
					<FormField
						control={form.control}
						name="maxPeople"
						render={({ field }) => (
							<FormItem>
								<div className="grid grid-cols-9 gap-3">
									<FormLabel className="col-span-7">Nombre de personnes max.</FormLabel>
									<FormControl className="col-span-2">
										<Input id="maxPeople" type="number" {...field} placeholder="0" required />
									</FormControl>
								</div>
								<FormMessage />
							</FormItem>
						)}
					/>

					{/* Suface */}
					<FormField
						control={form.control}
						name="squareFootage"
						render={({ field }) => (
							<FormItem>
								<div className="grid grid-cols-9 gap-3">
									<FormLabel className="col-span-7">Surface</FormLabel>
									<FormControl className="col-span-2">
										<Input id="squareFootage" type="number" {...field} placeholder="0" required />
									</FormControl>
								</div>
								<FormMessage />
							</FormItem>
						)}
					/>

					{/* prix */}
					<FormField
						control={form.control}
						name="price"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Prix</FormLabel>
								<FormControl>
									<Input id="price" type="input" {...field} placeholder="..." required />
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					{/* dans le cas de location , definir le mode , smaine , mois , annee */}
					<FormField
						control={form.control}
						name="rentalMode"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Periode de paiement</FormLabel>
								<FormControl>
									<Select {...field}>
										<SelectTrigger className="w-full bg-gray-100 rounded-xl py-5.5">
											<SelectValue placeholder="Selectionner le type" />
										</SelectTrigger>
										<SelectContent>
											<SelectGroup>
												<SelectItem value={"jour"}>Par jour</SelectItem>
												<SelectItem value={"semaine"}>Par semaine</SelectItem>
												<SelectItem value={"mois"}>Par mois</SelectItem>
												<SelectItem value={"année"}>Par année</SelectItem>
											</SelectGroup>
										</SelectContent>
									</Select>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					{/* Nombre garage */}
					<FormField
						control={form.control}
						name="parkingSpaces"
						render={({ field }) => (
							<FormItem>
								<div className="grid grid-cols-9 gap-3">
									<FormLabel className="col-span-7">Nombre de parking</FormLabel>
									<FormControl className="col-span-2">
										<Input id="lastName" type="number" {...field} placeholder="0" required />
									</FormControl>
								</div>
								<FormMessage />
							</FormItem>
						)}
					/>

					{/* Annee de construction */}
					<FormField
						control={form.control}
						name="yearBuilt"
						render={({ field }) => (
							<FormItem>
								<div className="grid grid-cols-9 gap-3">
									<FormLabel className="col-span-7">Anneé de construction</FormLabel>
									<FormControl className="col-span-2">
										<Input id="lastName" type="number" {...field} placeholder="0" required />
									</FormControl>
								</div>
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
