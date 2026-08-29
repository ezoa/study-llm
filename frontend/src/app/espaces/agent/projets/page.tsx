"use client";

import { ArrowLeft, Plus, Home, Search, Filter, Building2, Clock, CheckCircle, TrendingUp, AlertCircle } from "lucide-react";
import TableSkeleton from "@/components/ui/TableSkeleton";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/shadcn/button";
import { Input } from "@/components/ui/shadcn/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/shadcn/card";
import { Badge } from "@/components/ui/shadcn/badge";
import { IProjectDto } from "@/types/property";
import { useState, useEffect } from "react";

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

export default function ProjetsPage() {
	const router = useRouter();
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

	const handleGoHome = () => {
		router.push("/espaces/agent");
	};

	const handleAddProject = () => {
		// TODO: Implémenter l'ouverture du formulaire de création
		console.log("Ouvrir le formulaire de création de projet");
	};

	const formatBudget = (budget: number) => {
		if (budget >= 1000000) {
			return `${(budget / 1000000).toFixed(1)}M€`;
		}
		return `${(budget / 1000).toFixed(0)}k€`;
	};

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

	const formatProjectBudget = (budget: number) => {
		if (budget >= 1000000) {
			return `${(budget / 1000000).toFixed(1)}M€`;
		}
		return `${(budget / 1000).toFixed(0)}k€`;
	};

	// Calcul des statistiques
	const totalProjects = projects.length;
	const activeProjects = projects.filter(p => p.statut === "EN_COURS").length;
	const completedProjects = projects.filter(p => p.statut === "TERMINE").length;
	const plannedProjects = projects.filter(p => p.statut === "EN_ATTENTE").length;
	const totalBudget = projects.reduce((sum, p) => sum + p.budget, 0);
	
	return (
		<div className="min-h-screen bg-gray-50">
			{/* Header */}
			<header className="bg-white border-b border-gray-200">
				<div className="max-w-7xl mx-auto px-6 lg:px-8">
					<div className="flex items-center justify-between h-16">
						<div className="flex items-center space-x-4">
							<button
								onClick={() => router.back()}
								className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
							>
								<ArrowLeft className="h-5 w-5 text-gray-600" />
							</button>
							<div>
								<h1 className="text-2xl font-bold text-gray-900">Mes Projets</h1>
								<p className="text-sm text-gray-600">Gestion de vos projets immobiliers</p>
							</div>
						</div>
						
						<div className="flex items-center space-x-3">
							<Button
								onClick={handleGoHome}
								variant="outline"
								size="sm"
								className="hidden sm:flex border-gray-300 hover:bg-gray-50"
							>
								<Home className="h-4 w-4 mr-2" />
								Tableau de bord
							</Button>
							
							<Button
								onClick={handleAddProject}
								size="sm"
								className="bg-blue-600 hover:bg-blue-700 text-white"
							>
								<Plus className="h-4 w-4 mr-2" />
								Nouveau projet
							</Button>
						</div>
					</div>
				</div>
			</header>

			{/* Main Content */}
			<main className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
				{/* Overview Cards */}
				<div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
					<Card className="border-gray-200">
						<CardContent className="p-6">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-sm font-medium text-gray-600 mb-1">Total</p>
									<p className="text-3xl font-bold text-gray-900">
										{loading ? "..." : totalProjects}
									</p>
								</div>
								<Building2 className="h-10 w-10 text-blue-600" />
							</div>
						</CardContent>
					</Card>

					<Card className="border-gray-200">
						<CardContent className="p-6">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-sm font-medium text-gray-600 mb-1">En cours</p>
									<p className="text-3xl font-bold text-gray-900">
										{loading ? "..." : activeProjects}
									</p>
								</div>
								<Clock className="h-10 w-10 text-blue-600" />
							</div>
						</CardContent>
					</Card>

					<Card className="border-gray-200">
						<CardContent className="p-6">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-sm font-medium text-gray-600 mb-1">Terminés</p>
									<p className="text-3xl font-bold text-gray-900">
										{loading ? "..." : completedProjects}
									</p>
								</div>
								<CheckCircle className="h-10 w-10 text-green-600" />
							</div>
						</CardContent>
					</Card>

					<Card className="border-gray-200">
						<CardContent className="p-6">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-sm font-medium text-gray-600 mb-1">Budget total</p>
									<p className="text-3xl font-bold text-gray-900">
										{loading ? "..." : formatBudget(totalBudget)}
									</p>
								</div>
								<TrendingUp className="h-10 w-10 text-purple-600" />
							</div>
						</CardContent>
					</Card>
				</div>

				{/* Search and Filters */}
				<Card className="border-gray-200 mb-6">
					<CardContent className="p-6">
						<div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
							<div className="flex-1 max-w-lg">
								<div className="relative">
									<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
									<Input
										placeholder="Rechercher un projet..."
										className="pl-10 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
									/>
								</div>
							</div>
							
							<div className="flex items-center space-x-3">
								<Button variant="outline" size="sm" className="flex items-center space-x-2 border-gray-300 hover:bg-gray-50">
									<Filter className="h-4 w-4" />
									<span>Filtres</span>
								</Button>
								
								<Badge variant="outline" className="text-sm border-gray-300">
									{projects.length} projet{projects.length > 1 ? 's' : ''}
								</Badge>
							</div>
						</div>
					</CardContent>
				</Card>

				{/* Projects Table */}
				<Card className="border-gray-200">
					<CardHeader className="border-b border-gray-200 bg-gray-50">
						<div className="flex items-center justify-between">
							<div>
								<CardTitle className="text-xl text-gray-900">Projets</CardTitle>
								<CardDescription className="text-sm text-gray-600 mt-1">
									Gérez vos projets immobiliers et leur progression
								</CardDescription>
							</div>
							{!loading && (
								<Badge variant="secondary" className="text-sm bg-gray-100 text-gray-700">
									{projects.length} projet{projects.length > 1 ? 's' : ''}
								</Badge>
							)}
						</div>
					</CardHeader>
					
					<CardContent className="p-0">
						{loading ? (
							<div className="p-6">
								<TableSkeleton />
							</div>
						) : projects.length > 0 ? (
							<div className="overflow-x-auto">
								<table className="w-full">
									<thead className="bg-gray-50 border-b border-gray-200">
										<tr>
											<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
												Projet
											</th>
											<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
												Type
											</th>
											<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
												Statut
											</th>
											<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
												Budget
											</th>
											<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
												Localisation
											</th>
											<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
												Période
											</th>
											<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
												Actions
											</th>
										</tr>
									</thead>
									<tbody className="bg-white divide-y divide-gray-200">
										{projects.map((project: IProjectDto) => (
											<tr key={project.id} className="hover:bg-gray-50">
												<td className="px-6 py-4 whitespace-nowrap">
													<div>
														<div className="text-sm font-medium text-gray-900">
															{project.nom}
														</div>
														<div className="text-sm text-gray-500">
															{project.description}
														</div>
													</div>
												</td>
												<td className="px-6 py-4 whitespace-nowrap">
													<Badge 
														variant="outline" 
														className={`text-xs border ${getTypeColor(project.type)}`}
													>
														<Building2 className="h-3 w-3 mr-1" />
														{project.type}
													</Badge>
												</td>
												<td className="px-6 py-4 whitespace-nowrap">
													<Badge 
														variant="outline" 
														className={`text-xs border ${getStatusColor(project.statut)}`}
													>
														{getStatusIcon(project.statut)}
														<span className="ml-1">{project.statut.replace('_', ' ')}</span>
													</Badge>
												</td>
												<td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
													{formatProjectBudget(project.budget)}
												</td>
												<td className="px-6 py-4 whitespace-nowrap">
													<div className="flex items-center text-sm text-gray-500">
														<Building2 className="h-4 w-4 mr-1" />
														{project.localisation.city}, {project.localisation.country}
													</div>
												</td>
												<td className="px-6 py-4 whitespace-nowrap">
													<div className="flex items-center text-sm text-gray-500">
														<Clock className="h-4 w-4 mr-1" />
														{formatDate(project.dateDebut)} - {formatDate(project.dateFin)}
													</div>
												</td>
												<td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
													<Button variant="outline" size="sm" className="mr-2">
														Voir
													</Button>
													<Button variant="outline" size="sm">
														Modifier
													</Button>
												</td>
											</tr>
										))}
									</tbody>
								</table>
							</div>
						) : (
							<div className="p-12 text-center">
								<Building2 className="h-16 w-16 text-gray-400 mx-auto mb-4" />
								<h3 className="text-xl font-semibold text-gray-900 mb-2">Aucun projet</h3>
								<p className="text-gray-600 mb-6 max-w-md mx-auto">
									Vous n'avez pas encore créé de projets. 
									Commencez par ajouter votre premier projet immobilier.
								</p>
								<Button onClick={handleAddProject} className="bg-blue-600 hover:bg-blue-700">
									<Plus className="h-4 w-4 mr-2" />
									Ajouter un projet
								</Button>
							</div>
						)}
					</CardContent>
				</Card>
			</main>
		</div>
	);
}
