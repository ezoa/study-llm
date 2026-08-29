"use client";

import { Button } from "@/components/ui/shadcn/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/shadcn/card";
import { Input } from "@/components/ui/shadcn/input";
import { Label } from "@/components/ui/shadcn/label";
import { cn } from "@/lib/utils";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/shadcn/form";
import { LineMdLoadingLoop } from "@/components/ui/icons/loading-animation";
import { useAdminLoginForm } from "./hooks/useAdminLoginForm";
import "./index.css";

export default function DashboardAuthPage() {
	const { form, onSubmit, loading } = useAdminLoginForm();
	return (
		<div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10 bg-main">
			<div className="w-full max-w-sm shadow-lg">
				<div className={cn("flex flex-col gap-6")}>
					<Card>
						<CardHeader>
							<CardTitle className="text-2xl">Login Administrateur</CardTitle>
							<CardDescription>Entrer votre email pour vous connecter </CardDescription>
						</CardHeader>
						<CardContent>
							<Form {...form}>
								<form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-6">
									<div className="grid gap-2">
										<FormField
											control={form.control}
											name="username"
											render={({ field }) => (
												<FormItem>
													<FormLabel>Email</FormLabel>
													<FormControl>
														<Input id="email" type="email" {...field} placeholder="abc@baracah.com" required />
													</FormControl>
													<FormMessage />
												</FormItem>
											)}
										/>
									</div>
									<div className="grid gap-2">
										<FormField
											control={form.control}
											name="password"
											render={({ field }) => (
												<FormItem>
													<div className="flex items-center">
														<Label htmlFor="password">Mot de passe</Label>
														<a href="#" className="ml-auto text-sm underline-offset-4 hover:underline">
															mot de passe oublié ?
														</a>
													</div>
													<FormControl>
														<Input id="password" {...field} type="password" required />
													</FormControl>
													<FormMessage />
												</FormItem>
											)}
										/>
									</div>
									<Button type="submit" className="w-full">
										{loading && <LineMdLoadingLoop />}
										{!loading && "Connexion"}
									</Button>
								</form>
							</Form>
						</CardContent>
					</Card>
				</div>
			</div>
		</div>
	);
}
