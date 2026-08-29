"use client";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { Property } from "@/types/property";
import { PropertyForm } from "../components/form";
import { findProperty } from "@/service/house.service";
import TableSkeleton from "@/components/ui/TableSkeleton";

export default function EditPropertyPage() {
  const router = useRouter();
  const params = useParams();
  const { id } = params as { id: string };
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    // You may want to get the real fingerprint from context/auth
    findProperty(id, "dummy-fingerprint").then((res) => {
      if (res && !res.hasError) {
        setProperty(res.data);
      } else {
        router.push("/dashboard/propriete");
      }
    }).finally(() => setLoading(false));
  }, [id, router]);

  if (loading) return <div className="max-w-2xl mx-auto py-10"><TableSkeleton /></div>;
  if (!property) return null;

  return (
    <main className="max-w-2xl mx-auto py-10">
      <PropertyForm title="Modifier la propriété" data={property} />
    </main>
  );
} 