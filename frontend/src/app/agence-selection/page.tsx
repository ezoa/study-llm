'use client';

import { Select, SelectContent, SelectGroup, SelectTrigger, SelectValue } from "@/components/ui/shadcn/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/shadcn/form";
import { useAgenceSelection } from "@/hooks/agency/useAgenceSelection";
import { X } from "lucide-react";
import { AgenceListe, onAgenceSelect } from "../../components/ui/agence/component";
import { Button } from "@/components/ui/shadcn/button";
import { useAgenceFetch } from "@/hooks/agency/useAgenceFetch";
import { LineMdLoadingLoop } from "@/components/ui/icons/loading-animation";

export default function SelectAgencePage() {
	const { form, loading, onSubmit } = useAgenceSelection();
	const { agences, hasError, loading: loadingAgencies } = useAgenceFetch();
	return (
		<div className="grid place-items-center h-screen">
			<main className="w-full h-screen sm:max-w-sm md:h-[420px] md:shadow md:border md:rounded pt-5">
				<section className="p-3">
					<div className="w-full flex flex-row gap-3 items-center">
						<X size={18} />
						<h3 className="text-xl">Travaillez vous dans une agence ? </h3>
					</div>
					<p className="pl-3 mt-5">Vous pouvez demander a rejoindre votre agence pour beneficier des avantages de l&apos;agence</p>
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
						<Button type="button" variant="secondary" className="cursor-pointer w-full">
							Ignorer
						</Button>
					</form>
				</Form>

				<div className="px-5 mt-3 text-sm">
					Si vous êtes propriétaire d&apos;une agence, contacter nous 
				</div>
			</main>
		</div>
	);
}
