"use client";
import React, { useEffect } from "react";
import Image from "next/image";
import { useApi } from "@/lib/api-client";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { toast } from "react-hot-toast";
import { useCommentsStore } from "@/store/comment/commentsStore";

interface SingleReviewProps {
  propertyId: string;
}

const SingleReview: React.FC<SingleReviewProps> = ({ propertyId }) => {
  const api = useApi();
  const {
    comments,
    isLoading,
    error,
    sortBy,
    setComments,
    setLoading,
    setError,
    deleteComment,
  } = useCommentsStore();

  const fetchComments = async () => {
    setLoading(true);
    try {
      const response = await api.get<any>(`/comments?property=${propertyId}`);
      setComments(response);
    } catch (error) {
      console.error("Erreur lors du chargement des commentaires:", error);
      setError("Erreur lors du chargement des commentaires");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComments();
  }, [propertyId]);

  const handleDelete = async (commentId: string) => {
    try {
      await api.delete(`/comments/${commentId}`);
      // Au lieu de refetch, utiliser le store directement
      deleteComment(commentId); // Utiliser l'action du store
      toast.success("Commentaire supprimé avec succès");
    } catch (error) {
      toast.error("Erreur lors de la suppression du commentaire");
    }
  };

  if (isLoading) {
    return (
      <div className="text-center py-4">Chargement des commentaires...</div>
    );
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>;
  }

  if (!comments.length) {
    return (
      <div className="text-center py-4">Aucun commentaire pour le moment</div>
    );
  }

  // Trier les commentaires
  const sortedComments = [...comments].sort((a, b) => {
    if (sortBy === "newest") {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
    return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
  });

  return (
    <>
      {sortedComments.map((comment) => (
        <div className="col-md-12" key={comment.id}>
          <div className="mbp_first position-relative d-flex align-items-center justify-content-start mt30 mb30-sm">
            <Image
              width={60}
              height={60}
              src="/images/icon/avatar.png"
              className="mr-3 rounded-circle"
              alt="avatar"
            />
            <div className="ml20">
              <h6 className="mt-0 mb-0">
                {comment.userInfo.firstName} {comment.userInfo.lastName}
              </h6>
              <span className="fz14">
                {format(new Date(comment.createdAt), "PPp", { locale: fr })}
              </span>
            </div>
          </div>

          <p className="text mt20 mb20">{comment.message}</p>

          <div className="review_cansel_btns d-flex bdrb1 pb30">
            <button
              onClick={() => handleDelete(comment.id)}
              className="text-danger border-0 bg-transparent"
            >
              <i className="fas fa-trash-alt" /> Supprimer
            </button>
          </div>
        </div>
      ))}
    </>
  );
};

export default SingleReview;
