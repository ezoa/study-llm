'use client';

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/shadcn/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/shadcn/card";
import { Input } from "@/components/ui/shadcn/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/shadcn/form";
import { useInscriptionForm } from "@/hooks/auth/useInscriptionForm";
import { useGoogleConnexion } from "@/hooks/auth/useGoogleConnexion";
import Link from "next/link";
import { ROUTER } from "@/lib/router";

export default function InscriptionForm({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
	const { form, onSubmit, loading } = useInscriptionForm();
	const { openGoogleLogin } = useGoogleConnexion();

	return (
		<div className={cn("flex flex-col gap-6 w-full max-w-md mx-auto", className)} {...props}>
			<Card className="shadow-lg border-0 bg-white/95 backdrop-blur-sm">
				<CardHeader className="text-center space-y-2 pb-6">
					<CardTitle className="text-2xl font-bold text-gray-900">Bienvenue</CardTitle>
					<CardDescription className="text-gray-600">
						Créez votre compte ProConnect
					</CardDescription>
				</CardHeader>
				<CardContent className="space-y-6">
					<div className="space-y-4">
						<Button 
							variant="outline" 
							className="w-full h-12 bg-white hover:bg-gray-50 border-2 border-gray-200 hover:border-gray-300 transition-all duration-200" 
							onClick={openGoogleLogin}
						>
							<svg className="w-5 h-5 mr-3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
								<path
									d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
									fill="currentColor"
								/>
							</svg>
							Continuer avec Google
						</Button>
					</div>
					
					<div className="relative">
						<div className="absolute inset-0 flex items-center">
							<span className="w-full border-t border-gray-200" />
						</div>
						<div className="relative flex justify-center text-xs uppercase">
							<span className="bg-white px-2 text-gray-500">Ou</span>
						</div>
					</div>

					<Form {...form}>
						<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
							<div className="grid grid-cols-2 gap-4">
								<FormField
									control={form.control}
									name="lastName"
									render={({ field }) => (
										<FormItem>
											<FormLabel className="text-sm font-medium text-gray-700">Nom</FormLabel>
											<FormControl>
												<Input 
													id="lastName" 
													type="text" 
													{...field} 
													placeholder="Votre nom" 
													className="h-12 px-4 border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
													required 
												/>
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
											<FormLabel className="text-sm font-medium text-gray-700">Prénoms</FormLabel>
											<FormControl>
												<Input 
													id="firstName" 
													type="text" 
													{...field} 
													placeholder="Vos prénoms" 
													className="h-12 px-4 border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
													required 
												/>
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>
							</div>

							<FormField
								control={form.control}
								name="contact"
								render={({ field }) => (
									<FormItem>
										<FormLabel className="text-sm font-medium text-gray-700">Numéro de téléphone</FormLabel>
										<FormControl>
											<Input 
												id="contact" 
												type="tel" 
												{...field} 
												placeholder="07 12 34 56 78" 
												className="h-12 px-4 border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
												required 
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
							
							<FormField
								control={form.control}
								name="password"
								render={({ field }) => (
									<FormItem>
										<FormLabel className="text-sm font-medium text-gray-700">Mot de passe</FormLabel>
										<FormControl>
											<Input 
												id="password" 
												{...field} 
												type="password" 
												placeholder="Créez votre mot de passe"
												className="h-12 px-4 border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
												required 
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
							
							<FormField
								control={form.control}
								name="confirmPassword"
								render={({ field }) => (
									<FormItem>
										<FormLabel className="text-sm font-medium text-gray-700">Confirmer le mot de passe</FormLabel>
										<FormControl>
											<Input 
												id="confirmPassword" 
												{...field} 
												type="password" 
												placeholder="Confirmez votre mot de passe"
												className="h-12 px-4 border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
												required 
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
							
							<Button 
								type="submit" 
								className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all duration-200 shadow-md hover:shadow-lg"
								disabled={loading}
							>
								{loading ? (
									<div className="flex items-center justify-center">
										<div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
										Inscription en cours...
									</div>
								) : (
									"Créer un compte"
								)}
							</Button>
						</form>
					</Form>

					<div className="text-center text-sm text-gray-600">
						Déjà inscrit ?{" "}
						<Link href={ROUTER.CONNEXION}>
							<span className="text-blue-600 hover:text-blue-700 font-medium underline-offset-4 hover:underline transition-colors">
								Se connecter
							</span>
						</Link>
					</div>
				</CardContent>
				
				<CardFooter className="flex justify-center pt-4 border-t border-gray-100">
					<Link href={ROUTER.AGENT_INSCRIPTION}>
						<Button variant="link" className="text-sm text-gray-500 hover:text-gray-700 transition-colors">
							Vous êtes un agent ? Inscrivez-vous ici
						</Button>
					</Link>
				</CardFooter>
			</Card>
			
			<div className="text-center text-xs text-gray-500">
				En vous inscrivant, vous acceptez nos{" "}
				<Link href="/terms" className="text-blue-600 hover:text-blue-700 underline-offset-4 hover:underline">
					Conditions d&apos;utilisation
				</Link>{" "}
				et notre{" "}
				<Link href="/privacy" className="text-blue-600 hover:text-blue-700 underline-offset-4 hover:underline">
					Politique de confidentialité
				</Link>
			</div>
		</div>
	);
}
