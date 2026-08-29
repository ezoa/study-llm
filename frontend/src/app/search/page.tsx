"use client";
import { Suspense } from "react";
import { SearchPageComponent } from "./search-component";

export default function SearchPage() {
	
	return (
		<Suspense fallback={<div>Loading search params...</div>}>
			<SearchPageComponent />
		</Suspense>
	);
}
