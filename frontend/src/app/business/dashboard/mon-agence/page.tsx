import { Button } from "@/components/ui/shadcn/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/shadcn/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/shadcn/avatar";
import { Plus, Pencil } from "lucide-react";

function getInitials(name: string) {
  const parts = name.split(" ");
  return parts.length > 1 ? parts[0][0] + parts[1][0] : name.slice(0, 2);
}

export default function MonAgencePage() {
  // Placeholder data
  const agency = {
    name: "Agence Demo",
    logo: "/images/emblem.png",
    contact: "contact@agencedemo.com",
    phone: "+33 1 23 45 67 89",
    address: "123 Rue de l'Agence, Paris, France",
  };
  const agents = [
    { id: 1, name: "Alice Martin", email: "alice@agencedemo.com" },
    { id: 2, name: "Bob Dupont", email: "bob@agencedemo.com" },
  ];

  return (
    <div className="max-w-4xl mx-auto py-8 space-y-8">
      <Card>
        <CardHeader className="flex flex-row items-center gap-4">
          <Avatar className="w-16 h-16">
            <AvatarImage src={agency.logo} alt={agency.name} />
            <AvatarFallback>{getInitials(agency.name)}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <CardTitle>{agency.name}</CardTitle>
            <div className="text-sm text-muted-foreground">{agency.address}</div>
            <div className="text-sm text-muted-foreground">{agency.contact} | {agency.phone}</div>
          </div>
          <Button variant="outline" size="icon" className="ml-auto" aria-label="Modifier l'agence">
            <Pencil className="w-4 h-4" />
          </Button>
        </CardHeader>
        <CardContent>
          <div className="mt-4">
            <h3 className="font-semibold mb-2">Agents de l'agence</h3>
            {agents.length === 0 ? (
              <div className="text-muted-foreground italic mb-4">Aucun agent pour le moment.</div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                {agents.map(agent => (
                  <div key={agent.id} className="flex items-center gap-3 p-3 border rounded-lg bg-muted/50">
                    <Avatar className="w-10 h-10">
                      <AvatarFallback>{getInitials(agent.name)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="font-medium">{agent.name}</div>
                      <div className="text-xs text-muted-foreground">{agent.email}</div>
                    </div>
                    <Button variant="ghost" size="icon" aria-label={`Modifier ${agent.name}`}>
                      <Pencil className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
            <div className="flex justify-center">
              <Button variant="outline" className="flex items-center gap-2 h-12" aria-label="Ajouter un agent">
                <Plus className="w-4 h-4" /> Ajouter un agent
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
} 