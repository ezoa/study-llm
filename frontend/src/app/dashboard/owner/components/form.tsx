import { useDefaultModalStore } from "@/store/useDefaultModalStore";
import { useOwnerForm } from "../hooks/useOwnerForm";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/shadcn/form";
import { LineMdLoadingLoop } from "@/components/ui/icons/loading-animation";
import { Input } from "@/components/ui/shadcn/input";
import { IAgentDto } from "@/types/user";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/shadcn/select";
import { AgenceListe, onAgenceSelect } from "@/components/ui/agence/component";
import { useAgenceFetch } from "@/hooks/agency/useAgenceFetch";

interface OwnerFormProps {
	title: string;
	data?: IAgentDto;
	shouldReload?: () => void;
}

export const OwnerForm: React.FC<OwnerFormProps> = ({ data, title, shouldReload }) => {
	const { form, onAdd, onUpdate, loading } = useOwnerForm(data);
	const { agences, hasError, loading: loadingAgencies } = useAgenceFetch();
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
					{/* Identité */}
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<FormField
							control={form.control}
							name="lastName"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Nom de famille</FormLabel>
									<FormControl>
										<Input id="lastName" type="text" {...field} placeholder="Ex: Kouadio" required />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name="firstName"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Prénoms</FormLabel>
									<FormControl>
										<Input id="firstName" type="text" {...field} placeholder="Ex: Jean-Paul" required />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>

					{/* Contact */}
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
						<FormField
							control={form.control}
							name="email"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Email</FormLabel>
									<FormControl>
										<Input id="email" type="email" {...field} placeholder="Ex: jean@email.com" />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>

					{/* Mot de passe */}
					{!data && (
						<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
							<FormField
								control={form.control}
								name="password"
								render={({ field }) => (
									<FormItem>
										<FormLabel htmlFor="password">Mot de passe</FormLabel>
										<FormControl>
											<Input id="password" {...field} type="password" placeholder="Minimum 8 caractères" />
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
						</div>
					)}

					{/* Agence et type */}
					<section className="bg-orange-50 p-4 rounded-lg flex flex-col gap-4 mt-2 border border-orange-200">
						<h4 className="text-base font-semibold mb-2 text-orange-900">Informations sur l'agence (optionnel)</h4>
						<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
							<FormField
								control={form.control}
								name="agency"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Agence</FormLabel>
										<FormControl>
											<Select defaultValue={field.value} onValueChange={onAgenceSelect(field)}>
												<SelectTrigger className="w-full bg-gray-100 rounded-xl py-2">
													<SelectValue placeholder="Sélectionner une agence" />
												</SelectTrigger>
												<SelectContent>
													<SelectGroup>
														<AgenceListe agences={agences} hasError={hasError} loading={loadingAgencies} />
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
								name="userType"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Type d'agent</FormLabel>
										<FormControl>
											<Select defaultValue={field.value} onValueChange={field.onChange}>
												<SelectTrigger className="w-full bg-gray-100 rounded-xl py-2">
													<SelectValue placeholder="Sélectionner un type" />
												</SelectTrigger>
												<SelectContent>
													<SelectGroup>
														<SelectItem value="AGENT">Agent</SelectItem>
														<SelectItem value="ADMIN_AGENCY">Admin de l'agence</SelectItem>
													</SelectGroup>
												</SelectContent>
											</Select>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
						</div>
						
					</section>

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
