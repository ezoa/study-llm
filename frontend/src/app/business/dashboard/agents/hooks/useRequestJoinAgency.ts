import { useState } from "react";
import { requestJoinAgency } from "@/service/agent.service";
import { toast } from "sonner";
import { DefaultMsgToast } from "@/components/ui/modals/default-toast";

export const useRequestJoinAgency = () => {
  const [loading, setLoading] = useState<boolean>(false);

  const handleRequestJoinAgency = async (agentId: string, agencyId: string) => {
    setLoading(true);
    try {
      const response = await requestJoinAgency(agentId, agencyId);
      
      if (response.hasError) {
        toast.error(response.error || "Erreur lors de l'envoi de la demande");
        return false;
      }
      
      toast.custom(
        (t) =>
          DefaultMsgToast({
            title: "Demande envoyée",
            message: "Votre demande d'adhésion a été envoyée avec succès",
            status: "success",
          }),
        { position: "top-center" }
      );
      return true;
    } catch (error) {
      toast.error("Erreur lors de l'envoi de la demande");
      return false;
    } finally {
      setLoading(false);
    }
  };

  return { handleRequestJoinAgency, loading };
}; 