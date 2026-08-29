import { useEffect, useState } from "react";
import { toast } from "sonner";
import { createReservation } from "@/service/reservation.service";
import { CreateReservation } from "@/types/reservation";
import usePropriete from "@/store/usePropriete";
import useReservation from "@/store/useReservation";
import { useParams, useRouter } from "next/navigation";
import { ROUTER } from "@/lib/router";
import { differenceInCalendarDays } from "date-fns";

export const useReservationExecute = () => {
	const { id } = useParams<{ id: string }>();
	const [nbJour, setNbJour] = useState<number>(0);
	const [loading, setLoading] = useState<boolean>(false);
	const [hasError, setHasError] = useState<boolean>(false);
	const [error, setError] = useState<string | null>(null);

	const router = useRouter();

	const { propriete } = usePropriete();
	const { reservation } = useReservation();



	const executeReservationCreation = async () => {
		setLoading(true);
		const response = await createReservation(reservation as CreateReservation);
		console.log("response from api ::", response.data);
		setLoading(false);
		if (response.hasError) {
			// toast + redirect
			toast.warning("Reservatione non créee ", { position: "top-right" });
			setHasError(true);
			setError(error as string);
			return;
		}
        if (window) {
            window.open(response.data?.redirect_uri,'_blank', "popup=true" )
        }

	};

	useEffect(() => {
		if (!(reservation && propriete)) {
			router.replace(ROUTER.HOUSE_DETAIL(id));
		} else {
            setNbJour(Math.abs(differenceInCalendarDays(reservation.debut, reservation.fin)))
        }
	}, []);

	return {
        nbJour,
		loading,
		hasError,
        propriete,
        reservation,
		executeReservationCreation,
	};
};
