import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ClientFormValues, clientFormSchema } from "../schemas/form.schema";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { ICreateUser, IUserDto } from "@/types/user";
import { createClient, signUpUser, updateUser } from "@/service/user.service";
import { DefaultMsgToast } from "@/components/ui/modals/default-toast";

export const useClientForm = (data? : IUserDto) => {
    const router = useRouter();
    const [loading, setLoading] = useState<boolean>(false);
    const form = useForm<ClientFormValues>({
        resolver: zodResolver(clientFormSchema),
        defaultValues: {
            firstName: data?.firstName ??  "",
            lastName: data?.lastName ??  "",
            contact: data?.contact ??  "",
            email: data?.email ??  "",
            password: data ? "" : "", // Only required for new users
            photo: data?.photo ?? "",
            enable: data?.enable ?? true,
        },
    });

   
const onAdd = async (formData: ClientFormValues) => {
        console.log("resultat from onAdd client", formData);
        setLoading(true);
        const dataToSend: ICreateUser = { 
            firstName: formData.firstName,
            lastName: formData.lastName,
            contact: formData.contact,
            email: formData.email || undefined,
            password: formData.password || "",
        };
        const response = await createClient(dataToSend);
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

    const onUpdate = async (old: IUserDto, formData: ClientFormValues) => {
        console.log("resultat from onUpdate client", formData);
        setLoading(true);
        const dataToSend: ICreateUser = { 
            firstName: formData.firstName,
            lastName: formData.lastName,
            contact: formData.contact,
            email: formData.email || undefined,
            password: formData.password || old.contact, // Use contact as fallback for password
        };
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
