import { useDefaultModalStore } from "@/store/useDefaultModalStore";
import { useAdminForm } from "../hooks/useAdminForm";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/shadcn/form";
import { LineMdLoadingLoop } from "@/components/ui/icons/loading-animation";
import { Input } from "@/components/ui/shadcn/input";
import { IAdminDto } from "@/types/admin";

interface AdminFormProps {
	title: string;
	data: IAdminDto;
	shouldReload?: () => void;
}

export const AdminForm: React.FC<AdminFormProps> = ({ data, title, shouldReload }) => {
	const { form, onAdd, onUpdate, loading } = useAdminForm(data);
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
					{/* Identité admin */}
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<FormField
							control={form.control}
							name="lastName"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Nom de famille</FormLabel>
									<FormControl>
										<Input id="lastName" type="text" {...field} placeholder="Ex: Konan" required />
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
										<Input id="firstName" type="text" {...field} placeholder="Ex: Marie" required />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>

					{/* Contact et email */}
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<FormField
							control={form.control}
							name="contact"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Téléphone</FormLabel>
									<FormControl>
										<Input id="contact" type="tel" {...field} placeholder="Ex: 0700000000" />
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
										<Input id="email" type="email" {...field} placeholder="Ex: admin@email.com" required />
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
