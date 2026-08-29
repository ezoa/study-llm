import { useDefaultModalStore } from "@/store/useDefaultModalStore";
import { useClientForm } from "../hooks/useOwnerForm";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/shadcn/form";
import { LineMdLoadingLoop } from "@/components/ui/icons/loading-animation";
import { Input } from "@/components/ui/shadcn/input";
import { IUserDto } from "@/types/user";
import { Select, SelectContent, SelectGroup, SelectTrigger, SelectValue } from "@/components/ui/shadcn/select";
import { AgenceListe, onAgenceSelect } from "@/components/ui/agence/component";
import { useAgenceFetch } from "@/hooks/agency/useAgenceFetch";

interface ClientFormProps {
	title: string;
	data: IUserDto;
	shouldReload?: () => void;
}

export const ClientForm: React.FC<ClientFormProps> = ({ data, title, shouldReload }) => {
	const { form, onAdd, onUpdate, loading } = useClientForm(data);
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
				<form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5 ">
					{/* Nom */}
					<div className="grid gap-2">
						<FormField
							control={form.control}
							name="lastName"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Nom</FormLabel>
									<FormControl>
										<Input id="lastName" type="input" {...field} placeholder="..." required />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>

					{/* Prenom */}
					<div className="grid gap-2">
						<FormField
							control={form.control}
							name="firstName"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Prénoms</FormLabel>
									<FormControl>
										<Input id="firstName" type="input" {...field} placeholder="..." required />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>

					{/* Téléphone */}
					<div className="grid gap-2">
						<FormField
							control={form.control}
							name="contact"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Téléphone</FormLabel>
									<FormControl>
										<Input id="contact" type="input" {...field} placeholder="..." required />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>

					{/* EMAIl */}
					<div className="grid gap-2">
						<FormField
							control={form.control}
							name="email"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Email (optionel)</FormLabel>
									<FormControl>
										<Input id="email" type="input" {...field} placeholder="..." />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>

					{/* Password */}
					{!data && (
						<div className="grid gap-2">
							<FormField
								control={form.control}
								name="password"
								render={({ field }) => (
									<FormItem>
										<FormLabel htmlFor="password">Mot de passe</FormLabel>
										<FormControl>
											<Input id="password" {...field} type="password" />
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
						</div>
					)}

					<section className="bg-orange-100 p-3 rounded-lg flex flex-col">
						<h3 className="text-base mb-5">informations sur l'agence (optionel)</h3>
						<div className="grid gap-2">
							<FormField
								control={form.control}
								name="agency"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Selectionner l'agence</FormLabel>
										<FormControl>
											<Select defaultValue={field.value} onValueChange={onAgenceSelect(field)}>
												<SelectTrigger className="w-full bg-gray-100 rounded-xl py-5.5">
													<SelectValue placeholder="Selectionner l'agence" />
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
						</div>
						
					</section>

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
