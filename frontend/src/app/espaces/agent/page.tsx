"use client";

import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/shadcn/card";
import { Button } from "@/components/ui/shadcn/button";
import { Badge } from "@/components/ui/shadcn/badge";
import { 
  Calendar, 
  MapPin, 
  Building2, 
  Users, 
  TrendingUp, 
  Eye, 
  Clock, 
  CheckCircle,
  ArrowRight,
  Plus
} from "lucide-react";
import { useRouter } from "next/navigation";
import { APP_ROUTES } from "@/routes/app.routes";

export default function AccueilDashboard() {
  const router = useRouter();

  const handleNavigate = (route: string) => {
    router.push(route);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Bonjour, bienvenue sur votre tableau de bord
          </h2>
          <p className="text-lg text-gray-600">
            Retrouvez ici un aperçu de vos activités, statistiques, et accès rapides à vos outils professionnels.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Propriétés</p>
                  <p className="text-3xl font-bold text-gray-900">12</p>
                </div>
                <Building2 className="h-10 w-10 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Visites</p>
                  <p className="text-3xl font-bold text-gray-900">8</p>
                </div>
                <MapPin className="h-10 w-10 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Réservations</p>
                  <p className="text-3xl font-bold text-gray-900">5</p>
                </div>
                <Calendar className="h-10 w-10 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Vues</p>
                  <p className="text-3xl font-bold text-gray-900">1.2k</p>
                </div>
                <Eye className="h-10 w-10 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-xl text-gray-900">Actions rapides</CardTitle>
              <CardDescription>
                Accédez rapidement à vos outils essentiels
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button 
                onClick={() => handleNavigate(APP_ROUTES.AGENT_PROPRIETES_NEW)}
                className="w-full justify-start h-12 bg-blue-600 hover:bg-blue-700"
              >
                <Plus className="h-4 w-4 mr-3" />
                Ajouter une propriété
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start h-12 border-gray-300 hover:bg-gray-50"
              >
                <Calendar className="h-4 w-4 mr-3" />
                Planifier une visite
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start h-12 border-gray-300 hover:bg-gray-50"
              >
                <Users className="h-4 w-4 mr-3" />
                Gérer mes clients
              </Button>
            </CardContent>
          </Card>

          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-xl text-gray-900">Activité récente</CardTitle>
              <CardDescription>
                Vos dernières actions et mises à jour
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Nouvelle propriété ajoutée</p>
                  <p className="text-xs text-gray-600">Appartement T3 - Paris 8ème</p>
                </div>
                <span className="text-xs text-gray-500">Il y a 2h</span>
              </div>
              <div className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50">
                <Clock className="h-5 w-5 text-blue-600" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Visite planifiée</p>
                  <p className="text-xs text-gray-600">Maison - Lyon 6ème</p>
                </div>
                <span className="text-xs text-gray-500">Il y a 4h</span>
              </div>
              <div className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50">
                <TrendingUp className="h-5 w-5 text-purple-600" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Nouvelle vue</p>
                  <p className="text-xs text-gray-600">Villa - Nice</p>
                </div>
                <span className="text-xs text-gray-500">Il y a 6h</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Navigation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-gray-200 hover:shadow-md transition-shadow cursor-pointer" 
                onClick={() => handleNavigate(APP_ROUTES.AGENT_PROPRIETES)}>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 rounded-lg bg-blue-100">
                  <Building2 className="h-6 w-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Mes Propriétés</h3>
                  <p className="text-sm text-gray-600 mb-3">Gérez vos annonces et propriétés</p>
                  <div className="flex items-center text-sm text-blue-600 font-medium">
                    <span>Accéder</span>
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-gray-200 hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 rounded-lg bg-green-100">
                  <MapPin className="h-6 w-6 text-green-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Mes Visites</h3>
                  <p className="text-sm text-gray-600 mb-3">Planifiez et suivez vos visites</p>
                  <div className="flex items-center text-sm text-green-600 font-medium">
                    <span>Accéder</span>
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-gray-200 hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 rounded-lg bg-purple-100">
                  <Calendar className="h-6 w-6 text-purple-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Réservations</h3>
                  <p className="text-sm text-gray-600 mb-3">Consultez vos réservations</p>
                  <div className="flex items-center text-sm text-purple-600 font-medium">
                    <span>Accéder</span>
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-gray-200 hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 rounded-lg bg-orange-100">
                  <Users className="h-6 w-6 text-orange-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Mon Agence</h3>
                  <p className="text-sm text-gray-600 mb-3">Informations et membres</p>
                  <div className="flex items-center text-sm text-orange-600 font-medium">
                    <span>Accéder</span>
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
} 