import { ROUTER } from "@/lib/router";
import { useDefaultModalStore } from "@/store/useDefaultModalStore";
import { useParams } from "next/navigation";
import { useCallback, useRef, useState, useEffect } from "react";
import { toast } from "sonner";
import { createDemandeVisite, isVisitTaken } from "@/service/visit.service";
import { CreateVisite, VisiteDto } from "@/types/visite";
import { NotLoggedModal } from "@/components/ui/modals/not-logged-modal";
import { VisiteCreatedModal } from "@/app/house/[id]/detail/components/visite-created-modal";
import { VisiteExistModal } from "@/app/house/[id]/detail/components/visite-exist-modal";
import { getUserSession } from "@/lib/getUserSession";
import { IUserDto } from "@/types/user";

export const useVisiteDemande = () => {
	const { id } = useParams<{ id: string }>();
	const [user, setUser] = useState<IUserDto | null>(null);
	const [dateVisite, setDatevisite] = useState<Date>();
	const [loading, setLoading] = useState<boolean>(false);
	const [error, setError] = useState<string | null>(null);
	const [hasError, setHasError] = useState<boolean>(false);

	const { showModal } = useDefaultModalStore();

	useEffect(() => {
		(async () => {
			const session = await getUserSession();
			setUser(session);
		})();
	}, []);

	const isVisitAlreadyTaken = async () => {
		setLoading(true);
		const response = await isVisitTaken(id);
		setLoading(false);
		console.log("response from api checked visit ::", response.data);
		if (response.hasError) {
			return null;
		}
		return response.data;
	};

	const executeVisitCreation = async (newVisit: CreateVisite) => {
		setLoading(true);
		const response = await createDemandeVisite(newVisit);
		console.log("response from api ::", response.data);
		setLoading(false);
		if (response.hasError) {
			// toast + redirect
			toast.warning("Visite non créee ", { position: "top-right" });
			setHasError(true);
			setError(error as string);
			return
		} 
		showModal(VisiteCreatedModal, {
			visit: response.data,
		});
	};

	const demandVisite = async () => {
		if (!user) {
			showModal(NotLoggedModal);
			return;
		}
		if (!dateVisite) {
			toast.info("Date non précise", { position: "top-right" });
			return;
		}
		const oldVisit = await isVisitAlreadyTaken();
		const newVisit: CreateVisite = {
			propertyId: id,
			wishDate: dateVisite as Date,
			description: " ..",
		};
		if (oldVisit) {
			showModal(VisiteExistModal, {
				oldVisit,
				newVisit,
				handleContinue: async () => {
					await executeVisitCreation(newVisit);
				},
			});
			return;
		}
		await executeVisitCreation(newVisit);
	};

	return {
		hasError,
		loading,
		demandVisite,
		dateVisite,
		setDatevisite,
	};
};
