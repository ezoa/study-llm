'use client';

import { Select, SelectContent, SelectGroup, SelectTrigger, SelectValue } from "@/components/ui/shadcn/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/shadcn/form";
import { useAgenceSelection } from "@/hooks/agency/useAgenceSelection";
import { Button } from "@/components/ui/shadcn/button";
import { useAgenceFetch } from "@/hooks/agency/useAgenceFetch";
import { LineMdLoadingLoop } from "@/components/ui/icons/loading-animation";
import { AgenceListe, onAgenceSelect } from "@/components/ui/agence/component";
import { useRouter } from "next/navigation";
import { ROUTER } from "@/lib/router";

export default function SelectAgencePage() {
	const router = useRouter();
	const { form, loading, onSubmit } = useAgenceSelection();
	const { agences, hasError, loading: loadingAgencies } = useAgenceFetch();
	const returnToHome = () => {
		console.log("[Select Agency] return to home");
		
		router.replace(ROUTER.HOME)
	}
	return (
		<div className="grid place-items-center h-screen bg-blue-50">
			<main className="w-full h-screen sm:max-w-md md:h-[420px] md:shadow md:border md:rounded p-5 bg-white rounded-lg">
				<section className="p-3">
					<div className="w-full">
						<h3 className="text-xl">Pret a rejoindre un agence ?</h3>
					</div>
					<p className="mt-5">Vous pouvez demander a rejoindre votre agence pour beneficier des avantages de l&apos;agence</p>
				</section>

				<Form {...form}>
					<form onSubmit={form.handleSubmit(onSubmit)} className="p-4 grid gap-6">
						{/* Agency */}
						<div className="grid gap-2">
							<FormField
								control={form.control}
								name="agency"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Agence</FormLabel>
										<FormControl>
											<Select defaultValue={field.value} onValueChange={onAgenceSelect(field)}>
												<SelectTrigger className="w-full bg-gray-100 rounded-xl py-5.5">
													<SelectValue placeholder="Selectionner l&apos;agence" />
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
						<Button type="submit" className="cursor-pointer w-full">
							{loading && <LineMdLoadingLoop />}
							{!loading && "Continuer"}
							
						</Button>
						<Button onClick={returnToHome} type="button" variant="secondary" className="cursor-pointer w-full">
							Annuler
						</Button>
					</form>
				</Form>

				<div className="px-5 mt-3 text-sm">
					Si vous êtes propriétaire d&apos;une agence, <p className="cursor-pointer text-blue-600 underline">Enregistrer votre agence</p> 
				</div>
			</main>
		</div>
	);
}
