import { useDefaultModalStore } from "@/store/useDefaultModalStore";
import { useAgencyForm } from "../hooks/useAgencyForm";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/shadcn/form";
import { LineMdLoadingLoop } from "@/components/ui/icons/loading-animation";
import { Input } from "@/components/ui/shadcn/input";
import { IAgency } from "@/types/agency";
import { Textarea } from "@/components/ui/shadcn/textarea";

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
				<form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5 ">
					{/* Nom */}
					<div className="grid gap-2">
						<FormField
							control={form.control}
							name="title"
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

					{/* establismentDate */}
					<div className="grid gap-2">
						<FormField
							control={form.control}
							name="establismentDate"
							render={({ field }) => (
								<FormItem>
									<FormLabel htmlFor="establismentDate">Année de creation</FormLabel>
									<FormControl>
										<Input id="establismentDate" {...field} type="number" />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>

					{/* Description */}
					<div className="grid gap-2">
						<FormField
							control={form.control}
							name="description"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Description</FormLabel>
									<FormControl>
										<Textarea rows={3} id="description" {...field} placeholder="..." />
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
