import { useDefaultModalStore } from "@/store/useDefaultModalStore";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { NotLoggedModal } from "@/components/ui/modals/not-logged-modal";
import { CreateReservation } from "@/types/reservation";
import { DateRange } from "react-day-picker";
import { differenceInCalendarDays } from "date-fns";
import useReservation from "@/store/useReservation";
import { getUserSession } from "@/lib/getUserSession";
import { IUserDto } from "@/types/user";

export const useReservationCreate = () => {
	const { id } = useParams<{ id: string }>();
	const [user, setUser] = useState<IUserDto | null>(null);
	const [price, setPrice] = useState<number>(0);
	const [priceHouse, setFixedPrice] = useState<number>(0);
	const [nbDays, setNbDays] = useState<number>(0);
	const [interval, setintervalReservation] = useState<DateRange>();

	const { showModal } = useDefaultModalStore();
	const { add } = useReservation();

	useEffect(() => {
		(async () => {
			const session = await getUserSession();
			setUser(session);
		})();
	}, []);

	const demandReservation = async () => {
		if (!user) {
			showModal(NotLoggedModal);
			return false;
		}
		if (!interval?.from || !interval.to) {
			toast.info("Dates obligatoires", { position: "top-right" });
			return false;
		}
		const newReservation: CreateReservation = {
			propertyId: id,
			debut: interval?.from as Date,
			fin: interval?.to as Date,
			price,
			description: " ..",
		};

		add(newReservation);
		return true;
	};

	useEffect(() => {
		if (interval && interval.from && interval.to) {
			const nbJour = differenceInCalendarDays(interval.from, interval.to);
			setNbDays(Math.abs(differenceInCalendarDays(interval.from, interval.to)));
			setPrice(Math.abs(priceHouse * nbJour));
		}
	}, [interval]);

	return {
		setFixedPrice,
		setPrice,
		price,
		nbDays,
		setNbDays,
		demandReservation,
		interval,
		setintervalReservation,
	};
};
