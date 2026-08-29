import { useDefaultModalStore } from "@/store/useDefaultModalStore";
import { Property } from "@/types/property";
import { usePropertyForm } from "../hooks/usePropertyForm";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/shadcn/form";
import { LineMdLoadingLoop } from "@/components/ui/icons/loading-animation";
import { Textarea } from "@/components/ui/shadcn/textarea";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/shadcn/select";
import { PropertyTypeSelector } from "@/components/ui/PropertySelector/select-property-type-simple.component";
import { Input } from "@/components/ui/shadcn/input";
import { usePropertyTypesSelector } from "@/hooks/usePropertyTypesSelector";
import { useEffect, useState } from "react";
import { IPropertyTypeDto } from "@/types/property";
import { RentOrSaleEnum } from "@/types/enums/property.enum";
import AddressButtonForm from "@/app/u/propriete/ajouter/components/address-button.component";
import ImageComponent from "@/app/u/propriete/ajouter/components/image.component";

interface PropertyFormProps {
	title: string;
	data: Property;
	shouldReload?: () => void;
}

export const PropertyForm: React.FC<PropertyFormProps> = ({ data, title, shouldReload }) => {
	const { form, onAdd, onUpdate, loading } = usePropertyForm(data);
	const { hideModal } = useDefaultModalStore();
	const [selectedType, setSelectedType] = useState<IPropertyTypeDto | undefined>(undefined);
	const [rentMode, setIsRent] = useState<string>("");
	const { propertyTypes, loading: loadPropertiesTypes, hasError } = usePropertyTypesSelector();

	useEffect(() => {
		if (selectedType && selectedType.forrent != undefined) {
			const correctValue = selectedType.forrent ? RentOrSaleEnum.RENT : RentOrSaleEnum.SALE;
			form.setValue("forrent", correctValue);
			setIsRent(correctValue);
		} else {
			form.setValue("forrent", RentOrSaleEnum.SALE);
			setIsRent(RentOrSaleEnum.SALE);
		}
	}, [selectedType]);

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
				<form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-5">
					{/* Titre */}
					<div className="grid gap-2">
						<FormField
							control={form.control}
							name="title"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Titre de la publication</FormLabel>
									<FormControl>
										<Input id="title" type="input" {...field} placeholder="..." required />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>

					{/* Type de propriete : Residence , maison a vendre, location, commerce, bureau, terrain */}
					<div className="grid gap-2">
						<FormField
							control={form.control}
							name="propertyType.id"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Type de propriété</FormLabel>
									<FormControl>
										<Select
											defaultValue={field.value}
											onValueChange={async (value?: string) => {
												setSelectedType(propertyTypes.filter((item) => item.id == value).at(0));
												field.onChange(value);
											}}>
											<SelectTrigger className="w-full bg-gray-100 rounded-xl py-5.5">
												<SelectValue placeholder="Selectionner le type" />
											</SelectTrigger>
											<SelectContent>
												<SelectGroup>
													<PropertyTypeSelector hasError={hasError} loading={loadPropertiesTypes} propertyTypes={propertyTypes} />
												</SelectGroup>
											</SelectContent>
										</Select>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>

					{/* Location ou vente */}
					{!(selectedType && selectedType.forrent) && (
						<div className="grid gap-2">
							<FormField
								control={form.control}
								name="forrent"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Location ou vente</FormLabel>
										<FormControl>
											<Select
												defaultValue={field.value}
												value={rentMode}
												onValueChange={(value) => {
													setIsRent(value);
													field.onChange(value);
												}}>
												<SelectTrigger className="w-full bg-gray-100 rounded-xl py-5.5">
													<SelectValue placeholder="Selectionner le type" />
												</SelectTrigger>
												<SelectContent>
													<SelectGroup>
														<SelectItem value={RentOrSaleEnum.RENT}>Pour la location</SelectItem>
														<SelectItem value={RentOrSaleEnum.SALE}>Pour la vente</SelectItem>
													</SelectGroup>
												</SelectContent>
											</Select>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
						</div>
					)}

					{/* Description */}
					<div className="grid gap-2">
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
					</div>

					{/* Nombre Etage 2 == Duplex | 3 == triplex ... */}
					<div className="grid gap-2">
						<FormField
							control={form.control}
							name="floors"
							render={({ field }) => (
								<FormItem>
									<div className="grid grid-cols-9 gap-3">
										<FormLabel className="col-span-7">Nombre d&apos;étages</FormLabel>
										<FormControl className="col-span-2">
											<Input id="floors" type="number" {...field} placeholder="0" />
										</FormControl>
									</div>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>

					{/* Nombre chambre. */}
					<div className="grid gap-2">
						<FormField
							control={form.control}
							name="bedrooms"
							render={({ field }) => (
								<FormItem>
									<div className="grid grid-cols-9 gap-3">
										<FormLabel className="col-span-7">Nombre de chambres</FormLabel>
										<FormControl className="col-span-2">
											<Input id="bedrooms" type="number" {...field} placeholder="0" />
										</FormControl>
									</div>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>

					{/* Nombre Douche. */}
					<div className="grid gap-2">
						<FormField
							control={form.control}
							name="bathrooms"
							render={({ field }) => (
								<FormItem>
									<div className="grid grid-cols-9 gap-3">
										<FormLabel className="col-span-7">Nombre de douches</FormLabel>
										<FormControl className="col-span-2">
											<Input id="bathrooms" type="number" {...field} placeholder="0" />
										</FormControl>
									</div>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>

					{/* Nombre de salon. */}
					<div className="grid gap-2">
						<FormField
							control={form.control}
							name="saloon"
							render={({ field }) => (
								<FormItem>
									<div className="grid grid-cols-9 gap-3">
										<FormLabel className="col-span-7">Nombre de salon</FormLabel>
										<FormControl className="col-span-2">
											<Input id="saloon" type="number" {...field} placeholder="0" />
										</FormControl>
									</div>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>

					{/* Nombre Maximum de personnes (residences). */}
					<div className="grid gap-2">
						<FormField
							control={form.control}
							name="maxPeople"
							render={({ field }) => (
								<FormItem>
									<div className="grid grid-cols-9 gap-3">
										<FormLabel className="col-span-7">Nombre de personnes max.</FormLabel>
										<FormControl className="col-span-2">
											<Input id="maxPeople" type="number" {...field} placeholder="optionnel" />
										</FormControl>
									</div>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>

					{/* Suface */}
					<div className="grid gap-2">
						<FormField
							control={form.control}
							name="squareFootage"
							render={({ field }) => (
								<FormItem>
									<div className="grid grid-cols-9 gap-3">
										<FormLabel className="col-span-7">Surface (m2)</FormLabel>
										<FormControl className="col-span-2">
											<Input id="squareFootage" type="number" {...field} placeholder="0" />
										</FormControl>
									</div>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>

					{/* prix */}
					<section className="flex flex-row gap-3 bg-slate-100 py-5 px-3 rounded-lg">
						<div className="grid gap-2">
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
						</div>

						{/* dans le cas de location , definir le mode , smaine , mois , annee */}
						{((selectedType && selectedType.forrent) || rentMode == RentOrSaleEnum.RENT) && (
							<div className="grid gap-2">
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
							</div>
						)}
					</section>

					{/* Nombre garage */}
					<div className="grid gap-2">
						<FormField
							control={form.control}
							name="parkingSpaces"
							render={({ field }) => (
								<FormItem>
									<div className="grid grid-cols-9 gap-3">
										<FormLabel className="col-span-7">Nombre de parking</FormLabel>
										<FormControl className="col-span-2">
											<Input id="parkingSpaces" type="number" {...field} placeholder="0" />
										</FormControl>
									</div>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>

					{/* Annee de construction */}
					<div className="grid gap-2">
						<FormField
							control={form.control}
							name="yearBuilt"
							render={({ field }) => (
								<FormItem>
									<div className="grid grid-cols-9 gap-3">
										<FormLabel className="col-span-7">Anneé de construction</FormLabel>
										<FormControl className="col-span-2">
											<Input id="yearBuilt" type="number" {...field} placeholder="Entrer une année" />
										</FormControl>
									</div>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>

					{/* Address button qui ouvre un component , il saisit l&apos;adresse puis selectionne sur la carte */}
					<div className="grid gap-2">
						<FormField
							control={form.control}
							name="address"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Adresse</FormLabel>
									<FormControl>
										<AddressButtonForm
											onChange={(value) => {
												console.log("change in adress", value);
												field.onChange(value);
											}}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>

					{/* Images */}
					<div className="grid gap-2">
						<FormField
							control={form.control}
							name="contents"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Images</FormLabel>
									<FormControl>
										<ImageComponent onChange={field.onChange} />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>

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
