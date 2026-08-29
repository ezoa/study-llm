"use client";

import React from "react";
import { IAgentDto } from "@/types/user";
import { Button } from "@/components/ui/shadcn/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/shadcn/card";
import { Avatar, AvatarFallback } from "@/components/ui/shadcn/avatar";
import { Check, X, Loader2 } from "lucide-react";

interface PendingRequestsSectionProps {
  pendingRequests: IAgentDto[];
  pendingLoading: boolean;
  acceptAction: (agent: IAgentDto) => void;
  rejectAction: (agent: IAgentDto) => void;
}

function getInitials(firstName: string, lastName: string) {
  return `${firstName[0]}${lastName[0]}`.toUpperCase();
}

export default function PendingRequestsSection({ 
  pendingRequests, 
  pendingLoading, 
  acceptAction, 
  rejectAction 
}: PendingRequestsSectionProps) {
  if (pendingLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Demandes d'adhésion en attente</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-6 w-6 animate-spin" />
            <span className="ml-2">Chargement des demandes...</span>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Demandes d'adhésion en attente</CardTitle>
        <div className="text-sm text-muted-foreground">
          {pendingRequests.length === 0 
            ? "Aucune demande d'adhésion en attente" 
            : `${pendingRequests.length} demande${pendingRequests.length > 1 ? 's' : ''} d'adhésion en attente`
          }
        </div>
      </CardHeader>
      <CardContent>
        {pendingRequests.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <p>Aucune demande d'adhésion en attente</p>
          </div>
        ) : (
          <div className="space-y-4">
            {pendingRequests.map((agent) => (
              <div key={agent.id} className="flex items-center gap-4 p-4 border rounded-lg bg-muted/30">
                <Avatar className="w-12 h-12">
                  <AvatarFallback>
                    {getInitials(agent.firstName, agent.lastName)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="font-medium">
                    {agent.firstName} {agent.lastName}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {agent.email}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {agent.contact}
                  </div>
                  {agent.experience && (
                    <div className="text-xs text-muted-foreground mt-1">
                      Expérience: {agent.experience}
                    </div>
                  )}
                  {agent.specializations && agent.specializations.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {agent.specializations.map((spec, index) => (
                        <span 
                          key={index} 
                          className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => acceptAction(agent)}
                    className="text-green-600 border-green-600 hover:bg-green-50"
                  >
                    <Check className="h-4 w-4 mr-1" />
                    Accepter
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => rejectAction(agent)}
                    className="text-red-600 border-red-600 hover:bg-red-50"
                  >
                    <X className="h-4 w-4 mr-1" />
                    Refuser
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
} 