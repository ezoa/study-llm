import { useDefaultModalStore } from "@/store/useDefaultModalStore";
import { useAgencyForm } from "../hooks/useAgencyForm";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/shadcn/form";
import { LineMdLoadingLoop } from "@/components/ui/icons/loading-animation";
import { Input } from "@/components/ui/shadcn/input";
import { IAgency } from "@/types/agency";
import { Textarea } from "@/components/ui/shadcn/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/shadcn/select";

interface AgencyFormProps {
	title: string;
	data: IAgency;
	shouldReload?: () => void;
}

export const AgencyForm: React.FC<AgencyFormProps> = ({ data, title, shouldReload }) => {
	const { form, onAdd, onUpdate, loading } = useAgencyForm(data);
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
				<form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-6 ">
					{/* Identité agence */}
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<FormField
							control={form.control}
							name="title"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Nom de l'agence</FormLabel>
									<FormControl>
										<Input id="title" type="text" {...field} placeholder="Ex: Agence Immo Côte d'Ivoire" required />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name="contact"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Téléphone</FormLabel>
									<FormControl>
										<Input id="contact" type="tel" {...field} placeholder="Ex: 0700000000" required />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>

					{/* Email et année de création */}
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<FormField
							control={form.control}
							name="email"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Email</FormLabel>
									<FormControl>
										<Input id="email" type="email" {...field} placeholder="Ex: agence@email.com" />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name="establismentDate"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Année de création</FormLabel>
									<FormControl>
										<Input id="establismentDate" {...field} type="number" placeholder="Ex: 2015" />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>

					{/* Adresse et type d'agence */}
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<FormField
							control={form.control}
							name="address"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Adresse</FormLabel>
									<FormControl>
										<Input id="address" type="text" {...field} placeholder="Ex: Abidjan, Cocody" />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name="agencyType"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Type d'agence</FormLabel>
									<Select onValueChange={field.onChange} defaultValue={field.value}>
										<FormControl>
											<SelectTrigger>
												<SelectValue placeholder="Sélectionner un type" />
											</SelectTrigger>
										</FormControl>
										<SelectContent>
											<SelectItem value="AGENCY">Agence immobilière</SelectItem>
											<SelectItem value="PROMOTION">Promotion immobilière</SelectItem>
											<SelectItem value="EXISTING">Agence existante</SelectItem>
										</SelectContent>
									</Select>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>

					{/* Société de promotion */}
					<FormField
						control={form.control}
						name="promotionCompany"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Société de promotion</FormLabel>
								<FormControl>
									<Input id="promotionCompany" type="text" {...field} placeholder="Ex: Société de Promotion ABC" />
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					{/* Description */}
					<div className="grid gap-2">
						<FormField
							control={form.control}
							name="description"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Description</FormLabel>
									<FormControl>
										<Textarea rows={3} id="description" {...field} placeholder="Décrivez brièvement l'agence, ses services, etc." />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>

					<section className="w-full flex flex-row gap-3 mt-8 justify-end">
						<button type="button" className="cursor-pointer text-black px-4 py-2 bg-slate-100 rounded hover:bg-slate-200 transition-colors" onClick={hideModal}>
							Annuler
						</button>
						<button type="submit" className="cursor-pointer text-white px-4 py-2 bg-green-600 rounded font-semibold hover:bg-green-700 transition-colors flex items-center gap-2" disabled={loading}>
							{loading && <LineMdLoadingLoop />}
							{!loading && "Enregistrer"}
						</button>
					</section>
				</form>
			</Form>
		</div>
	);
};
