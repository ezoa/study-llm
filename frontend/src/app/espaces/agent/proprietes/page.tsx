"use client";

import { ArrowLeft, Plus, Home, Search, Filter, Building2, Eye, EyeOff, TrendingUp } from "lucide-react";
import { usePropertiesAgentTable } from "@/hooks/property/usePropertiesAgentTable";
import TableSkeleton from "@/components/ui/TableSkeleton";
import { renderDynamicTableFooter, renderTable, renderTableHeader } from "@/lib/table.utils";
import { useRouter } from "next/navigation";
import { APP_ROUTES } from "@/routes/app.routes";
import { Button } from "@/components/ui/shadcn/button";
import { Input } from "@/components/ui/shadcn/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/shadcn/card";
import { Badge } from "@/components/ui/shadcn/badge";

export default function MesProprietePage() {
	const { columns, loading, table, openAction, fetchLess, fetchMore, currentPage, totalPage } = usePropertiesAgentTable();
	const router = useRouter();
	
	const handleAddProperty = () => {
		router.push(APP_ROUTES.AGENT_PROPRIETES_NEW);
	};

	const handleGoHome = () => {
		router.push("/espaces/agent");
	};
	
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
								<h1 className="text-2xl font-bold text-gray-900">Mes Propriétés</h1>
								<p className="text-sm text-gray-600">Gestion de votre portefeuille immobilier</p>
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
								onClick={handleAddProperty}
								size="sm"
								className="bg-blue-600 hover:bg-blue-700 text-white"
							>
								<Plus className="h-4 w-4 mr-2" />
								Nouvelle propriété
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
										{loading ? "..." : table.getRowModel().rows.length}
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
									<p className="text-sm font-medium text-gray-600 mb-1">Actives</p>
									<p className="text-3xl font-bold text-gray-900">
										{loading ? "..." : table.getRowModel().rows.filter(row => row.original.enable).length}
									</p>
								</div>
								<Eye className="h-10 w-10 text-green-600" />
							</div>
						</CardContent>
					</Card>

					<Card className="border-gray-200">
						<CardContent className="p-6">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-sm font-medium text-gray-600 mb-1">En attente</p>
									<p className="text-3xl font-bold text-gray-900">
										{loading ? "..." : table.getRowModel().rows.filter(row => !row.original.enable).length}
									</p>
								</div>
								<EyeOff className="h-10 w-10 text-gray-500" />
							</div>
						</CardContent>
					</Card>

					<Card className="border-gray-200">
						<CardContent className="p-6">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-sm font-medium text-gray-600 mb-1">Vues totales</p>
									<p className="text-3xl font-bold text-gray-900">
										{loading ? "..." : table.getRowModel().rows.reduce((sum, row) => sum + (row.original.nombreVues || 0), 0)}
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
										placeholder="Rechercher une propriété..."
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
									Page {currentPage} sur {totalPage}
								</Badge>
							</div>
						</div>
					</CardContent>
				</Card>

				{/* Properties Table */}
				<Card className="border-gray-200">
					<CardHeader className="border-b border-gray-200 bg-gray-50">
						<div className="flex items-center justify-between">
							<div>
								<CardTitle className="text-xl text-gray-900">Propriétés</CardTitle>
								<CardDescription className="text-sm text-gray-600 mt-1">
									Gérez vos propriétés et leur visibilité
								</CardDescription>
							</div>
							{!loading && (
								<Badge variant="secondary" className="text-sm bg-gray-100 text-gray-700">
									{table.getRowModel().rows.length} propriété{table.getRowModel().rows.length > 1 ? 's' : ''}
								</Badge>
							)}
						</div>
					</CardHeader>
					
					<CardContent className="p-0">
						{loading ? (
							<div className="p-6">
								<TableSkeleton />
							</div>
						) : table.getRowModel().rows.length > 0 ? (
							<div className="overflow-x-auto">
								{renderTable(table, columns)}
							</div>
						) : (
							<div className="p-12 text-center">
								<Building2 className="h-16 w-16 text-gray-400 mx-auto mb-4" />
								<h3 className="text-xl font-semibold text-gray-900 mb-2">Aucune propriété</h3>
								<p className="text-gray-600 mb-6 max-w-md mx-auto">
									Vous n'avez pas encore ajouté de propriétés à votre portefeuille. 
									Commencez par ajouter votre première propriété.
								</p>
								<Button onClick={handleAddProperty} className="bg-blue-600 hover:bg-blue-700">
									<Plus className="h-4 w-4 mr-2" />
									Ajouter une propriété
								</Button>
							</div>
						)}
					</CardContent>
				</Card>

				{/* Pagination */}
				{!loading && table.getRowModel().rows.length > 0 && (
					<div className="mt-6">
						{renderDynamicTableFooter(table, fetchLess, fetchMore, currentPage, totalPage)}
					</div>
				)}
			</main>
		</div>
	);
}
