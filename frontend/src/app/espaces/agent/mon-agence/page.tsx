"use client";

import { Button } from "@/components/ui/shadcn/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/shadcn/card";
import { Avatar, AvatarFallback } from "@/components/ui/shadcn/avatar";
import { Pencil, Loader2 } from "lucide-react";
import { useMonAgence } from "./hooks/useMonAgence";
import PendingRequestsSection from "./components/pending-requests-section";

function getInitials(firstName?: string, lastName?: string) {
  if (!firstName && !lastName) return "--";
  if (firstName && lastName) return `${firstName[0]}${lastName[0]}`.toUpperCase();
  return (firstName || lastName || "--").slice(0, 2).toUpperCase();
}

export default function MonAgencePage() {
  const { user, loading, pendingRequests, pendingLoading, acceptAction, rejectAction } = useMonAgence();

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto py-8">
        <div className="flex items-center justify-center py-8">
          <Loader2 className="h-8 w-8 animate-spin" />
          <span className="ml-2">Chargement...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto py-8">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center text-red-600">
              <h2 className="text-xl font-semibold mb-2">Erreur</h2>
              <p>Impossible de charger les informations utilisateur</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!user.agency) {
    return (
      <div className="max-w-4xl mx-auto py-8">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center text-red-600">
              <h2 className="text-xl font-semibold mb-2">Accès refusé</h2>
              <p>Vous devez être membre d'une agence pour accéder à cette page</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-8 space-y-8">
      {/* Connected Admin Info */}
      <Card>
        <CardHeader className="flex flex-row items-center gap-4">
          <Avatar className="w-16 h-16">
            <AvatarFallback>{getInitials(user.firstName, user.lastName)}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <CardTitle>{user.firstName} {user.lastName}</CardTitle>
            <div className="text-sm text-muted-foreground">ID: {user.id}</div>
          </div>
          <Button variant="outline" size="icon" className="ml-auto" aria-label="Modifier mon profil">
            <Pencil className="w-4 h-4" />
          </Button>
        </CardHeader>
      </Card>

      {/* Agency Info (placeholder) */}
      <Card>
        <CardHeader>
          <CardTitle>Mon Agence</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-muted-foreground">
            <p>Informations détaillées sur l'agence non disponibles dans le profil utilisateur.</p>
            <p>ID de l'agence : <span className="font-mono text-xs">{user.agency}</span></p>
            {/* Pour afficher plus d'infos, il faudrait faire une requête API avec l'ID de l'agence */}
          </div>
        </CardContent>
      </Card>

      {/* Pending Requests Section - Only show for agency admins */}
      {user.userType === 'ADMIN_AGENCY' && (
        <PendingRequestsSection
          pendingRequests={pendingRequests}
          pendingLoading={pendingLoading}
          acceptAction={acceptAction}
          rejectAction={rejectAction}
        />
      )}
    </div>
  );
} 