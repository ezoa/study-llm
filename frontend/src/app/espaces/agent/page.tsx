"use client";

import React from "react";

export default function AccueilDashboard() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">Bienvenue sur votre tableau de bord professionnel</h1>
      <p className="text-lg text-gray-700 mb-6">
        Retrouvez ici un aperçu de vos activités, statistiques, et accès rapides à vos outils professionnels.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold mb-2">Vos réservations</h2>
          <p className="text-gray-600">Consultez et gérez vos réservations récentes.</p>
        </div>
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold mb-2">Vos visites</h2>
          <p className="text-gray-600">Planifiez et suivez vos visites immobilières.</p>
        </div>
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold mb-2">Vos propriétés</h2>
          <p className="text-gray-600">Gérez vos annonces et propriétés en un clic.</p>
        </div>
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold mb-2">Mon agence</h2>
          <p className="text-gray-600">Accédez aux informations et membres de votre agence.</p>
        </div>
      </div>
    </div>
  );
} 