// src/types/index.d.ts
import { ReactNode } from 'react';

// Déclarations pour les images et autres assets
declare module '*.svg' {
  import React = require('react');
  export const ReactComponent: React.FC<React.SVGProps<SVGSVGElement>>;
  const src: string;
  export default src;
}

declare module '*.jpg' {
  const content: string;
  export default content;
}

declare module '*.png' {
  const content: string;
  export default content;
}

// Types pour les props communes
declare global {
  type WithChildren<T = {}> = T & {
    children?: ReactNode;
  };

  // Ajoutez ici d'autres types globaux dont vous avez besoin
}

// Types pour les bibliothèques externes qui n'ont pas de définitions de types
declare module 'react-modal-video' {
  const content: any;
  export default content;
}

declare module 'aos' {
  const content: any;
  export default content;
}

// Vous pouvez ajouter d'autres déclarations pour vos bibliothèques ici

export { };
