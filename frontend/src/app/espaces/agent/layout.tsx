"use client";
import { DialogRenderer } from "@/components/ui/dialog/DialogRenderer";
import { ModalRenderer } from "@/components/ui/modals/modal-renderer";
import { LogOut, Home, BookOpen, User, Calendar, Eye, Users, Building2, ShieldCheck, Search, Bell, ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { Poppins } from "next/font/google";
import { useState } from "react";
import { useCurrentPath, getActiveNavigationState } from "@/lib/utils/navigation";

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
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const currentPath = useCurrentPath();

  const baseNavigationItems = [
    { href: "/espaces/agent", icon: Home, label: "Accueil" },
    { href: "/espaces/agent/agents", icon: Users, label: "Agents" },
    { href: "/espaces/agent/projets", icon: Building2, label: "Projets" },
    { href: "/espaces/agent/mon-agence", icon: ShieldCheck, label: "Mon Agence" },
    { href: "/espaces/agent/proprietes", icon: BookOpen, label: "Propriétés" },
    { href: "/espaces/agent/reservations", icon: Calendar, label: "Réservations" },
    { href: "/espaces/agent/visites", icon: Eye, label: "Visites" },
    { href: "/espaces/agent/profil", icon: User, label: "Profil" },
  ];

  // Obtenir l'état actif de tous les liens de navigation
  const navigationItems = getActiveNavigationState(currentPath, baseNavigationItems);

  return (
    <>
      <DialogRenderer />
      <div className={`min-h-screen ${poppins.className}`}>
        {/* Top Navigation Bar - Salesforce Style */}
        <header className="bg-white border-b border-gray-200 shadow-sm">
          {/* Main Navigation */}
          <div className="max-w-7xl mx-auto">
            {/* Top Bar with Logo and Search */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3">
              {/* Logo */}
              <div className="flex items-center space-x-3 sm:space-x-4">
                <div className="relative">
                  <img src="/images/emblem.png" alt="Logo" className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg shadow-sm" />
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg blur-sm"></div>
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-base sm:text-lg tracking-tight bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                    Baracah
                  </span>
                  <span className="text-xs text-gray-500 font-medium">Agent Portal</span>
                </div>
              </div>

              {/* Global Search - Hidden on mobile */}
              <div className="hidden md:flex flex-1 max-w-md mx-8">
                
              </div>

              {/* Right Side Actions */}
              <div className="flex items-center space-x-2 sm:space-x-4">
                {/* Notifications - Hidden on mobile */}
                <button className="hidden sm:flex relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
                  <Bell className="h-5 w-5" />
                  <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">
                    3
                  </span>
                </button>

                {/* User Profile - Simplified on mobile */}
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-blue-600 rounded-full flex items-center justify-center">
                    <User className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
                  </div>
                  <span className="hidden sm:block text-sm font-medium text-gray-700">Agent</span>
                  <ChevronDown className="hidden sm:block h-4 w-4 text-gray-500" />
                </div>

                {/* Mobile Menu Button */}
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="sm:hidden p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  {isMobileMenuOpen ? (
                    <X className="h-5 w-5" />
                  ) : (
                    <Menu className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Navigation Tabs - Desktop */}
            <nav className="hidden sm:block px-6">
              <div className="flex items-center space-x-1 border-b border-gray-200 overflow-x-auto">
                {navigationItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link 
                      key={item.href}
                      href={item.href} 
                      className={`flex items-center px-3 sm:px-4 py-3 text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                        item.isActive 
                          ? 'text-blue-600 bg-blue-50 border-b-2 border-blue-600' 
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50 border-b-2 border-transparent hover:border-gray-300'
                      }`}
                    >
                      <Icon className="h-4 w-4 mr-2" />
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </nav>

            {/* Mobile Navigation Menu */}
            {isMobileMenuOpen && (
              <nav className="sm:hidden px-4 pb-4">
                <div className="bg-white border border-gray-200 rounded-lg shadow-lg">
                  <div className="py-2">
                    {navigationItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link 
                          key={item.href}
                          href={item.href} 
                          onClick={() => setIsMobileMenuOpen(false)}
                          className={`flex items-center px-4 py-3 text-sm font-medium transition-colors ${
                            item.isActive 
                              ? 'text-blue-600 bg-blue-50 border-r-2 border-blue-600' 
                              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                          }`}
                        >
                          <Icon className="h-4 w-4 mr-3" />
                          {item.label}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </nav>
            )}
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 bg-[#F7F8FA] min-h-screen">
          <div className="max-w-7xl mx-auto p-4 sm:p-6">
            {children}
          </div>
        </main>
      </div>
      <ModalRenderer />
    </>
  );
} 