This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.



Welcome to Baracah


Email : admin@agence1.com
Téléphone : 0102030401
Type de compte : Agent Immobilier
Type d'agence : Nouvelle agenceAgence existante
Nom de l'agence : VialexBTP_
Email de l'agence : vialexBTP_@gmail.com
Contact de l'agence : 0102030478
Date de création : 09/03/2023
Mot de passe : passw•••

Utilissateur simple
    anibev3@gmail.com
    0908070605
    password


===========> UTILISATEUR SIMPLE

    - Contact : 0809070605
    - Mdp : password

===========> AGENT IMMOBILIER INDEPENDANT

    - Contact : 0709080605
    - Mdp : password

    - Contact : 0287367836
    - Mdp : Pa$$w0rd!

===========> AGENT IMMOBILIER DEPENDANT

    - Contact : 0409080706
    - Mdp : password

    - Contact : 0875685788
    - Mdp : password

    - Contact : 0102890401
    - Mdp : password

===========> ADMINISTRATEUR AGENCE IMMOBILIÈRE

    - Contact : 0356972567
    - Mdp : password


/agencies/:id/validate/:user (PUT)


// // middleware.ts
// import type { NextRequest } from 'next/server';
// import { NextResponse } from 'next/server';

// export function middleware(request: NextRequest) {
//   const authToken = request.cookies.get('auth-storage');
//   const isAuthPage = request.nextUrl.pathname.startsWith('/auth');
  
//   // Si l'utilisateur n'est pas authentifié et essaie d'accéder à une page protégée
//   if (!authToken && !isAuthPage) {
//     return NextResponse.redirect(new URL('/auth/login', request.url));
//   }

//   // Si l'utilisateur est authentifié et essaie d'accéder aux pages d'auth
//   if (authToken && isAuthPage) {
//     return NextResponse.redirect(new URL('/dashboard', request.url));
//   }

//   return NextResponse.next();
// }

// export const config = {
//   matcher: [
//     /*
//      * Match all request paths except for the ones starting with:
//      * - api (API routes)
//      * - _next/static (static files)
//      * - _next/image (image optimization files)
//      * - favicon.ico (favicon file)
//      * - public folder
//      */
//     '/((?!api|_next/static|_next/image|favicon.ico|public).*)',
//   ],
// };