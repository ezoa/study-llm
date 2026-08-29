import { NextResponse } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import type { NextRequest } from 'next/server';

// Liste des locales supportées
const locales = ['fr', 'en'];
const defaultLocale = 'fr';

// Middleware next-intl pour la gestion des locales
const intlMiddleware = createMiddleware({
  locales,
  defaultLocale,
  localePrefix: 'always'
});

export async function middleware(request: NextRequest) {
  // Obtenir le token depuis les cookies
  const accessToken = request.cookies.get('accessToken')?.value;
  
  // Obtenir l'URL actuelle
  const { pathname } = request.nextUrl;
  
  // Liste des chemins protégés qui nécessitent une authentification
  const protectedPaths = [
    '/dashboard',
    '/dashboard-home',
    '/dashboard-add-property',
    '/dashboard-my-properties',
    '/dashboard-my-visites',
    '/dashboard-my-reservations',
    '/dashboard-agents',
  ];
  
  // Extraire la locale et le chemin sans locale
  const pathnameHasLocale = locales.some(
    locale => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );
  
  // Extraire la locale et le chemin sans locale
  let currentLocale = defaultLocale;
  let pathWithoutLocale = pathname;
  
  if (pathnameHasLocale) {
    // Si le chemin contient déjà une locale, l'extraire
    currentLocale = pathname.split('/')[1];
    pathWithoutLocale = pathname.replace(`/${currentLocale}`, '') || '/';
  }
  
  // Vérifier si le chemin actuel est protégé
  const isPathProtected = protectedPaths.some(path => 
    pathWithoutLocale.startsWith(path) || pathWithoutLocale === path
  );
  
  // Rediriger vers la page de connexion si:
  // 1. Le chemin est protégé
  // 2. Aucun token n'est présent
  if (isPathProtected && !accessToken) {
    const loginUrl = new URL(`/${currentLocale}/login`, request.url);
    loginUrl.searchParams.set('redirect', pathname);
    
    return NextResponse.redirect(loginUrl);
  }
  
  // Appliquer le middleware next-intl pour gérer les locales
  return intlMiddleware(request);
}

// Configurer sur quels chemins le middleware doit s'exécuter
export const config = {
  matcher: [
    // Matcher pour toutes les routes (avec exceptions pour les ressources statiques, API, etc.)
    '/((?!api|_next/static|_next/image|favicon.ico|images|.*\\.svg$).*)'
  ],
};