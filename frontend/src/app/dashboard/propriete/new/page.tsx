"use client";
import { PropertyForm } from "../components/form";
import { Property } from "@/types/property";

export default function NewPropertyPage() {
  // No data prop for new property
  return (
    <main className="max-w-2xl mx-auto py-10">
      <PropertyForm title="Ajouter une propriété" data={undefined as unknown as Property} />
    </main>
  );
} 