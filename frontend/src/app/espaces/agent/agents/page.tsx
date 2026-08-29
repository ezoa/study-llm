"use client";

import React from "react";
import { useAgentTable } from "./hooks/useAgentTable";
import TableSkeleton from "@/components/ui/TableSkeleton";
import { renderTable } from "@/lib/table.utils";
import { Button } from "@/components/ui/shadcn/button";

export default function AgentsPage() {
  const { loading, columns, table, openAction } = useAgentTable();

  return (
    <main className="w-full min-h-screen">
      <section className="px-3 py-5">
        <div className="w-full flex flex-row gap-3 items-center justify-between">
          <h1 className="text-2xl font-semibold">Gestion des agents</h1>
          <Button onClick={openAction} className="bg-primary text-white font-semibold px-4 py-2 rounded-lg shadow hover:bg-primary/90 transition-all">
            Ajouter un agent
          </Button>
        </div>
        <p className="pl-1 text-gray-700 mb-4">Ajoutez, modifiez ou supprimez les agents de votre agence ici.</p>
      </section>
      <section className="">
        <section className="w-full bg-white rounded-xl shadow p-3">
          {!loading && renderTable(table, columns)}
          {loading && <TableSkeleton />}
        </section>
      </section>
    </main>
  );
} 