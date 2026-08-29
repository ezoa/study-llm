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
import AddressButtonForm from "@/components/ui/address-button.component";
import ImageComponent from "@/components/ui/image.component";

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
			form.setValue("forrent", !!selectedType.forrent); // boolean for validation
			setIsRent(correctValue); // string for UI
		} else {
			form.setValue("forrent", false); // default to false (SALE)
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
			<h3 className="text-lg font-semibold mb-8">{title}</h3>
			<Form {...form}>
				<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
					{/* Section: Informations générales */}
					<div className="space-y-4 p-4 rounded-xl border bg-white">
						<h4 className="font-bold text-base mb-2 text-primary">Informations générales</h4>
						<FormField
							control={form.control}
							name="title"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Titre de la publication</FormLabel>
									<FormControl>
										<Input id="title" type="input" {...field} placeholder="Titre..." required />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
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
												<SelectValue placeholder="Sélectionner le type" />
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
						<FormField
							control={form.control}
							name="description"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Description</FormLabel>
									<FormControl>
										<Textarea rows={3} id="description" {...field} placeholder="Description..." required />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>

					{/* Section: Détails */}
					<div className="space-y-4 p-4 rounded-xl border bg-white">
						<h4 className="font-bold text-base mb-2 text-primary">Détails</h4>
						<div className="grid grid-cols-2 gap-4">
							<FormField
								control={form.control}
								name="price"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Prix</FormLabel>
										<FormControl>
											<Input id="price" type="number" {...field} placeholder="Prix" required />
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name="floors"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Nombre d'étages</FormLabel>
										<FormControl>
											<Input id="floors" type="number" {...field} placeholder="0" />
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name="squareFootage"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Surface (m²)</FormLabel>
										<FormControl>
											<Input id="squareFootage" type="number" {...field} placeholder="0" />
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name="bedrooms"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Chambres</FormLabel>
										<FormControl>
											<Input id="bedrooms" type="number" {...field} placeholder="0" />
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name="bathrooms"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Salles de bain</FormLabel>
										<FormControl>
											<Input id="bathrooms" type="number" {...field} placeholder="0" />
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name="parkingSpaces"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Parking</FormLabel>
										<FormControl>
											<Input id="parkingSpaces" type="number" {...field} placeholder="0" />
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name="yearBuilt"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Année de construction</FormLabel>
										<FormControl>
											<Input id="yearBuilt" type="text" {...field} placeholder="Année" />
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
						</div>
					</div>

					{/* Section: Adresse */}
					<div className="space-y-4 p-4 rounded-xl border bg-white">
						<h4 className="font-bold text-base mb-2 text-primary">Adresse</h4>
						<FormField
							control={form.control}
							name="address"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Adresse</FormLabel>
									<FormControl>
										<AddressButtonForm
											onChange={(value) => {
												field.onChange(value);
											}}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>

					{/* Section: Images */}
					<div className="space-y-4 p-4 rounded-xl border bg-white">
						<h4 className="font-bold text-base mb-2 text-primary">Images</h4>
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

					{/* Section: Actions */}
					<div className="flex flex-row gap-3 mt-5 justify-end">
						<button type="button" className="cursor-pointer text-black px-3 py-1.5 bg-slate-100 rounded" onClick={hideModal}>
							Annuler
						</button>
						<button type="submit" className="cursor-pointer text-white px-3 py-1.5 bg-green-600 rounded font-semibold" disabled={loading}>
							{loading && <LineMdLoadingLoop />}
							{!loading && "Enregistrer"}
						</button>
					</div>
				</form>
			</Form>
		</div>
	);
};
