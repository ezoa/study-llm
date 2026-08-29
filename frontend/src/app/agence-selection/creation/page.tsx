"use client";

import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/shadcn/form";
import { Button } from "@/components/ui/shadcn/button";
import { LineMdLoadingLoop } from "@/components/ui/icons/loading-animation";
import { useAgenceCreation } from "@/hooks/agency/useAgenceCreation";
import { Input } from "@/components/ui/shadcn/input";
import { Textarea } from "@/components/ui/shadcn/textarea";
import { cn } from "@/lib/utils";
import { ModalRenderer } from "@/components/ui/modals/modal-renderer";

export default function CreationAgencePage() {
	const { formAgency, formUser, loading, onSubmit, step } = useAgenceCreation();
	return (
		<div className="grid place-items-center h-screen bg-slate-100">
			<ModalRenderer zindex={99999} />
			<main className="w-full sm:max-w-2xl md:shadow md:border md:rounded-t-xl pt-0 bg-white ">
				<div className="bg-gradient-to-r from-black to-[var(--primary-color)] p-6 sm:p-8">
					<h1 className="text-2xl sm:text-3xl font-bold text-white"> Ajouter votre agence</h1>
					<p className="text-blue-100 mt-2">Veuillez renseigner les informations demandées pour creer une agence</p>
				</div>

				<section className="px-5 my-5">
					<h2 className="mb-2 font-semibold">Etape {step} / 2</h2>
					<div className="w-full h-[8px] bg-gray-300 rounded-full ">
						<div className={cn(step == 1 ? "w-[50%]" : "w-[100%]", " bg-blue-600 h-[8px] rounded-full")}></div>
					</div>
				</section>

				{step == 1 && (
					<Form {...formAgency}>
						<form onSubmit={formAgency.handleSubmit((data) => onSubmit(data))} className="p-4 grid grid-cols-2 gap-6">
							{/* Title */}
							<div className="grid gap-2">
								<FormField
									control={formAgency.control}
									name="title"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Nom de l'agence</FormLabel>
											<FormControl>
												<Input id="title" type="input" {...field} placeholder="..." required />
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>
							</div>

							{/* email */}
							<div className="grid gap-2">
								<FormField
									control={formAgency.control}
									name="agencyContact"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Contact (Optionel)</FormLabel>
											<FormControl>
												<Input id="title" type="input" {...field} placeholder="..." />
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>
							</div>

							{/* contact */}
							<div className="grid gap-2">
								<FormField
									control={formAgency.control}
									name="agencyEmail"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Email (Optionel)</FormLabel>
											<FormControl>
												<Input id="title" type="input" {...field} placeholder="..." />
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>
							</div>

							{/* contact */}
							<div className="grid gap-2">
								<FormField
									control={formAgency.control}
									name="establismentDate"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Année de création </FormLabel>
											<FormControl>
												<Input id="title" type="number" {...field} placeholder="..." />
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>
							</div>

							{/* contact */}
							<div className="grid gap-2 col-span-2">
								<FormField
									control={formAgency.control}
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

							<div className="col-span-2 flex flex-row gap-5 ">
								<Button type="button" variant="secondary" className="cursor-pointer">
									Ignorer
								</Button>

								<Button type="submit" className="cursor-pointer">
									{loading && <LineMdLoadingLoop />}
									{!loading && "Continuer"}
								</Button>
							</div>
						</form>
					</Form>
				)}

				{step == 2 && (
					<Form {...formUser}>
						<form onSubmit={formUser.handleSubmit((data) => onSubmit(data))} className="p-4 grid grid-cols-2 gap-6">
							{/* Nom */}
							<div className="grid gap-2">
								<FormField
									control={formUser.control}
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
									control={formUser.control}
									name="firstName"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Prénom</FormLabel>
											<FormControl>
												<Input id="firstName" type="input" {...field} placeholder="..." />
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>
							</div>

							{/* contact */}
							<div className="grid gap-2">
								<FormField
									control={formUser.control}
									name="contact"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Contact *(Obligatoire)</FormLabel>
											<FormControl>
												<Input id="contact" type="input" {...field} placeholder="22507xxxxxxxx" />
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>
							</div>

							{/* Email */}
							<div className="grid gap-2">
								<FormField
									control={formUser.control}
									name="email"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Email (Optionel)</FormLabel>
											<FormControl>
												<Input id="email" type="input" {...field} placeholder="..." />
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>
							</div>

							{/* password */}
							<div className="grid gap-2">
								<FormField
									control={formUser.control}
									name="password"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Mot de passe </FormLabel>
											<FormControl>
												<Input id="password" type="password" {...field} placeholder="..." required />
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>
							</div>

							{/* confirm password */}
							<div className="grid gap-2 ">
								<FormField
									control={formUser.control}
									name="confirmPassword"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Confirmer le Mot de passe </FormLabel>
											<FormControl>
												<Input id="confirmPassword" type="password" {...field} placeholder="..." required />
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>
							</div>

							<div className="col-span-2 flex flex-row gap-5 ">
								<Button type="button" variant="secondary" className="cursor-pointer">
									Ignorer
								</Button>

								<Button type="submit" className="cursor-pointer bg-green-600">
									{loading && <LineMdLoadingLoop />}
									{!loading && "Soumettre"}
								</Button>
							</div>
						</form>
					</Form>
				)}
			</main>
		</div>
	);
}
