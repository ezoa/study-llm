import { DialogRenderer } from "@/components/ui/dialog/DialogRenderer";
import { ModalRenderer } from "@/components/ui/modals/modal-renderer";
import { LogOut, Home, BookOpen, User, Calendar, Eye, Users, Building2, ShieldCheck, Search, Bell, ChevronDown } from "lucide-react";
import Link from "next/link";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

export default function AgentEspaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <DialogRenderer />
      <div className={`min-h-screen ${poppins.className}`}>
        {/* Top Navigation Bar - Salesforce Style */}
        <header className="bg-white border-b border-gray-200 shadow-sm">
          {/* Main Navigation */}
          <div className="max-w-7xl mx-auto">
            {/* Top Bar with Logo and Search */}
            <div className="flex items-center justify-between px-6 py-3">
              {/* Logo */}
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <img src="/images/emblem.png" alt="Logo" className="w-8 h-8 rounded-lg shadow-sm" />
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg blur-sm"></div>
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                    Baracah
                  </span>
                  <span className="text-xs text-gray-500 font-medium">Agent Portal</span>
                </div>
              </div>

              {/* Global Search */}
              <div className="flex-1 max-w-md mx-8">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Rechercher..."
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 bg-gray-50"
                  />
                </div>
              </div>

              {/* Right Side Actions */}
              <div className="flex items-center space-x-4">
                {/* Notifications */}
                <button className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
                  <Bell className="h-5 w-5" />
                  <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">
                    3
                  </span>
                </button>

                {/* User Profile */}
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                    <User className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-sm font-medium text-gray-700">Agent</span>
                  <ChevronDown className="h-4 w-4 text-gray-500" />
                </div>
              </div>
            </div>

            {/* Navigation Tabs */}
            <nav className="px-6">
              <div className="flex items-center space-x-1 border-b border-gray-200">
                <Link 
                  href="/business/dashboard" 
                  className="flex items-center px-4 py-3 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 border-b-2 border-transparent hover:border-gray-300 transition-all duration-200"
                >
                  <Home className="h-4 w-4 mr-2" />
                  Accueil
                </Link>
                <Link 
                  href="/business/dashboard/agents" 
                  className="flex items-center px-4 py-3 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 border-b-2 border-transparent hover:border-gray-300 transition-all duration-200"
                >
                  <Users className="h-4 w-4 mr-2" />
                  Agents
                </Link>
                <Link 
                  href="/business/dashboard/projets" 
                  className="flex items-center px-4 py-3 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 border-b-2 border-transparent hover:border-gray-300 transition-all duration-200"
                >
                  <Building2 className="h-4 w-4 mr-2" />
                  Projets
                </Link>
                <Link 
                  href="/business/dashboard/mon-agence" 
                  className="flex items-center px-4 py-3 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 border-b-2 border-transparent hover:border-gray-300 transition-all duration-200"
                >
                  <ShieldCheck className="h-4 w-4 mr-2" />
                  Mon Agence
                </Link>
                <Link 
                  href="/business/dashboard/proprietes" 
                  className="flex items-center px-4 py-3 text-sm font-medium text-blue-600 bg-blue-50 border-b-2 border-blue-600 transition-all duration-200"
                >
                  <BookOpen className="h-4 w-4 mr-2" />
                  Propriétés
                </Link>
                <Link 
                  href="/business/dashboard/reservations" 
                  className="flex items-center px-4 py-3 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 border-b-2 border-transparent hover:border-gray-300 transition-all duration-200"
                >
                  <Calendar className="h-4 w-4 mr-2" />
                  Réservations
                </Link>
                <Link 
                  href="/business/dashboard/visites" 
                  className="flex items-center px-4 py-3 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 border-b-2 border-transparent hover:border-gray-300 transition-all duration-200"
                >
                  <Eye className="h-4 w-4 mr-2" />
                  Visites
                </Link>
                <Link 
                  href="/business/dashboard/profil" 
                  className="flex items-center px-4 py-3 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 border-b-2 border-transparent hover:border-gray-300 transition-all duration-200"
                >
                  <User className="h-4 w-4 mr-2" />
                  Profil
                </Link>
              </div>
            </nav>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 bg-[#F7F8FA] min-h-screen">
          <div className="max-w-7xl mx-auto p-6">
            {children}
          </div>
        </main>
      </div>
      <ModalRenderer />
    </>
  );
} 