"use client";

import { useAddPropertyForm } from "@/hooks/property/useAddPropertyForm";

// Composants UI
import { Button } from "@/components/ui/shadcn/button";
import { Input } from "@/components/ui/shadcn/input";
import { Textarea } from "@/components/ui/shadcn/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/shadcn/select";
import { Checkbox } from "@/components/ui/shadcn/checkbox";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/shadcn/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/shadcn/form";
import { Separator } from "@/components/ui/shadcn/separator";
import { Badge } from "@/components/ui/shadcn/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/shadcn/tabs";
import { Alert, AlertDescription } from "@/components/ui/shadcn/alert";
import { Loader2, Home, MapPin, Camera, Settings, CheckCircle, AlertCircle, Plus, X } from "lucide-react";
import { LocationSelector } from "@/components/ui/location-selector";

export default function NewPropertyPage() {
  const {
    form,
    currentStep,
    currentStepIndex,
    isLastStep,
    steps,
    validatedSteps,
    propertyTypes,
    commodities,
    selectedCommodites,
    loading,
    loadingTypes,
    loadingCommodities,
    error,
    handleNext,
    handlePrevious,
    handleTabChange,
    handleCommoditeToggle,
    handleImageUpload,
    handleImageRemove,
    onSubmit,
    handleCancel
  } = useAddPropertyForm();

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="max-w-4xl mx-auto py-6 sm:py-8 lg:py-10 px-1 sm:px-6 lg:px-8">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center space-x-2">
            <Home className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
            <h1 className="text-xl sm:text-2xl font-bold">Ajouter une propriété</h1>
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {/* Indicateur de progression */}
              <div className="mb-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 space-y-2 sm:space-y-0">
                  <h2 className="text-base sm:text-lg font-semibold text-gray-700">
                    Étape {currentStepIndex + 1} sur {steps.length}
                  </h2>
                  <div className="flex space-x-2">
                    {steps.map((step, index) => (
                      <div
                        key={step}
                        className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-colors ${
                          validatedSteps.has(step) ? 'bg-green-500' : 
                          index === currentStepIndex ? 'bg-blue-500' : 'bg-gray-300'
                        }`}
                        title={validatedSteps.has(step) ? 'Étape complétée' : 
                               index === currentStepIndex ? 'Étape actuelle' : 'Étape à venir'}
                      />
                    ))}
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5 sm:h-2">
                  <div
                    className="bg-blue-500 h-1.5 sm:h-2 rounded-full transition-all duration-300"
                    style={{ width: `${((currentStepIndex + 1) / steps.length) * 100}%` }}
                  />
                </div>
              </div>

              <Tabs value={currentStep} onValueChange={handleTabChange} className="w-full">
                <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 h-auto sm:h-10">
                  <TabsTrigger value="general" className="flex flex-col sm:flex-row items-center space-y-1 sm:space-y-0 sm:space-x-2 py-3 sm:py-2 text-xs sm:text-sm">
                    <Home className="h-3 w-3 sm:h-4 sm:w-4" />
                    <span>Général</span>
                  </TabsTrigger>
                  <TabsTrigger value="details" className="flex flex-col sm:flex-row items-center space-y-1 sm:space-y-0 sm:space-x-2 py-3 sm:py-2 text-xs sm:text-sm">
                    <Settings className="h-3 w-3 sm:h-4 sm:w-4" />
                    <span>Détails</span>
                  </TabsTrigger>
                  <TabsTrigger value="location" className="flex flex-col sm:flex-row items-center space-y-1 sm:space-y-0 sm:space-x-2 py-3 sm:py-2 text-xs sm:text-sm">
                    <MapPin className="h-3 w-3 sm:h-4 sm:w-4" />
                    <span>Localisation</span>
                  </TabsTrigger>
                  <TabsTrigger value="media" className="flex flex-col sm:flex-row items-center space-y-1 sm:space-y-0 sm:space-x-2 py-3 sm:py-2 text-xs sm:text-sm">
                    <Camera className="h-3 w-3 sm:h-4 sm:w-4" />
                    <span>Médias</span>
                  </TabsTrigger>
                </TabsList>

                {/* Onglet Général */}
                <TabsContent value="general" className="space-y-6 mt-6">
                  <Card>
                    <CardHeader className="pb-4">
                      <CardTitle className="text-lg sm:text-xl">Informations générales</CardTitle>
                      <CardDescription className="text-sm">
                        Renseignez les informations de base de votre propriété
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <FormField
                        control={form.control}
                        name="nom"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm font-medium text-gray-700 mb-2">Nom de la propriété *</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="Ex: Villa moderne avec piscine" 
                                className="h-11 sm:h-12 px-4 text-base border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-lg transition-all duration-200 bg-white shadow-sm" 
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="typePropriete"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm font-medium text-gray-700 mb-2">Type de propriété *</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="h-11 sm:h-12 px-4 text-base border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-lg transition-all duration-200 bg-white shadow-sm data-[state=open]:border-blue-500 data-[state=open]:ring-2 data-[state=open]:ring-blue-500/20">
                                  <SelectValue placeholder="Sélectionnez un type" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent className="border-gray-300 bg-white shadow-lg rounded-lg">
                                {loadingTypes ? (
                                  <div className="flex items-center justify-center p-4">
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                  </div>
                                ) : (
                                  propertyTypes.map((type) => (
                                    <SelectItem key={type.id} value={type.id} className="py-3 px-4 hover:bg-blue-50 focus:bg-blue-50">
                                      {type.nom}
                                    </SelectItem>
                                  ))
                                )}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="description"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm font-medium text-gray-700 mb-2">Description *</FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Décrivez votre propriété en détail..."
                                className="min-h-[100px] sm:min-h-[120px] px-4 py-3 text-base border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-lg transition-all duration-200 bg-white shadow-sm resize-none"
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Onglet Détails */}
                <TabsContent value="details" className="space-y-6 mt-6">
                  <Card>
                    <CardHeader className="pb-4">
                      <CardTitle className="text-lg sm:text-xl">Caractéristiques</CardTitle>
                      <CardDescription className="text-sm">
                        Définissez les caractéristiques techniques de votre propriété
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Surfaces */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="surfaceHabitable"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-sm font-medium text-gray-700 mb-2">Surface habitable (m²) *</FormLabel>
                              <FormControl>
                                <Input 
                                  type="number" 
                                  placeholder="120" 
                                  className="h-11 sm:h-12 px-4 text-base border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-lg transition-all duration-200 bg-white shadow-sm" 
                                  {...field}
                                  onChange={(e) => field.onChange(Number(e.target.value))}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="surfaceTotale"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-sm font-medium text-gray-700 mb-2">Surface totale (m²) *</FormLabel>
                              <FormControl>
                                <Input 
                                  type="number" 
                                  placeholder="150" 
                                  className="h-11 sm:h-12 px-4 text-base border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-lg transition-all duration-200 bg-white shadow-sm" 
                                  {...field}
                                  onChange={(e) => field.onChange(Number(e.target.value))}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      {/* Chambres et salles */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        <FormField
                          control={form.control}
                          name="nombreChambres"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-sm font-medium text-gray-700 mb-2">Chambres</FormLabel>
                              <FormControl>
                                <Input 
                                  type="number" 
                                  placeholder="3" 
                                  className="h-11 sm:h-12 px-4 text-base border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-lg transition-all duration-200 bg-white shadow-sm" 
                                  {...field}
                                  onChange={(e) => field.onChange(Number(e.target.value))}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="nombreSallesBain"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-sm font-medium text-gray-700 mb-2">Salles de bain</FormLabel>
                              <FormControl>
                                <Input 
                                  type="number" 
                                  placeholder="2" 
                                  className="h-11 sm:h-12 px-4 text-base border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-lg transition-all duration-200 bg-white shadow-sm" 
                                  {...field}
                                  onChange={(e) => field.onChange(Number(e.target.value))}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="nombreSallesDouche"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-sm font-medium text-gray-700 mb-2">Salles de douche</FormLabel>
                              <FormControl>
                                <Input 
                                  type="number" 
                                  placeholder="1" 
                                  className="h-11 sm:h-12 px-4 text-base border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-lg transition-all duration-200 bg-white shadow-sm" 
                                  {...field}
                                  onChange={(e) => field.onChange(Number(e.target.value))}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      {/* Autres caractéristiques */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        <FormField
                          control={form.control}
                          name="nombreParking"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-sm font-medium text-gray-700 mb-2">Places de parking</FormLabel>
                              <FormControl>
                                <Input 
                                  type="number" 
                                  placeholder="2" 
                                  className="h-11 sm:h-12 px-4 text-base border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-lg transition-all duration-200 bg-white shadow-sm" 
                                  {...field}
                                  onChange={(e) => field.onChange(Number(e.target.value))}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="nombreNiveaux"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-sm font-medium text-gray-700 mb-2">Nombre de niveaux</FormLabel>
                              <FormControl>
                                <Input 
                                  type="number" 
                                  placeholder="2" 
                                  className="h-11 sm:h-12 px-4 text-base border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-lg transition-all duration-200 bg-white shadow-sm" 
                                  {...field}
                                  onChange={(e) => field.onChange(Number(e.target.value))}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="anneeConstruction"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-sm font-medium text-gray-700 mb-2">Année de construction</FormLabel>
                              <FormControl>
                                <Input 
                                  type="number" 
                                  placeholder="2020" 
                                  className="h-11 sm:h-12 px-4 text-base border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-lg transition-all duration-200 bg-white shadow-sm" 
                                  {...field}
                                  onChange={(e) => field.onChange(Number(e.target.value))}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <Separator />

                      {/* Équipements spéciaux */}
                      <div className="space-y-4">
                        <h4 className="font-medium">Équipements spéciaux</h4>
                        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
                          <FormField
                            control={form.control}
                            name="contientPiscine"
                            render={({ field }) => (
                              <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                <FormControl>
                                  <Checkbox
                                    checked={field.value}
                                    onCheckedChange={field.onChange}
                                  />
                                </FormControl>
                                <div className="space-y-1 leading-none">
                                  <FormLabel>Piscine</FormLabel>
                                </div>
                              </FormItem>
                            )}
                          />

                          <FormField
                            control={form.control}
                            name="contientJacuzzi"
                            render={({ field }) => (
                              <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                <FormControl>
                                  <Checkbox
                                    checked={field.value}
                                    onCheckedChange={field.onChange}
                                  />
                                </FormControl>
                                <div className="space-y-1 leading-none">
                                  <FormLabel>Jacuzzi</FormLabel>
                                </div>
                              </FormItem>
                            )}
                          />
                        </div>
                      </div>

                      <Separator />

                      {/* Commodités */}
                      <div className="space-y-4">
                        <h4 className="font-medium">Commodités</h4>
                        {loadingCommodities ? (
                          <div className="flex items-center justify-center p-4">
                            <Loader2 className="h-4 w-4 animate-spin" />
                            <span className="ml-2">Chargement des commodités...</span>
                          </div>
                        ) : (
                          <>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                              {commodities.map((commodity) => (
                                <div key={commodity.id} className="flex items-center space-x-2">
                                  <Checkbox
                                    id={commodity.id}
                                    checked={selectedCommodites.includes(commodity.nom)}
                                    onCheckedChange={() => handleCommoditeToggle(commodity.nom)}
                                  />
                                  <label htmlFor={commodity.id} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                    {commodity.nom}
                                  </label>
                                </div>
                              ))}
                            </div>
                            {selectedCommodites.length > 0 && (
                              <div className="flex flex-wrap gap-2">
                                {selectedCommodites.map((commodite) => (
                                  <Badge key={commodite} variant="secondary">
                                    {commodite}
                                  </Badge>
                                ))}
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Onglet Localisation */}
                <TabsContent value="location" className="space-y-6 mt-6">
                  <Card>
                    <CardHeader className="pb-4">
                      <CardTitle className="text-lg sm:text-xl">Localisation</CardTitle>
                      <CardDescription className="text-sm">
                        Définissez l'emplacement de votre propriété
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <FormField
                        control={form.control}
                        name="localisation"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm font-medium text-gray-700 mb-2">Adresse de la propriété *</FormLabel>
                            <FormControl>
                              <LocationSelector
                                value={field.value}
                                onChange={(value) => {
                                  field.onChange(value);
                                  console.log("🔘 Adresse changée:", value);
                                  console.log("🔍 Structure de la localisation:", {
                                    placeId: value.placeId,
                                    name: value.name,
                                    subtitle: value.subtitle,
                                    formattedAddress: value.formattedAddress,
                                    latitude: value.latitude,
                                    longitude: value.longitude,
                                    city: value.city,
                                    subLocality: value.subLocality,
                                    country: value.country,
                                    areas: value.areas,
                                    googleMapsUri: value.googleMapsUri,
                                    timeZone: value.timeZone
                                  });
                                  console.log("✅ Tous les champs requis sont présents:", {
                                    hasPlaceId: !!value.placeId,
                                    hasName: !!value.name,
                                    hasSubtitle: !!value.subtitle,
                                    hasFormattedAddress: !!value.formattedAddress,
                                    hasLatitude: typeof value.latitude === 'number',
                                    hasLongitude: typeof value.longitude === 'number',
                                    hasCity: !!value.city,
                                    hasSubLocality: !!value.subLocality,
                                    hasCountry: !!value.country,
                                    hasAreas: Array.isArray(value.areas),
                                    hasGoogleMapsUri: !!value.googleMapsUri,
                                    hasTimeZone: !!value.timeZone
                                  });
                                }}
                                placeholder="Entrez l'adresse de votre propriété..."
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Onglet Médias */}
                <TabsContent value="media" className="space-y-6 mt-6">
                  <Card>
                    <CardHeader className="pb-4">
                      <CardTitle className="text-lg sm:text-xl">Images et médias</CardTitle>
                      <CardDescription className="text-sm">
                        Ajoutez des photos de votre propriété (au moins une image requise)
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <FormField
                        control={form.control}
                        name="contents"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm font-medium text-gray-700 mb-4 block">
                              Images de la propriété *
                            </FormLabel>
                            <FormControl>
                              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
                                {/* Cases d'images existantes */}
                                {field.value && field.value.map((image, index) => (
                                  <div key={index} className="relative group">
                                    <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden border-2 border-gray-200 hover:border-blue-300 transition-colors">
                                      <img
                                        src={image}
                                        alt={`Image ${index + 1}`}
                                        className="w-full h-full object-cover"
                                      />
                                      {/* Bouton de suppression */}
                                      <button
                                        type="button"
                                        onClick={() => handleImageRemove(index)}
                                        className="absolute top-1 right-1 sm:top-2 sm:right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                                      >
                                        <X className="h-2 w-2 sm:h-3 sm:w-3" />
                                      </button>
                                    </div>
                                  </div>
                                ))}
                                
                                {/* Bouton d'ajout d'image */}
                                <div className="aspect-square bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-colors cursor-pointer">
                                  <label className="w-full h-full flex flex-col items-center justify-center cursor-pointer p-2">
                                    <input
                                      type="file"
                                      accept="image/*"
                                      onChange={handleImageUpload}
                                      className="hidden"
                                    />
                                    <Plus className="h-6 w-6 sm:h-8 sm:w-8 text-gray-400 mb-1 sm:mb-2" />
                                    <span className="text-xs sm:text-sm text-gray-500 font-medium text-center">Ajouter une image</span>
                                  </label>
                                </div>
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      {/* Message d'aide */}
                      <div className="text-xs sm:text-sm text-gray-600 bg-blue-50 p-3 rounded-lg">
                        <p className="font-medium mb-1">Conseils pour de belles photos :</p>
                        <ul className="list-disc list-inside space-y-1">
                          <li>Utilisez des images de haute qualité (max 5MB par image)</li>
                          <li>Prenez des photos en pleine lumière</li>
                          <li>Montrez les pièces principales et les points forts</li>
                          <li>Évitez les images floues ou sombres</li>
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>

              {/* Actions */}
              <div className="relative">
                {/* Message d'information pour les images */}
                {currentStep === "media" && (!form.watch('contents') || form.watch('contents')?.length === 0) && (
                  <div className="mb-4">
                    <Alert className="bg-yellow-50 border-yellow-200 text-yellow-800">
                      <AlertCircle className="h-4 w-4" />
                      <AlertDescription>
                        Vous devez ajouter au moins une image pour pouvoir créer la propriété.
                      </AlertDescription>
                    </Alert>
                  </div>
                )}
                
                <div className="flex flex-col sm:flex-row justify-between items-center pt-6 border-t space-y-4 sm:space-y-0">
                  <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4 w-full sm:w-auto">
                    <Button 
                      type="button" 
                      variant="outline"
                      onClick={handleCancel}
                      className="h-11 sm:h-12 px-4 sm:px-6 text-base border-gray-300 hover:border-gray-400 hover:bg-gray-50 rounded-lg transition-all duration-200 w-full sm:w-auto"
                    >
                      Annuler
                    </Button>
                    {currentStepIndex > 0 && (
                      <Button 
                        type="button" 
                        variant="outline"
                        onClick={handlePrevious}
                        className="h-11 sm:h-12 px-4 sm:px-6 text-base border-gray-300 hover:border-gray-400 hover:bg-gray-50 rounded-lg transition-all duration-200 w-full sm:w-auto"
                      >
                        Précédent
                      </Button>
                    )}
                  </div>
                  
                  <div className="w-full sm:w-auto">
                    {!isLastStep ? (
                      <Button 
                        type="button" 
                        onClick={handleNext}
                        className="h-11 sm:h-12 px-6 sm:px-8 text-base bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all duration-200 shadow-sm hover:shadow-md w-full sm:w-auto"
                      >
                        Suivant
                      </Button>
                    ) : (
                      <Button 
                        type="submit" 
                        disabled={loading || !form.watch('contents') || form.watch('contents')?.length === 0}
                        className="h-11 sm:h-12 px-6 sm:px-8 text-base bg-green-600 hover:bg-green-700 text-white rounded-lg transition-all duration-200 shadow-sm hover:shadow-md disabled:bg-gray-400 disabled:cursor-not-allowed w-full sm:w-auto"
                      >
                        {loading ? (
                          <>
                            <Loader2 className="h-4 w-4 sm:h-5 sm:w-5 mr-2 animate-spin" />
                            Création...
                          </>
                        ) : (
                          <>
                            <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                            Créer la propriété
                          </>
                        )}
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </form>
          </Form>
        </div>
      </main>
    </div>
  );
} 