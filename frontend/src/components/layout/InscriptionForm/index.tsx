'use client';

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/shadcn/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/shadcn/card";
import { Input } from "@/components/ui/shadcn/input";
import { Label } from "@/components/ui/shadcn/label";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/shadcn/form";
import { useInscriptionForm } from "@/hooks/auth/useInscriptionForm";
import { LineMdLoadingLoop } from "@/components/ui/icons/loading-animation";
import Link from "next/link";
import { ROUTER } from "@/lib/router";

export default function InscriptionForm({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
	const { form, onSubmit, loading } = useInscriptionForm();

	return (
		<div className={cn("flex flex-col gap-6", className)} {...props}>
			<Card>
				<CardHeader className="text-center">
					<CardTitle className="text-xl">Bienvenu</CardTitle>
					<CardDescription>Crée ton compte avec Google</CardDescription>
				</CardHeader>
				<CardContent>
					<div className="grid gap-6">
						<div className="flex flex-col gap-4">
							<Button variant="outline" className="w-full">
								<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
									<path
										d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
										fill="currentColor"
									/>
								</svg>
								Inscription avec Google
							</Button>
						</div>
						<div className="relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t after:border-border">
							<span className="relative z-10 bg-background px-2 text-muted-foreground">Ou continue avec</span>
						</div>
						<Form {...form}>
							<form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-6">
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

								{/* Password */}
								<div className="grid gap-2">
									<FormField
										control={form.control}
										name="password"
										render={({ field }) => (
											<FormItem>
												<Label htmlFor="password">Mot de passe</Label>

												<FormControl>
													<Input id="password" {...field} type="password" required />
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
								</div>

								{/* Confirm Password */}
								<div className="grid gap-2">
									<FormField
										control={form.control}
										name="confirmPassword"
										render={({ field }) => (
											<FormItem>
												<Label htmlFor="confirmPassword">Confirmer le mot de passe</Label>
												<FormControl>
													<Input id="confirmPassword" {...field} type="password" required />
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
								</div>
								<Button type="submit" className="w-full">
									{loading && <LineMdLoadingLoop />}
									{!loading && "Inscription"}
								</Button>
							</form>
						</Form>

						<div className="text-center text-sm">
							Déja inscrit ?{" "}
							<Link href={ROUTER.CONNEXION}>
								<span className="underline underline-offset-4">Connmexion</span>
							</Link>
						</div>
					</div>
				</CardContent>
			</Card>
			<div className="text-balance text-center text-xs text-muted-foreground [&_a]:underline [&_a]:underline-offset-4 [&_a]:hover:text-primary  ">
				En cliquant sur Connexion, vous acceptez nos <a href="#">Conditions d&apos;utilisation</a>.
			</div>
		</div>
	);
}
