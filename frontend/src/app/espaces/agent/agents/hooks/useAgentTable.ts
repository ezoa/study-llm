import { useState, useRef, useEffect } from "react";
import { columns } from "../components/columns";
import { useDefaultModalStore } from "@/store/useDefaultModalStore";
import { AgentForm } from "../components/form";
import {
  getCoreRowModel,
  useReactTable,
  ColumnDef,
} from "@tanstack/react-table";
import { fetchAgents as fetchAgentsApi, createAgent as createAgentApi, updateAgent as updateAgentApi, deleteAgent as deleteAgentApi, updateAgentType as updateAgentTypeApi } from "@/service/agent.service";
import { IAgentDto } from "@/types/user";
import { useDialogService } from "@/store/dialog-service";
import { DeleteDefaultdialog } from "@/components/ui/modals/delete-modal";
import { toast } from "sonner";
import { AgentFormValues } from "../schemas/form.schema";
import { DefaultMsgToast } from "@/components/ui/modals/default-toast";

export const useAgentTable = () => {
  const hasFetched = useRef(false);
  const [data, setData] = useState<IAgentDto[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const { openDialog } = useDialogService();

  const fetchAgents = async () => {
    setLoading(true);
    try {
      const response = await fetchAgentsApi();
      if (!response.hasError) {
        setData(Array.isArray(response.data) ? response.data : []);
      } else {
        setData([]);
      }
    } catch (error) {
      setData([]);
    }
    setLoading(false);
  };

  const handleCreateAgent = async (formValues: AgentFormValues) => {
    setLoading(true);
    const dataToSend = {
      ...formValues,
      email: formValues.email || undefined,
      password: formValues.password || undefined,
      confirmPassword: undefined,
    };
    const response = await createAgentApi(dataToSend);
    setLoading(false);

    if (response.hasError) {
      toast.warning(response.error || "Erreur inconnue, veuillez réessayer plus tard", { position: "top-right" });
      return false;
    }
    toast.custom(
      (t) =>
        DefaultMsgToast({
          title: "Opération terminée",
          message: "Agent ajouté avec succès",
          status: "success",
        }),
      { position: "top-center" }
    );
    return true;
  };

  const handleUpdateAgent = async (agent: IAgentDto, formValues: AgentFormValues) => {
    setLoading(true);
    const dataToSend = {
      ...formValues,
      email: formValues.email || undefined,
      password: undefined,
      confirmPassword: undefined,
    };
    const response = await updateAgentApi(agent.id, dataToSend);
    setLoading(false);

    if (response.hasError) {
      toast.warning(response.error || "Erreur inconnue, veuillez réessayer plus tard", { position: "top-right" });
      return false;
    }
    toast.custom(
      (t) =>
        DefaultMsgToast({
          title: "Opération terminée",
          message: "Agent modifié avec succès",
          status: "success",
        }),
      { position: "top-center" }
    );
    return true;
  };

  const handleUpdateAgentType = async (agent: IAgentDto, newType: 'AGENT' | 'ADMIN_AGENCY') => {
    setLoading(true);
    const response = await updateAgentTypeApi(agent.id, newType);
    setLoading(false);

    if (response.hasError) {
      toast.warning(response.error || "Erreur inconnue, veuillez réessayer plus tard", { position: "top-right" });
      return false;
    }
    
    const typeLabel = newType === 'ADMIN_AGENCY' ? 'Administrateur' : 'Agent';
    toast.custom(
      (t) =>
        DefaultMsgToast({
          title: "Opération terminée",
          message: `${agent.firstName} ${agent.lastName} est maintenant ${typeLabel}`,
          status: "success",
        }),
      { position: "top-center" }
    );
    return true;
  };

  const deleteAgent = async (id: string) => {
    setLoading(true);
    const response = await deleteAgentApi(id);
    console.log("Response from API:", response.data);
    if (response.hasError) {
      toast.warning(response.error || "Erreur inconnue, veuillez réessayer plus tard", { position: "top-right" });
    } else {
      hasFetched.current = false;
      await fetchAgents();
    }
    setLoading(false);
  };

  const openAction = () => {
    openDialog(AgentForm, {
      title: "Ajouter un agent",
      onSubmit: async (formValues: AgentFormValues) => {
        const success = await handleCreateAgent(formValues);
        if (success) {
          await fetchAgents();
        }
      },
      loading,
    });
  };

  const updateAction = (agent: IAgentDto) => {
    openDialog(AgentForm, {
      title: "Modifier un agent",
      data: agent,
      onSubmit: async (formValues: AgentFormValues) => {
        const success = await handleUpdateAgent(agent, formValues);
        if (success) {
          await fetchAgents();
        }
      },
      loading,
    });
  };

  const updateTypeAction = (agent: IAgentDto) => {
    const newType = agent.userType === 'ADMIN_AGENCY' ? 'AGENT' : 'ADMIN_AGENCY';
    const typeLabel = newType === 'ADMIN_AGENCY' ? 'Administrateur' : 'Agent';
    
    openDialog(DeleteDefaultdialog, {
      title: "Changer le rôle de l'agent",
      message: `Voulez-vous changer le rôle de ${agent.firstName} ${agent.lastName} en ${typeLabel} ?`,
      buttonText: "Changer le rôle",
      onDelete: async () => {
        const success = await handleUpdateAgentType(agent, newType);
        if (success) {
          await fetchAgents();
        }
      },
    });
  };

  const deleteAction = (agent: IAgentDto) => {
    openDialog(DeleteDefaultdialog, {
      title: "Supprimer un agent",
      message: `Voulez-vous supprimer ${agent.firstName} ${agent.lastName} ?`,
      onDelete: () => {
        console.log("Deletion Confirmed");
        deleteAgent(agent.id);
      },
    });
  };

  const tableColumns: ColumnDef<IAgentDto>[] = columns({ updateAction, deleteAction, updateTypeAction });

  const table = useReactTable({
    data,
    columns: tableColumns,
    getCoreRowModel: getCoreRowModel(),
  });

  useEffect(() => {
    fetchAgents();
  }, []);

  return { loading, columns: tableColumns, table, openAction };
}; 