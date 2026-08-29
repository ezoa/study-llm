import { usePropertySearch } from "@/hooks/property/usePropertySearch";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/shadcn/form";
import { Select, SelectContent, SelectGroup, SelectTrigger, SelectValue, SelectItem } from "@/components/ui/shadcn/select";
import { PropertyTypeSelector } from "../PropertySelector/select-property-type-simple.component";
import { usePropertyTypesSelector } from "@/hooks/usePropertyTypesSelector";
import SearchLieuForm from "../SearchBar/form";
import PriceRangeSelector from "../PriceRangeSelector";

interface SearchHouseProps {}

const SearchHouse: React.FC<SearchHouseProps> = ({}) => {
	const { form, onSubmit, reset } = usePropertySearch();
	const { propertyTypes, loading: loadPropertiesTypes, hasError } = usePropertyTypesSelector();

	return (
		<section className="w-full shadow-sm pb-3 mb-3">
			<Form {...form}>
				<form onSubmit={form.handleSubmit(onSubmit)} className="max-w-7xl mx-auto flex flex-row gap-3">
					<div className="relative w-full">
						<FormField
							control={form.control}
							name="city"
							render={({ field }) => (
								<FormItem>
									<FormControl>
										<SearchLieuForm defaultValue={field.value} onChange={field.onChange} />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>

					{/* Type de propriete : Residence , maison a vendre, location, commerce, bureau, terrain */}
					<div>
						<FormField
							control={form.control}
							name="type"
							render={({ field }) => (
								<FormItem>
									<FormControl>
										<Select
											defaultValue={field.value}
											onValueChange={async (value?: string) => {
												field.onChange(value);
											}}>
											<SelectTrigger className="w-full rounded py-5.5">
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

					{/* Nb de chambre */}
					<div>
						<FormField
							control={form.control}
							name="bedroom"
							render={({ field }) => (
								<FormItem>
									<FormControl>
										<Select
											defaultValue={field.value ? `${field.value}` : undefined}
											onValueChange={async (value?: string) => {
												field.onChange(Number(value));
											}}>
											<SelectTrigger className="w-full rounded py-5.5">
												<SelectValue placeholder="Nb. de chambres" />
											</SelectTrigger>
											<SelectContent>
												<SelectGroup>
													<SelectItem value="2">+2 Chambres</SelectItem>
													<SelectItem value="3">+3 Chambres</SelectItem>
													<SelectItem value="4">+4 Chambres</SelectItem>
												</SelectGroup>
											</SelectContent>
										</Select>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>

					{/* Nb de douche */}
					<div>
						<FormField
							control={form.control}
							name="bath"
							render={({ field }) => (
								<FormItem>
									<FormControl>
										<Select
											defaultValue={field.value ? `${field.value}` : undefined}
											onValueChange={async (value?: string) => {
												field.onChange(Number(value));
											}}>
											<SelectTrigger className="w-full rounded py-5.5">
												<SelectValue placeholder="Nb. de douches" />
											</SelectTrigger>
											<SelectContent>
												<SelectGroup>
													<SelectItem value="2">+2 douches</SelectItem>
													<SelectItem value="3">+3 douches</SelectItem>
													<SelectItem value="4">4 douches</SelectItem>
												</SelectGroup>
											</SelectContent>
										</Select>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>

					{/* Prix */}
					<div>
						<FormField
							control={form.control}
							name="priceRange"
							render={({ field }) => (
								<FormItem>
									<FormControl>
										<PriceRangeSelector defaultValue={field.value} onChange={field.onChange} />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>
					<div className="flex flex-row gap-2">
						<button className="bg-black rounded text-white px-3 py-3">Rechercher</button>
						<button type="button" onClick={reset} className="border border-black rounded text-black px-3 py-3">Reinitialiser</button>
					</div>
				</form>
			</Form>
		</section>
	);
};

export default SearchHouse;
