import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ownerFormSchema, OwnerFormValues } from "../schemas/form.schema";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { IAgentDto } from "@/types/user";
import { createAgent, updateUser } from "@/service/user.service";
import { DefaultMsgToast } from "@/components/ui/modals/default-toast";

export const useOwnerForm = (data? : IAgentDto) => {
    const router = useRouter();
    const [loading, setLoading] = useState<boolean>(false);
    const form = useForm<OwnerFormValues>({
        resolver: zodResolver(ownerFormSchema),
        defaultValues: {
            firstName: data?.firstName ??  "",
            lastName: data?.lastName ??  "",
            contact: data?.contact ??  "",
            email: data?.email ??  "",
            agency: data?.agency?.id ?? "",
            password: data ? "" : "", // Only required for new agents
            userType: data?.userType ?? "AGENT",
            agencyStatus: data?.agencyStatus ?? "",
        },
    });

    const onAdd = async (formData: OwnerFormValues) => {
        setLoading(true);
        const dataToSend = {
            ...formData,
            agency: formData.agency || undefined,
            userType: formData.userType || "AGENT",
            agencyStatus: formData.agencyStatus || undefined,
        };
        const response = await createAgent(dataToSend);
        setLoading(false);

        if (response.hasError) {
            toast.warning(response.error || "Erreur inconue, veuillez reessayer plus tard", { position: "top-right" });
            return;
        }
        toast.custom(
            (t) =>
                DefaultMsgToast({
                    title: "Opération terminée",
                    message: "Agent ajouté avec succes ",
                    status: "success",
                }),
            { position: "top-center" }
        );
    };

    const onUpdate = async (old: IAgentDto, formData: OwnerFormValues) => {
        setLoading(true);
        const dataToSend = {
            ...formData,
            agency: formData.agency || undefined,
            userType: formData.userType || "AGENT",
            agencyStatus: formData.agencyStatus || undefined,
        };
        const response = await updateUser(old.id, dataToSend);
        setLoading(false);

        if (response.hasError) {
            toast.warning(response.error || "Erreur inconue, veuillez reessayer plus tard", { position: "top-right" });
            return;
        }
        toast.custom(
            (t) =>
                DefaultMsgToast({
                    title: "Opération terminée",
                    message: "Agent modifié avec succes ",
                    status: "success",
                }),
            { position: "top-center" }
        );
    };

    return { form, onAdd, onUpdate, loading };
};
