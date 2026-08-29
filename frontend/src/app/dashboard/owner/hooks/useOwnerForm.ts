import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ownerFormSchema, OwnerFormValues } from "../schemas/form.schema";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { ICreateUser, IUserDto } from "@/types/user";
import { createAgent, updateUser } from "@/service/user.service";
import { DefaultMsgToast } from "@/components/ui/modals/default-toast";

export const useClientForm = (data? : IUserDto) => {
    const router = useRouter();
    const [loading, setLoading] = useState<boolean>(false);
    const form = useForm<OwnerFormValues>({
        resolver: zodResolver(ownerFormSchema),
        defaultValues: {
            firstName: data?.firstName ??  "",
            lastName:data?.lastName ??  "",
            contact:data?.contact ??  "",
            email: data?.email ??  undefined,
            agency: "",
            password: data?.contact ?? "", // hack pour contourner la contrainte sur le mdp
        },
    });




const onAdd = async (data: OwnerFormValues) => {
        console.log("resultat from onAdd client", data);
        setLoading(true);
        const dataToSend: ICreateUser = { ...data };
        const response = await createAgent(dataToSend);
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
                    message: "Client ajouté avec succes ",
                    status: "success",
                }),
            { position: "top-center" }
        );
    };

    const onUpdate = async (old: IUserDto, data: OwnerFormValues) => {
        console.log("resultat from onUpdate client", data);
        setLoading(true);
        const dataToSend: ICreateUser = { ...data };
        const response = await updateUser(old.id ,dataToSend);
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
                    message: "Client modifié avec succes ",
                    status: "success",
                }),
            { position: "top-center" }
        );
    };

    return { form, onAdd, onUpdate, loading };
};
