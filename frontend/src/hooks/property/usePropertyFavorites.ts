import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import {  Property } from "@/types/property";
import { addToFavorites, removeFromFavorites } from "@/service/house.service";
import { useDefaultModalStore } from "@/store/useDefaultModalStore";
import { NotLoggedModal } from "@/components/ui/modals/not-logged-modal";

export const usePropertyFavorites = (isUserConnected: boolean, property?: Property) => {
	const { showModal } = useDefaultModalStore();
	const [loading, setLoading] = useState<boolean>(false);
	const [fav, setFavorite] = useState<boolean>(property?.isFavorite ?? false);
	const hasFetched = useRef(false);

	const toggleFavorite = async () => {
		if (!isUserConnected) {
			showModal(NotLoggedModal);
			return false;
		}
		setLoading(true)
		if (fav) {
			const result = await removeFromFavorites(property?.id as string);
			if (!result.hasError) {
				setFavorite(false);
			} else {
				toast.warning("Echec du retrait des favoris");
			}
		} else {
			const result = await addToFavorites(property?.id as string);
			if (!result.hasError) {
				setFavorite(true);
			}else {
				toast.warning("Echec de l'ajout aux favoris");
			}
		}
		setLoading(false)
	};


	return { toggleFavorite, loading, fav ,setFavorite};
};
