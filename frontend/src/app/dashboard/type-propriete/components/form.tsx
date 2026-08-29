
import { IPropertyTypeDto } from "@/types/property";
import { usePropertyTypeForm } from "../hooks/usePropertyTypeForm";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/shadcn/form";
import { LineMdLoadingLoop } from "@/components/ui/icons/loading-animation";
import { SelectTrigger, Select, SelectValue, SelectContent, SelectGroup, SelectItem } from "@/components/ui/shadcn/select";
import { RentOrSaleEnum } from "@/types/enums/property.enum";
import { Checkbox } from "@/components/ui/shadcn/checkbox";
import { useDialogService } from "@/store/dialog-service";

interface PropertyTypeFormProps {
	title: string;
	data: IPropertyTypeDto;
	shouldReload?: () => void;
}

export const PropertyTypeForm: React.FC<PropertyTypeFormProps> = ({ data, title, shouldReload }) => {
	const { form, onAdd, onUpdate, loading } = usePropertyTypeForm(data);
	const { closeDialog } = useDialogService();

	const onSubmit = async (formValues: any) => {
		if (data) {
			await onUpdate(data, formValues);
		} else {
			await onAdd(formValues);
		}
		closeDialog();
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
										<input type="text" {...field} className="outline-none bg-gray-100 w-full" placeholder="nom du type" />
									</p>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					<FormField
						control={form.control}
						name="forrent"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Vente ou Location ?</FormLabel>
								<FormControl>
									<Select  onValueChange={(val) => field.onChange(val)} value={field.value}>
										<SelectTrigger className="w-full bg-gray-100 rounded-xl py-5.5">
											<SelectValue placeholder="Selectionner le type" />
										</SelectTrigger>
										<SelectContent>
											<SelectGroup>
												<SelectItem value={RentOrSaleEnum.NONE}>laisser le choix au propriétaire</SelectItem>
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

					<FormField
						control={form.control}
						name="isresidence"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Est de type résidence ?</FormLabel>
								<FormControl>
									<Select defaultValue={field.value} onValueChange={(val) => field.onChange(val)}>
										<SelectTrigger className="w-full bg-gray-100 rounded-xl py-5.5">
											<SelectValue placeholder="Selectionner le type" />
										</SelectTrigger>
										<SelectContent>
											<SelectGroup>
												<SelectItem value={"true"}>Oui</SelectItem>
												<SelectItem value={"false"}>Non</SelectItem>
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
						name="icon"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Icône (SVG de l'icône)</FormLabel>
								<FormControl>
									<textarea {...field} className="outline-none bg-gray-100 w-full p-2 rounded-lg" placeholder="Code SVG de l'icône" />
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					<FormField
						control={form.control}
						name="displaySurfaceOnMiniature"
						render={({ field }) => (
							<FormItem className="flex flex-row items-center gap-2">
								<FormLabel>Afficher la surface sur la miniature</FormLabel>
								<FormControl>
									<Checkbox checked={field.value} onCheckedChange={field.onChange} />
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					<section className="w-full flex flex-row gap-3 mt-5 justify-end">
						<button type="button" className="cursor-pointer text-black px-3 py-1.5 bg-slate-100 rounded" onClick={closeDialog}>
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
