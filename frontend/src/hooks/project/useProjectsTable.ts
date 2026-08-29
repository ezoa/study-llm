import { useState, useEffect } from 'react';
import { IProjectDto } from '@/types/property';
import { ColumnDef } from '@tanstack/react-table';
import { Badge } from '@/components/ui/shadcn/badge';
import { Button } from '@/components/ui/shadcn/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/shadcn/dropdown-menu';
import { MoreHorizontal, Eye, Edit, Trash2, Calendar, MapPin, Building2, Clock, CheckCircle, AlertCircle } from 'lucide-react';

// Données mockées basées sur IProjectDto
const mockProjects: IProjectDto[] = [
  {
    id: "1",
    nom: "Résidence Les Jardins",
    description: "Complexe résidentiel moderne avec 50 appartements",
    type: "RESIDENTIEL",
    statut: "EN_COURS",
    budget: 2500000,
    dateDebut: "2024-01-15",
    dateFin: "2024-12-31",
    localisation: {
      placeId: "place_1",
      name: "Lyon",
      formattedAddress: "Lyon, France",
      latitude: 45.7578,
      longitude: 4.8320,
      city: "Lyon",
      country: "France"
    },
    agent: "agent_1",
    agency: "agency_1",
    enable: true,
    createdAt: "2024-01-15T00:00:00Z",
    updatedAt: "2024-01-15T00:00:00Z"
  },
  {
    id: "2",
    nom: "Villa Premium",
    description: "Villa de luxe avec piscine et jardin paysager",
    type: "RESIDENTIEL",
    statut: "TERMINE",
    budget: 850000,
    dateDebut: "2023-06-01",
    dateFin: "2024-02-15",
    localisation: {
      placeId: "place_2",
      name: "Nice",
      formattedAddress: "Nice, France",
      latitude: 43.7102,
      longitude: 7.2620,
      city: "Nice",
      country: "France"
    },
    agent: "agent_1",
    agency: "agency_1",
    enable: true,
    createdAt: "2023-06-01T00:00:00Z",
    updatedAt: "2024-02-15T00:00:00Z"
  },
  {
    id: "3",
    nom: "Immeuble de bureaux",
    description: "Bâtiment commercial de 5 étages",
    type: "COMMERCIAL",
    statut: "EN_ATTENTE",
    budget: 1800000,
    dateDebut: "2024-09-01",
    dateFin: "2025-06-30",
    localisation: {
      placeId: "place_3",
      name: "Paris",
      formattedAddress: "Paris, France",
      latitude: 48.8566,
      longitude: 2.3522,
      city: "Paris",
      country: "France"
    },
    agent: "agent_1",
    agency: "agency_1",
    enable: true,
    createdAt: "2024-03-01T00:00:00Z",
    updatedAt: "2024-03-01T00:00:00Z"
  }
];

export const useProjectsTable = () => {
  const [loading, setLoading] = useState(true);
  const [projects, setProjects] = useState<IProjectDto[]>([]);

  useEffect(() => {
    // Simuler un appel API
    const fetchProjects = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simuler le délai réseau
      setProjects(mockProjects);
      setLoading(false);
    };

    fetchProjects();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "EN_COURS":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "TERMINE":
        return "bg-green-100 text-green-700 border-green-200";
      case "EN_ATTENTE":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "EN_COURS":
        return <Clock className="h-4 w-4" />;
      case "TERMINE":
        return <CheckCircle className="h-4 w-4" />;
      case "EN_ATTENTE":
        return <AlertCircle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "RESIDENTIEL":
        return "bg-purple-100 text-purple-700 border-purple-200";
      case "COMMERCIAL":
        return "bg-orange-100 text-orange-700 border-orange-200";
      case "MIXTE":
        return "bg-indigo-100 text-indigo-700 border-indigo-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const formatBudget = (budget: number) => {
    if (budget >= 1000000) {
      return `${(budget / 1000000).toFixed(1)}M€`;
    }
    return `${(budget / 1000).toFixed(0)}k€`;
  };

  const columns: ColumnDef<IProjectDto>[] = [
    {
      accessorKey: "nom",
      header: "Projet",
      cell: ({ row }) => (
        <div>
          <div className="text-sm font-medium text-gray-900">
            {row.original.nom}
          </div>
          <div className="text-sm text-gray-500">
            {row.original.description}
          </div>
        </div>
      ),
    },
    {
      accessorKey: "type",
      header: "Type",
      cell: ({ row }) => (
        <Badge 
          variant="outline" 
          className={`text-xs border ${getTypeColor(row.original.type)}`}
        >
          <Building2 className="h-3 w-3 mr-1" />
          {row.original.type}
        </Badge>
      ),
    },
    {
      accessorKey: "statut",
      header: "Statut",
      cell: ({ row }) => (
        <Badge 
          variant="outline" 
          className={`text-xs border ${getStatusColor(row.original.statut)}`}
        >
          {getStatusIcon(row.original.statut)}
          <span className="ml-1">{row.original.statut.replace('_', ' ')}</span>
        </Badge>
      ),
    },
    {
      accessorKey: "budget",
      header: "Budget",
      cell: ({ row }) => (
        <div className="text-sm font-medium text-gray-900">
          {formatBudget(row.original.budget)}
        </div>
      ),
    },
    {
      accessorKey: "localisation",
      header: "Localisation",
      cell: ({ row }) => (
        <div className="flex items-center text-sm text-gray-500">
          <MapPin className="h-4 w-4 mr-1" />
          {row.original.localisation.city}, {row.original.localisation.country}
        </div>
      ),
    },
    {
      accessorKey: "dateDebut",
      header: "Période",
      cell: ({ row }) => (
        <div className="flex items-center text-sm text-gray-500">
          <Calendar className="h-4 w-4 mr-1" />
          {formatDate(row.original.dateDebut)} - {formatDate(row.original.dateFin)}
        </div>
      ),
    },
    {
      id: "actions",
      enableHiding: false,
      cell: ({ row }) => {
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Ouvrir le menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem>
                <Eye className="mr-2 h-4 w-4" />
                Voir les détails
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Edit className="mr-2 h-4 w-4" />
                Modifier
              </DropdownMenuItem>
              <DropdownMenuItem className="text-red-600">
                <Trash2 className="mr-2 h-4 w-4" />
                Supprimer
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];

  const openAction = () => {
    // TODO: Implémenter l'ouverture du formulaire de création
    console.log("Ouvrir le formulaire de création de projet");
  };

  return {
    loading,
    columns,
    projects,
    openAction,
    // Statistiques calculées
    totalProjects: projects.length,
    activeProjects: projects.filter(p => p.statut === "EN_COURS").length,
    completedProjects: projects.filter(p => p.statut === "TERMINE").length,
    plannedProjects: projects.filter(p => p.statut === "EN_ATTENTE").length,
    totalBudget: projects.reduce((sum, p) => sum + p.budget, 0),
  };
};
