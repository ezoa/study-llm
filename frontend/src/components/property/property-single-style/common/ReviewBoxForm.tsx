"use client";
import { useState, useEffect } from "react";
import { useApi } from "@/lib/api-client";
import { toast } from "react-hot-toast";
import useAuthStore from "@/services/auth.service"; // Import du store d'authentification
import { useCommentsStore } from "@/store/comment/commentsStore";

interface ReviewBoxFormProps {
  propertyId: string;
}

const ReviewBoxForm: React.FC<ReviewBoxFormProps> = ({ propertyId }) => {
  const api = useApi();
  const { user } = useAuthStore();
  const { addComment, setLoading, hasUserCommented, comments } =
    useCommentsStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [hasAlreadyCommented, setHasAlreadyCommented] = useState(false);

  useEffect(() => {
    if (user && comments.length > 0) {
      setHasAlreadyCommented(hasUserCommented(user.id));
    }
  }, [user, comments, hasUserCommented]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!user) {
      toast.error("Veuillez vous connecter pour commenter");
      return;
    }

    if (hasAlreadyCommented) {
      toast.error("Vous avez déjà commenté cette propriété");
      return;
    }

    if (!message.trim()) {
      toast.error("Veuillez écrire un commentaire");
      return;
    }

    setIsSubmitting(true);
    setLoading(true);

    try {
      const response = await api.post<any>("/comments", {
        message: message.trim(),
        propertyId: propertyId,
      });

      addComment(response);
      setMessage("");
      setHasAlreadyCommented(true);
      toast.success("Commentaire ajouté avec succès!");
    } catch (error) {
      console.error("Erreur lors de l'ajout du commentaire:", error);
      toast.error("Erreur lors de l'ajout du commentaire");
    } finally {
      setIsSubmitting(false);
      setLoading(false);
    }
  };

  // Si l'utilisateur a déjà commenté, afficher un message
  if (hasAlreadyCommented) {
    return (
      <div className="alert alert-info mt30">
        <i className="fas fa-info-circle me-2"></i>
        Vous avez déjà laissé un commentaire sur cette propriété.
      </div>
    );
  }

  // Si l'utilisateur n'est pas connecté
  if (!user) {
    return (
      <div className="alert alert-warning mt30">
        <i className="fas fa-exclamation-triangle me-2"></i>
        Veuillez vous connecter pour laisser un commentaire.
      </div>
    );
  }

  return (
    <form className="comments_form mt30" onSubmit={handleSubmit}>
      <div className="row">
        <div className="col-md-12">
          <div className="mb-4">
            <label className="fw600 ff-heading mb-2">Votre commentaire</label>
            <textarea
              className="pt15 form-control"
              rows={6}
              placeholder="Écrivez votre commentaire..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              disabled={isSubmitting}
            />
          </div>
          <button
            type="submit"
            className="ud-btn btn-white2"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <span
                  className="spinner-border spinner-border-sm me-2"
                  role="status"
                  aria-hidden="true"
                ></span>
                Envoi en cours...
              </>
            ) : (
              <>
                Ajouter un commentaire
                <i className="fal fa-arrow-right-long" />
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
};

export default ReviewBoxForm;
