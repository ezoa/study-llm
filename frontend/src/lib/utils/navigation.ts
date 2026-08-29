import { usePathname } from 'next/navigation';

/**
 * Hook personnalisé pour détecter la page active dans la navigation
 * @returns {string} Le chemin actuel
 */
export const useCurrentPath = () => {
  const pathname = usePathname();
  return pathname;
};

/**
 * Fonction pour vérifier si un lien de navigation est actif
 * @param currentPath - Le chemin actuel
 * @param linkPath - Le chemin du lien à vérifier
 * @param exact - Si true, vérifie une correspondance exacte, sinon vérifie si le chemin commence par linkPath
 * @returns {boolean} True si le lien est actif
 */
export const isActiveLink = (currentPath: string, linkPath: string, exact: boolean = false): boolean => {
  if (exact) {
    return currentPath === linkPath;
  }
  
  // Pour les liens principaux, vérifier si le chemin actuel commence par le lien
  // Cela permet de garder "Propriétés" actif même sur "/espaces/agent/proprietes/new"
  if (linkPath === '/espaces/agent') {
    return currentPath === linkPath;
  }
  
  return currentPath.startsWith(linkPath);
};

/**
 * Fonction pour obtenir l'état actif de tous les liens de navigation
 * @param currentPath - Le chemin actuel
 * @param navigationItems - Array des items de navigation
 * @returns {Array} Array des items avec leur état actif
 */
export const getActiveNavigationState = (currentPath: string, navigationItems: Array<{
  href: string;
  icon: any;
  label: string;
  isActive?: boolean;
}>) => {
  return navigationItems.map(item => ({
    ...item,
    isActive: isActiveLink(currentPath, item.href)
  }));
};

/**
 * Fonction utilitaire pour obtenir le nom de la page actuelle
 * @param currentPath - Le chemin actuel
 * @returns {string} Le nom de la page
 */
export const getCurrentPageName = (currentPath: string): string => {
  const pathSegments = currentPath.split('/').filter(Boolean);
  
  // Mapping des chemins vers les noms de pages
  const pageNames: Record<string, string> = {
    'espaces': 'Espace Agent',
    'agent': 'Agent',
    'proprietes': 'Propriétés',
    'new': 'Nouvelle Propriété',
    'success': 'Succès',
    'agents': 'Agents',
    'projets': 'Projets',
    'mon-agence': 'Mon Agence',
    'reservations': 'Réservations',
    'visites': 'Visites',
    'profil': 'Profil'
  };
  
  // Retourner le nom de la dernière section du chemin
  const lastSegment = pathSegments[pathSegments.length - 1];
  return pageNames[lastSegment] || 'Page';
};

/**
 * Fonction pour obtenir le breadcrumb du chemin actuel
 * @param currentPath - Le chemin actuel
 * @returns {Array} Array des segments du breadcrumb
 */
export const getBreadcrumb = (currentPath: string): Array<{ name: string; path: string }> => {
  const pathSegments = currentPath.split('/').filter(Boolean);
  const breadcrumb: Array<{ name: string; path: string }> = [];
  
  let currentPathBuilder = '';
  
  pathSegments.forEach((segment, index) => {
    currentPathBuilder += `/${segment}`;
    
    const pageNames: Record<string, string> = {
      'espaces': 'Espaces',
      'agent': 'Agent',
      'proprietes': 'Propriétés',
      'new': 'Nouvelle Propriété',
      'success': 'Succès',
      'agents': 'Agents',
      'projets': 'Projets',
      'mon-agence': 'Mon Agence',
      'reservations': 'Réservations',
      'visites': 'Visites',
      'profil': 'Profil'
    };
    
    breadcrumb.push({
      name: pageNames[segment] || segment,
      path: currentPathBuilder
    });
  });
  
  return breadcrumb;
};
