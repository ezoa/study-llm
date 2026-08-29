"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/shadcn/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/shadcn/card";
import { CheckCircle, Home, Plus, ArrowLeft, ExternalLink, MapPin, Calendar, Users, TrendingUp } from "lucide-react";

export default function PropertySuccessPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [propertyName, setPropertyName] = useState<string>("");
  const [countdown, setCountdown] = useState<number>(5);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Animation d'entrée
    setIsVisible(true);
    
    // Récupérer le nom de la propriété depuis les paramètres d'URL
    const name = searchParams.get('propertyName') || "Votre propriété";
    setPropertyName(name);

    // Compte à rebours pour redirection automatique
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          router.push("/espaces/agent/proprietes");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [searchParams, router]);

  const handleViewProperties = () => {
    router.push("/espaces/agent/proprietes");
  };

  const handleAddAnotherProperty = () => {
    router.push("/espaces/agent/proprietes/new");
  };

  const handleGoHome = () => {
    router.push("/espaces/agent");
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-emerald-50 via-blue-50 to-indigo-50 relative overflow-hidden">
      {/* Éléments de fond décoratifs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        <div className={`max-w-4xl w-full transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {/* Carte principale */}
          <Card className="shadow-2xl border-0 bg-white/90 backdrop-blur-xl overflow-hidden">
            {/* Header avec gradient */}
            <div className="bg-gradient-to-r from-emerald-500 via-blue-500 to-indigo-600 p-8 text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="relative z-10 text-center">
                {/* Icône animée */}
                <div className="mx-auto w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mb-6 backdrop-blur-sm border border-white/30">
                  <CheckCircle className="h-12 w-12 text-white animate-pulse" />
                </div>
                
                <CardTitle className="text-4xl font-bold mb-3 text-white">
                  🎉 Propriété créée avec succès !
                </CardTitle>
                
                <CardDescription className="text-xl text-white/90 font-medium">
                  <span className="font-bold text-white">{propertyName}</span> a été ajoutée à votre portefeuille immobilier.
                </CardDescription>
              </div>
            </div>

            <CardContent className="p-8 space-y-8">
              {/* Message de confirmation avec animation */}
              <div className="bg-gradient-to-r from-emerald-50 to-blue-50 border border-emerald-200 rounded-xl p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-100 rounded-full -translate-y-16 translate-x-16 opacity-50"></div>
                <div className="relative z-10">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
                      <CheckCircle className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-emerald-800">Propriété activée</h3>
                  </div>
                  <p className="text-emerald-700 mb-2">
                    Votre propriété est maintenant visible et peut recevoir des demandes de visite.
                  </p>
                  {countdown > 0 && (
                    <div className="flex items-center space-x-2 text-sm text-emerald-600">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                      <span>Redirection automatique dans {countdown} seconde{countdown > 1 ? 's' : ''}...</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Statistiques rapides */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-xl border border-blue-200">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                      <MapPin className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-blue-600 font-medium">Localisation</p>
                      <p className="text-lg font-bold text-blue-800">Enregistrée</p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-emerald-50 to-green-50 p-4 rounded-xl border border-emerald-200">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center">
                      <Calendar className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-emerald-600 font-medium">Disponibilité</p>
                      <p className="text-lg font-bold text-emerald-800">Immédiate</p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-4 rounded-xl border border-purple-200">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                      <TrendingUp className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-purple-600 font-medium">Visibilité</p>
                      <p className="text-lg font-bold text-purple-800">Active</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions principales */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Button
                  onClick={handleViewProperties}
                  className="h-16 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  <ExternalLink className="h-6 w-6 mr-3" />
                  <div className="text-left">
                    <div className="font-semibold">Voir mes propriétés</div>
                    <div className="text-sm opacity-90">Gérer votre portefeuille</div>
                  </div>
                </Button>

                <Button
                  onClick={handleAddAnotherProperty}
                  variant="outline"
                  className="h-16 border-2 border-emerald-300 text-emerald-700 hover:bg-emerald-50 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  <Plus className="h-6 w-6 mr-3" />
                  <div className="text-left">
                    <div className="font-semibold">Ajouter une autre propriété</div>
                    <div className="text-sm opacity-70">Continuer à enrichir</div>
                  </div>
                </Button>
              </div>

              {/* Actions secondaires */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button
                  onClick={handleGoHome}
                  variant="ghost"
                  className="text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-all duration-200"
                >
                  <Home className="h-4 w-4 mr-2" />
                  Tableau de bord
                </Button>

                <Button
                  onClick={() => router.back()}
                  variant="ghost"
                  className="text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-all duration-200"
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Retour en arrière
                </Button>
              </div>

              {/* Informations supplémentaires */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h3 className="font-semibold text-gray-700 mb-4 text-center">Prochaines étapes</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-blue-600 font-bold text-sm">1</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-800 text-sm">Visibilité</p>
                      <p className="text-xs text-gray-600">Votre propriété sera visible dans les résultats de recherche</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50">
                    <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-emerald-600 font-bold text-sm">2</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-800 text-sm">Modification</p>
                      <p className="text-xs text-gray-600">Vous pouvez modifier les informations à tout moment</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-purple-600 font-bold text-sm">3</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-800 text-sm">Notifications</p>
                      <p className="text-xs text-gray-600">Les demandes de visite seront notifiées par email</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Styles CSS pour les animations */}
      <style jsx>{`
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </main>
  );
}
