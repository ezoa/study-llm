"use client";

import { Select, SelectContent, SelectGroup, SelectTrigger, SelectValue, SelectItem } from "@/components/ui/shadcn/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/shadcn/form";
import { Input } from "@/components/ui/shadcn/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/shadcn/card";
import { Button } from "@/components/ui/shadcn/button";
import { useAddPropertyForm } from "@/hooks/property/useAddPropertyForm";
import { ArrowLeft, Home, MapPin, Euro, Camera, Building, Users, Car, Calendar, Ruler } from "lucide-react";
import { PropertyTypeSelector } from "../../../../components/ui/PropertySelector/select-property-type-simple.component";
import { Textarea } from "@/components/ui/shadcn/textarea";
import { LineMdLoadingLoop } from "@/components/ui/icons/loading-animation";
import { RentOrSaleEnum } from "@/types/enums/property.enum";
import { usePropertyTypesSelector } from "@/hooks/usePropertyTypesSelector";
import { useEffect, useState } from "react";
import { IPropertyTypeDto } from "@/types/property";
import { useRouter } from "next/navigation";
import { ROUTER } from "@/lib/router";
import AddressButtonForm from "@/components/ui/address-button.component";
import ImageComponent from "@/components/ui/image.component";

export default function ProprieteAjoutPage() {
	const router = useRouter();
	const { form, onSubmit, loading, pageLoading } = useAddPropertyForm();
	const [selectedType, setSelectedType] = useState<IPropertyTypeDto | undefined>(undefined);
	const [rentMode, setIsRent] = useState<string>("");
	const { propertyTypes, loading: loadPropertiesTypes, hasError } = usePropertyTypesSelector();

	useEffect(() => {
		if (selectedType && selectedType.forrent != undefined) {
			const correctValue = selectedType.forrent ? RentOrSaleEnum.RENT : RentOrSaleEnum.SALE;
			form.setValue("forrent", correctValue);
			setIsRent(correctValue);
		} else {
			form.setValue("forrent", RentOrSaleEnum.SALE);
			setIsRent(RentOrSaleEnum.SALE);
		}
	}, [selectedType]);

	if (pageLoading) {
		return "Chargement ...";
	}

	return (
		<main className="w-full min-h-screen bg-gray-50/30">
			{/* Header Section */}
			<section className="bg-white shadow-sm border-b">
				<div className="max-w-4xl mx-auto px-6 py-6">
					<div className="flex items-center gap-4 mb-2">
						<Button
							variant="ghost"
							size="sm"
							onClick={() => router.push(ROUTER.USER_PROPRIETE)}
							className="h-8 w-8 p-0"
						>
							<ArrowLeft size={16} />
						</Button>
						<div>
							<h1 className="text-2xl font-bold text-gray-900">Nouvelle propriété</h1>
							<p className="text-gray-600 mt-1">Remplissez le formulaire pour ajouter votre propriété sur le site</p>
						</div>
					</div>
				</div>
			</section>

			{/* Form Section */}
			<div className="max-w-4xl mx-auto px-6 py-8">
				<Form {...form}>
					<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
						{/* Basic Information Card */}
						<Card>
							<CardHeader>
								<CardTitle className="flex items-center gap-2">
									<Home className="h-5 w-5 text-blue-600" />
									Informations générales
								</CardTitle>
								<CardDescription>
									Définissez les informations de base de votre propriété
								</CardDescription>
							</CardHeader>
							<CardContent className="space-y-6">
								<FormField
									control={form.control}
									name="title"
									render={({ field }) => (
										<FormItem>
											<FormLabel className="text-sm font-medium">Titre de la publication</FormLabel>
											<FormControl>
												<Input 
													{...field} 
													placeholder="Ex: Belle villa avec piscine, centre-ville..." 
													className="h-11"
												/>
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name="propertyType.id"
									render={({ field }) => (
										<FormItem>
											<FormLabel className="text-sm font-medium">Type de propriété</FormLabel>
											<FormControl>
												<Select
													defaultValue={field.value}
													onValueChange={async (value?: string) => {
														setSelectedType(propertyTypes.filter((item) => item.id == value).at(0));
														field.onChange(value);
													}}>
													<SelectTrigger className="h-11">
														<SelectValue placeholder="Sélectionner le type de propriété" />
													</SelectTrigger>
													<SelectContent>
														<SelectGroup>
															<PropertyTypeSelector hasError={hasError} loading={loadPropertiesTypes} propertyTypes={propertyTypes} />
														</SelectGroup>
													</SelectContent>
												</Select>
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>

								{!(selectedType && selectedType.forrent) && (
									<FormField
										control={form.control}
										name="forrent"
										render={({ field }) => (
											<FormItem>
												<FormLabel className="text-sm font-medium">Transaction</FormLabel>
												<FormControl>
													<Select
														defaultValue={field.value}
														value={rentMode}
														onValueChange={(value) => {
															setIsRent(value);
															field.onChange(value);
														}}>
														<SelectTrigger className="h-11">
															<SelectValue placeholder="Location ou vente ?" />
														</SelectTrigger>
														<SelectContent>
															<SelectGroup>
																<SelectItem value={RentOrSaleEnum.RENT}>Pour la location</SelectItem>
																<SelectItem value={RentOrSaleEnum.SALE}>Pour la vente</SelectItem>
															</SelectGroup>
														</SelectContent>
													</Select>
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
								)}

								<FormField
									control={form.control}
									name="description"
									render={({ field }) => (
										<FormItem>
											<FormLabel className="text-sm font-medium">Description</FormLabel>
											<FormControl>
												<Textarea 
													{...field} 
													rows={4} 
													placeholder="Décrivez votre propriété en détail : état, équipements, environnement..."
													className="resize-none"
												/>
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>
							</CardContent>
						</Card>

						{/* Property Details Card */}
						<Card>
							<CardHeader>
								<CardTitle className="flex items-center gap-2">
									<Building className="h-5 w-5 text-green-600" />
									Caractéristiques de la propriété
								</CardTitle>
								<CardDescription>
									Précisez les détails techniques et la composition de votre bien
								</CardDescription>
							</CardHeader>
							<CardContent>
								<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
									<FormField
										control={form.control}
										name="floors"
										render={({ field }) => (
											<FormItem>
												<FormLabel className="text-sm font-medium">Nombre d'étages</FormLabel>
												<FormControl>
													<Input 
														{...field} 
														type="number" 
														placeholder="0" 
														className="h-11"
														min="0"
													/>
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>

									<FormField
										control={form.control}
										name="bedrooms"
										render={({ field }) => (
											<FormItem>
												<FormLabel className="text-sm font-medium">Nombre de chambres</FormLabel>
												<FormControl>
													<Input 
														{...field} 
														type="number" 
														placeholder="0" 
														className="h-11"
														min="0"
													/>
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>

									<FormField
										control={form.control}
										name="bathrooms"
										render={({ field }) => (
											<FormItem>
												<FormLabel className="text-sm font-medium">Nombre de salles de bain</FormLabel>
												<FormControl>
													<Input 
														{...field} 
														type="number" 
														placeholder="0" 
														className="h-11"
														min="0"
													/>
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>

									<FormField
										control={form.control}
										name="saloon"
										render={({ field }) => (
											<FormItem>
												<FormLabel className="text-sm font-medium">Nombre de salons</FormLabel>
												<FormControl>
													<Input 
														{...field} 
														type="number" 
														placeholder="0" 
														className="h-11"
														min="0"
													/>
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>

									<FormField
										control={form.control}
										name="squareFootage"
										render={({ field }) => (
											<FormItem>
												<FormLabel className="text-sm font-medium">Surface (m²)</FormLabel>
												<FormControl>
													<Input 
														{...field} 
														type="number" 
														placeholder="0" 
														className="h-11"
														min="1"
													/>
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>

									<FormField
										control={form.control}
										name="maxPeople"
										render={({ field }) => (
											<FormItem>
												<FormLabel className="text-sm font-medium">Capacité maximale</FormLabel>
												<FormControl>
													<Input 
														{...field} 
														type="number" 
														placeholder="Optionnel" 
														className="h-11"
														min="0"
													/>
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
								</div>
							</CardContent>
						</Card>

						{/* Pricing Card */}
						<Card>
							<CardHeader>
								<CardTitle className="flex items-center gap-2">
									<Euro className="h-5 w-5 text-amber-600" />
									Tarification
								</CardTitle>
								<CardDescription>
									Définissez le prix et les modalités de paiement
								</CardDescription>
							</CardHeader>
							<CardContent>
								<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
									<FormField
										control={form.control}
										name="price"
										render={({ field }) => (
											<FormItem>
												<FormLabel className="text-sm font-medium">Prix</FormLabel>
												<FormControl>
													<div className="relative">
														<Input 
															{...field} 
															type="number" 
															placeholder="0" 
															className="h-11 pl-8"
															min="0"
														/>
														<Euro className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
													</div>
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>

									{((selectedType && selectedType.forrent) || rentMode == RentOrSaleEnum.RENT) && (
										<FormField
											control={form.control}
											name="rentalMode"
											render={({ field }) => (
												<FormItem>
													<FormLabel className="text-sm font-medium">Période de paiement</FormLabel>
													<FormControl>
														<Select {...field}>
															<SelectTrigger className="h-11">
																<SelectValue placeholder="Sélectionner la période" />
															</SelectTrigger>
															<SelectContent>
																<SelectGroup>
																	<SelectItem value={"jour"}>Par jour</SelectItem>
																	<SelectItem value={"semaine"}>Par semaine</SelectItem>
																	<SelectItem value={"mois"}>Par mois</SelectItem>
																	<SelectItem value={"année"}>Par année</SelectItem>
																</SelectGroup>
															</SelectContent>
														</Select>
													</FormControl>
													<FormMessage />
												</FormItem>
											)}
										/>
									)}
								</div>
							</CardContent>
						</Card>

						{/* Additional Information Card */}
						<Card>
							<CardHeader>
								<CardTitle className="flex items-center gap-2">
									<Car className="h-5 w-5 text-purple-600" />
									Informations complémentaires
								</CardTitle>
								<CardDescription>
									Ajoutez des détails supplémentaires sur votre propriété
								</CardDescription>
							</CardHeader>
							<CardContent>
								<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
									<FormField
										control={form.control}
										name="parkingSpaces"
										render={({ field }) => (
											<FormItem>
												<FormLabel className="text-sm font-medium">Places de parking</FormLabel>
												<FormControl>
													<Input 
														{...field} 
														type="number" 
														placeholder="0" 
														className="h-11"
														min="0"
													/>
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>

									<FormField
										control={form.control}
										name="yearBuilt"
										render={({ field }) => (
											<FormItem>
												<FormLabel className="text-sm font-medium">Année de construction</FormLabel>
												<FormControl>
													<Input 
														{...field} 
														type="number" 
														placeholder="Ex: 2020" 
														className="h-11"
														min="1800"
														max={new Date().getFullYear()}
													/>
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
								</div>
							</CardContent>
						</Card>

						{/* Location & Media Card */}
						<Card>
							<CardHeader>
								<CardTitle className="flex items-center gap-2">
									<MapPin className="h-5 w-5 text-red-600" />
									Localisation et médias
								</CardTitle>
								<CardDescription>
									Précisez l'emplacement et ajoutez des photos de votre propriété
								</CardDescription>
							</CardHeader>
							<CardContent className="space-y-6">
								<FormField
									control={form.control}
									name="address"
									render={({ field }) => (
										<FormItem>
											<FormLabel className="text-sm font-medium">Adresse</FormLabel>
											<FormControl>
												<AddressButtonForm
													onChange={(value) => {
														console.log("change in adress", value);
														field.onChange(value);
													}}
												/>
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name="contents"
									render={({ field }) => (
										<FormItem>
											<FormLabel className="text-sm font-medium flex items-center gap-2">
												<Camera className="h-4 w-4" />
												Photos de la propriété
											</FormLabel>
											<FormControl>
												<ImageComponent onChange={field.onChange} />
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>
							</CardContent>
						</Card>

						{/* Submit Button */}
						<div className="flex justify-end pt-6">
							<Button 
								type="submit" 
								disabled={loading}
								size="lg"
								className="min-w-[200px] h-12 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg"
							>
								{loading ? (
									<div className="flex items-center gap-2">
										<LineMdLoadingLoop />
										<span>Ajout en cours...</span>
									</div>
								) : (
									<div className="flex items-center gap-2">
										<Home className="h-4 w-4" />
										<span>Ajouter ma propriété</span>
									</div>
								)}
							</Button>
						</div>
					</form>
				</Form>
			</div>
		</main>
	);
}
