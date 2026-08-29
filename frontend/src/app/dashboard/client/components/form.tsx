import { useDefaultModalStore } from "@/store/useDefaultModalStore";
import { useClientForm } from "../hooks/useClientForm";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/shadcn/form";
import { LineMdLoadingLoop } from "@/components/ui/icons/loading-animation";
import { Input } from "@/components/ui/shadcn/input";
import { Checkbox } from "@/components/ui/shadcn/checkbox";
import { IUserDto } from "@/types/user";
import { useState } from "react";

interface ClientFormProps {
	title: string;
	data?: IUserDto;
	shouldReload?: () => void;
}

export const ClientForm: React.FC<ClientFormProps> = ({ data, title, shouldReload }) => {
	const { form, onAdd, onUpdate, loading } = useClientForm(data);
	const { hideModal } = useDefaultModalStore();
	const [preview, setPreview] = useState<string | null>(data?.photo || null);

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

	const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>, onChange: (value: string) => void) => {
		const file = e.target.files?.[0];
		if (!file) return;
		const reader = new FileReader();
		reader.onloadend = () => {
			const base64 = reader.result as string;
			onChange(base64);
			setPreview(base64);
		};
		reader.readAsDataURL(file);
	};

	return (
		<div className="flex flex-col">
			<h3 className="text-lg font-semibold mb-6">{title}</h3>
			<Form {...form}>
				<form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4">
					{/* Nom */}
					<FormField
						control={form.control}
						name="lastName"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Nom de famille *</FormLabel>
								<FormControl>
									<Input id="lastName" type="text" {...field} placeholder="Entrez le nom de famille" required />
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					{/* Prenom */}
					<FormField
						control={form.control}
						name="firstName"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Prénom *</FormLabel>
								<FormControl>
									<Input id="firstName" type="text" {...field} placeholder="Entrez le prénom" required />
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					{/* Téléphone */}
					<FormField
						control={form.control}
						name="contact"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Téléphone *</FormLabel>
								<FormControl>
									<Input id="contact" type="tel" {...field} placeholder="Ex: +225 0123456789" required />
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					{/* Email */}
					<FormField
						control={form.control}
						name="email"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Email (optionnel)</FormLabel>
								<FormControl>
									<Input id="email" type="email" {...field} placeholder="exemple@email.com" />
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					{/* Photo Upload */}
					<FormField
						control={form.control}
						name="photo"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Photo (optionnel)</FormLabel>
								<FormControl>
									<input
										type="file"
										accept="image/*"
										onChange={e => handlePhotoChange(e, field.onChange)}
										className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
									/>
								</FormControl>
								{preview && (
									<div className="mt-2">
										<img src={preview} alt="Aperçu" className="h-16 w-16 object-cover rounded-full border" />
									</div>
								)}
								<FormMessage />
							</FormItem>
						)}
					/>

					{/* Status */}
					<FormField
						control={form.control}
						name="enable"
						render={({ field }) => (
							<FormItem className="flex flex-row items-center space-x-2 space-y-0 rounded-lg border p-4">
								<FormControl>
									<Checkbox
										checked={field.value}
										onCheckedChange={field.onChange}
									/>
								</FormControl>
								<div className="space-y-1 leading-none">
									<FormLabel>Compte actif</FormLabel>
									<div className="text-sm text-muted-foreground">
										Activer ou désactiver le compte utilisateur
									</div>
								</div>
							</FormItem>
						)}
					/>

					{/* Password - Only for new users */}
					{!data && (
						<FormField
							control={form.control}
							name="password"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Mot de passe *</FormLabel>
									<FormControl>
										<Input id="password" type="password" {...field} placeholder="Minimum 8 caractères" />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
					)}

					<section className="w-full flex flex-row gap-3 mt-6 justify-end">
						<button 
							type="button" 
							className="cursor-pointer text-black px-4 py-2 bg-slate-100 rounded-md hover:bg-slate-200 transition-colors" 
							onClick={hideModal}
						>
							Annuler
						</button>
						<button 
							type="submit" 
							className="cursor-pointer text-white px-4 py-2 bg-green-600 rounded-md font-semibold hover:bg-green-700 transition-colors flex items-center gap-2"
							disabled={loading}
						>
							{loading && <LineMdLoadingLoop />}
							{!loading && "Enregistrer"}
						</button>
					</section>
				</form>
			</Form>
		</div>
	);
};
