"use client";

import FooterPage from "@/components/layout/Footer";
import HouseListSearch from "@/components/layout/HouseList/search";
import FullNavBar from "@/components/layout/Navbar/full-mavbar";
import SearchHouse from "@/components/ui/Search/home-search";
import { useSearchedProperties } from "@/hooks/property/useSearchedProperties";

export default function SearchPage() {
	const { loading, properties, currentPage, totalPage, fetchMore } = useSearchedProperties();
	return (
		<main className="w-full">
			<FullNavBar />
			{/** Search component */}
			<div className="pt-8 sticky top-0 bg-white z-[100]">
				<SearchHouse />
			</div>

			<section className="max-w-7xl mx-auto">
				<HouseListSearch currentPage={currentPage} properties={properties} totalPage={totalPage} />
			</section>
			<FooterPage />
		</main>
	);
}
