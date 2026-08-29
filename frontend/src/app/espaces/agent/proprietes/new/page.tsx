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
import { Loader2, Home, MapPin, Camera, Settings, CheckCircle, AlertCircle } from "lucide-react";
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
    onSubmit,
    handleCancel
  } = useAddPropertyForm();

  return (
    <main className="max-w-4xl mx-auto py-10 px-4">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center space-x-2">
          <Home className="h-6 w-6 text-primary" />
          <h1 className="text-2xl font-bold">Ajouter une propriété</h1>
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
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-700">
                  Étape {currentStepIndex + 1} sur {steps.length}
                </h2>
                <div className="flex space-x-2">
                  {steps.map((step, index) => (
                    <div
                      key={step}
                      className={`w-3 h-3 rounded-full transition-colors ${
                        validatedSteps.has(step) ? 'bg-green-500' : 
                        index === currentStepIndex ? 'bg-blue-500' : 'bg-gray-300'
                      }`}
                      title={validatedSteps.has(step) ? 'Étape complétée' : 
                             index === currentStepIndex ? 'Étape actuelle' : 'Étape à venir'}
                    />
                  ))}
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((currentStepIndex + 1) / steps.length) * 100}%` }}
                />
              </div>
            </div>

            <Tabs value={currentStep} onValueChange={handleTabChange} className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="general" className="flex items-center space-x-2">
                  <Home className="h-4 w-4" />
                  <span>Général</span>
                </TabsTrigger>
                <TabsTrigger value="details" className="flex items-center space-x-2">
                  <Settings className="h-4 w-4" />
                  <span>Détails</span>
                </TabsTrigger>
                <TabsTrigger value="location" className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4" />
                  <span>Localisation</span>
                </TabsTrigger>
                <TabsTrigger value="media" className="flex items-center space-x-2">
                  <Camera className="h-4 w-4" />
                  <span>Médias</span>
                </TabsTrigger>
              </TabsList>

              {/* Onglet Général */}
              <TabsContent value="general" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Informations générales</CardTitle>
                    <CardDescription>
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
                              className="h-12 px-4 text-base border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-lg transition-all duration-200 bg-white shadow-sm" 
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
                              <SelectTrigger className="h-12 px-4 text-base border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-lg transition-all duration-200 bg-white shadow-sm data-[state=open]:border-blue-500 data-[state=open]:ring-2 data-[state=open]:ring-blue-500/20">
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
                              className="min-h-[120px] px-4 py-3 text-base border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-lg transition-all duration-200 bg-white shadow-sm resize-none"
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
              <TabsContent value="details" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Caractéristiques</CardTitle>
                    <CardDescription>
                      Définissez les caractéristiques techniques de votre propriété
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Surfaces */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                                className="h-12 px-4 text-base border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-lg transition-all duration-200 bg-white shadow-sm" 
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
                                className="h-12 px-4 text-base border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-lg transition-all duration-200 bg-white shadow-sm" 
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
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
                                className="h-12 px-4 text-base border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-lg transition-all duration-200 bg-white shadow-sm" 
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
                                className="h-12 px-4 text-base border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-lg transition-all duration-200 bg-white shadow-sm" 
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
                                className="h-12 px-4 text-base border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-lg transition-all duration-200 bg-white shadow-sm" 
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
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
                                className="h-12 px-4 text-base border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-lg transition-all duration-200 bg-white shadow-sm" 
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
                                className="h-12 px-4 text-base border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-lg transition-all duration-200 bg-white shadow-sm" 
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
                                className="h-12 px-4 text-base border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-lg transition-all duration-200 bg-white shadow-sm" 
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
                      <div className="flex space-x-4">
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
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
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
              <TabsContent value="location" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Localisation</CardTitle>
                    <CardDescription>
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
                              onChange={field.onChange}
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
              <TabsContent value="media" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Images et médias</CardTitle>
                    <CardDescription>
                      Ajoutez des photos de votre propriété
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4 border rounded-lg bg-gray-50">
                      <p className="text-sm text-gray-600 mb-4">
                        Le composant de gestion des images sera intégré ici.
                      </p>
                      <Button variant="outline" className="w-full">
                        <Camera className="h-4 w-4 mr-2" />
                        Ajouter des images
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            {/* Actions */}
            <div className="flex justify-between items-center pt-6 border-t">
              <div className="flex space-x-4">
                <Button 
                  type="button" 
                  variant="outline"
                  onClick={handleCancel}
                  className="h-12 px-6 text-base border-gray-300 hover:border-gray-400 hover:bg-gray-50 rounded-lg transition-all duration-200"
                >
                  Annuler
                </Button>
                {currentStepIndex > 0 && (
                  <Button 
                    type="button" 
                    variant="outline"
                    onClick={handlePrevious}
                    className="h-12 px-6 text-base border-gray-300 hover:border-gray-400 hover:bg-gray-50 rounded-lg transition-all duration-200"
                  >
                    Précédent
                  </Button>
                )}
              </div>
              
              <div className="flex space-x-4">
                {!isLastStep ? (
                  <Button 
                    type="button" 
                    onClick={handleNext}
                    className="h-12 px-8 text-base bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all duration-200 shadow-sm hover:shadow-md"
                  >
                    Suivant
                  </Button>
                ) : (
                  <Button 
                    type="submit" 
                    disabled={loading}
                    className="h-12 px-8 text-base bg-green-600 hover:bg-green-700 text-white rounded-lg transition-all duration-200 shadow-sm hover:shadow-md"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                        Création...
                      </>
                    ) : (
                      <>
                        <CheckCircle className="h-5 w-5 mr-2" />
                        Créer la propriété
                      </>
                    )}
                  </Button>
                )}
              </div>
            </div>
          </form>
        </Form>
      </div>
    </main>
  );
} 