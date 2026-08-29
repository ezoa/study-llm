import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { agentFormSchema, AgentFormValues } from "../schemas/form.schema";
import { IAgentDto } from "@/types/user";

export const useAgentForm = (data?: IAgentDto) => {
    const form = useForm<AgentFormValues>({
        resolver: zodResolver(agentFormSchema),
        defaultValues: {
            firstName: data?.firstName ?? "",
            lastName: data?.lastName ?? "",
            contact: data?.contact ?? "",
            email: data?.email ?? "",
            password: "", // Always empty for security
            confirmPassword: "", // Always empty for security
            experience: data?.experience ?? "",
            specializations: data?.specializations ?? [],
        },
    });

    return { form };
}; 