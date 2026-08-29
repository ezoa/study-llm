import { useState, useEffect } from "react";
import { getPendingJoinRequests, respondToJoinRequest } from "@/service/agent.service";
import { IAgentDto } from "@/types/user";
import { useDialogService } from "@/store/dialog-service";
import { DeleteDefaultdialog } from "@/components/ui/modals/delete-modal";
import { toast } from "sonner";
import { DefaultMsgToast } from "@/components/ui/modals/default-toast";
import { getUserSession } from "@/lib/getUserSession";

interface UserWithAgency {
  id: string;
  agency?: string;
  userType?: string;
  firstName?: string;
  lastName?: string;
}

export const useMonAgence = () => {
  const [user, setUser] = useState<UserWithAgency | null>(null);
  const [pendingRequests, setPendingRequests] = useState<IAgentDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [pendingLoading, setPendingLoading] = useState(false);

  const { openDialog } = useDialogService();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const session = await getUserSession();
        setUser(session as UserWithAgency);
      } catch (error) {
        console.error("Error fetching user session:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const fetchPendingRequests = async () => {
    if (!user?.agency) return;
    
    setPendingLoading(true);
    try {
      const response = await getPendingJoinRequests(user.agency);
      if (!response.hasError) {
        setPendingRequests(Array.isArray(response.data) ? response.data : []);
      } else {
        setPendingRequests([]);
        toast.error(response.error || "Erreur lors du chargement des demandes");
      }
    } catch (error) {
      setPendingRequests([]);
      toast.error("Erreur lors du chargement des demandes");
    }
    setPendingLoading(false);
  };

  const handleAcceptRequest = async (agent: IAgentDto) => {
    if (!user?.agency) return;
    
    setPendingLoading(true);
    const response = await respondToJoinRequest(user.agency, agent.id, true);
    setPendingLoading(false);

    if (response.hasError) {
      toast.error(response.error || "Erreur lors de l'acceptation de la demande");
      return false;
    }
    
    toast.custom(
      (t) =>
        DefaultMsgToast({
          title: "Demande acceptée",
          message: `${agent.firstName} ${agent.lastName} a été accepté dans l'agence`,
          status: "success",
        }),
      { position: "top-center" }
    );
    return true;
  };

  const handleRejectRequest = async (agent: IAgentDto) => {
    if (!user?.agency) return;
    
    setPendingLoading(true);
    const response = await respondToJoinRequest(user.agency, agent.id, false);
    setPendingLoading(false);

    if (response.hasError) {
      toast.error(response.error || "Erreur lors du refus de la demande");
      return false;
    }
    
    toast.custom(
      (t) =>
        DefaultMsgToast({
          title: "Demande refusée",
          message: `La demande de ${agent.firstName} ${agent.lastName} a été refusée`,
          status: "success",
        }),
      { position: "top-center" }
    );
    return true;
  };

  const acceptAction = (agent: IAgentDto) => {
    openDialog(DeleteDefaultdialog, {
      title: "Accepter la demande",
      message: `Voulez-vous accepter ${agent.firstName} ${agent.lastName} dans votre agence ?`,
      buttonText: "Accepter",
      onDelete: async () => {
        const success = await handleAcceptRequest(agent);
        if (success) {
          await fetchPendingRequests();
        }
      },
    });
  };

  const rejectAction = (agent: IAgentDto) => {
    openDialog(DeleteDefaultdialog, {
      title: "Refuser la demande",
      message: `Voulez-vous refuser la demande de ${agent.firstName} ${agent.lastName} ?`,
      buttonText: "Refuser",
      onDelete: async () => {
        const success = await handleRejectRequest(agent);
        if (success) {
          await fetchPendingRequests();
        }
      },
    });
  };

  useEffect(() => {
    if (user?.agency && user?.userType === 'ADMIN_AGENCY') {
      fetchPendingRequests();
    }
  }, [user]);

  return { 
    user,
    loading,
    pendingRequests,
    pendingLoading,
    acceptAction,
    rejectAction,
    refreshPendingRequests: fetchPendingRequests
  };
}; 