import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { AgencyFormValues, agencyFormSchema } from "../schemas/form.schema";
import { useState } from "react";
import { toast } from "sonner";
import { ICreateAgency, IAgency } from "@/types/agency";
import { DefaultMsgToast } from "@/components/ui/modals/default-toast";
import { createAgency, updateAgency } from "@/service/agency.service";

export const useAgencyForm = (data? : IAgency) => {
    const [loading, setLoading] = useState<boolean>(false);
    const form = useForm<AgencyFormValues>({
        resolver: zodResolver(agencyFormSchema),
        defaultValues: {
            title: data?.title ??  "",
            description:data?.description ??  "",
            contact:data?.contact ??  "",
            email: data?.email ??  undefined,
            address: data?.address ??  "",
            isActive: data?.isActive ??  false,
            establismentDate: data?.establismentDate ?? undefined,
            agencyType: data?.agencyType ?? undefined,
            promotionCompany: data?.promotionCompany ?? "",
        },
    });

   
const onAdd = async (data: AgencyFormValues) => {
        console.log("resultat from onAdd client", data);
        setLoading(true);
        const dataToSend: ICreateAgency = { ...data };
        const response = await createAgency(dataToSend);
        setLoading(false);

        if (response.hasError) {
            console.log("Found error is : ", response.error);
            toast.warning(response.error || "Erreur inconue, veuillez reessayer plus tard", { position: "top-right" });
            return;
        }
        toast.custom(
            (t) =>
                DefaultMsgToast({
                    title: "Opération terminée",
                    message: "Agence ajoutée avec succes ",
                    status: "success",
                }),
            { position: "top-center" }
        );
    };

    const onUpdate = async (old: IAgency, data: AgencyFormValues) => {
        console.log("resultat from onUpdate client", data);
        setLoading(true);
        const dataToSend: ICreateAgency = { ...data };
        const response = await updateAgency(old.id as string ,dataToSend);
        setLoading(false);

        if (response.hasError) {
            console.log("Found error is : ", response.error);
            toast.warning(response.error || "Erreur inconue, veuillez reessayer plus tard", { position: "top-right" });
            return;
        }
        toast.custom(
            (t) =>
                DefaultMsgToast({
                    title: "Opération terminée",
                    message: "Agence modifiée avec succes ",
                    status: "success",
                }),
            { position: "top-center" }
        );
    };

    return { form, onAdd, onUpdate, loading };
};
