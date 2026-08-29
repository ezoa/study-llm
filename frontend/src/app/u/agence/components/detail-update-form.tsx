import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/shadcn/form";
import { Input } from "@/components/ui/shadcn/input";

import { IAgency } from "@/types/agency";
import { X } from "lucide-react";
import { useAgencyForm } from "../hooks/useAgencyForm";
import { Textarea } from "@/components/ui/shadcn/textarea";
import { LineMdLoadingLoop } from "@/components/ui/icons/loading-animation";

interface UpdateAgenceProps {
	agence?: IAgency;
	toggleClose?: () => void;
}

export const UpdateAgence: React.FC<UpdateAgenceProps> = ({ toggleClose , agence}) => {
	const { form, onSubmit, loading } = useAgencyForm(agence as IAgency);
    return (
		<div className="flex flex-col relative">
			<button onClick={toggleClose} className="cursor-pointer absolute right-2 rounded-full shadow px-3 py-2 font-semibold flex items-center gap-2 border">
				{" "}
				<span>Fermer</span> <X size={17} />{" "}
			</button>
			<h2 className="font-semibold text-xl underline mb-1">Modifier les informations</h2>
			
			<Form {...form}>
				<form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-5 p-5 mb-10 mt-8">
					{/* Titre */}
					<div className="grid gap-2">
						<FormField
							control={form.control}
							name="title"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Nom de l&apos;agence</FormLabel>
									<FormControl>
										<Input id="title" type="input" {...field} placeholder="..." required />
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
										<Textarea rows={3} id="description" {...field} placeholder="..." className="outline-none" />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>

					{/* Email */}
					<div className="grid gap-2">
						<FormField
							control={form.control}
							name="email"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Email</FormLabel>
									<FormControl>
										<Input id="email" type="email" {...field} placeholder="..." required />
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
									<FormLabel>Numero de téléphone</FormLabel>
									<FormControl>
										<Input id="contact" type="input" {...field} placeholder="..." required />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>

					{/* Annee de creation */}
					<div className="grid gap-2">
						<FormField
							control={form.control}
							name="establismentDate"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Année de création</FormLabel>
									<FormControl>
										<Input id="establismentDate" type="number" {...field} placeholder="..." required />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>

					<button type="submit" className="cursor-pointer text-white font-semibold px-3 py-1.5 bg-slate-700 rounded">
						{loading && <LineMdLoadingLoop />}
						{!loading && "Modifier"}
					</button>
				</form>
			</Form>
		</div>
	);
};
