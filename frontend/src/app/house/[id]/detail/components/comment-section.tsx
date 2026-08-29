import { NotLoggedModal } from "@/components/ui/modals/not-logged-modal";
import { cn } from "@/lib/utils";
import { postComment } from "@/service/property-comment.service";
import { useDefaultModalStore } from "@/store/useDefaultModalStore";
import { ICommentDto, ICreateCommentDto } from "@/types/property";
import { format } from "date-fns";
import { MessageCircle, Send, Star } from "lucide-react";
import { useCallback, useState } from "react";

interface VisiteCreatedModalProps {
	comments?: ICommentDto[];
	isUserConnected?: boolean;
	propertyId: string;
}

export const CommentSection: React.FC<VisiteCreatedModalProps> = ({ comments, isUserConnected, propertyId }) => {
	const [commentaires, setComments] = useState("");
    const [comment, setComment] = useState("");
    const [loading, setLoading] = useState(false);
	const { showModal } = useDefaultModalStore();
	const submit = useCallback(async () => {
        console.log("Comment :: ", comment);
        
		if (comment.length == 0) {
			return;
		}
		if (!isUserConnected) {
			showModal(NotLoggedModal);
			return;
		}
		const data: ICreateCommentDto = {
			message: comment,
			propertyId,
		};
        setLoading(true)
        const result = await postComment(data);



	}, [showModal, propertyId, comment]);
	const onTextChange = (event: any) => {
		console.log(event.target.value);
		setComment(event.target.value);
	};
	return (
		<div className="py-6 border-b">
			<div className="flex items-center gap-2 mb-6">
				<MessageCircle className="w-6 h-6" />
				<h2 className="text-xl font-semibold">{comments?.length ?? 0} Commentaires</h2>
			</div>

			<div className="flex flex-row w-full gap-2">
				<div className="bg-gray-100 border-b border-slate-900  py-2 px-3 w-full">
					<input className="outline-none w-full" placeholder="laisse un commentaire" onChange={onTextChange} />
				</div>

				<button onClick={submit} className={cn("flex items-center gap-2 shadow-sm px-2 py-1 rounded-md text-white cursor-pointer ", comment.length == 0 ? "bg-gray-400" : "bg-indigo-400")}>
					<Send size={18} />
					<span>Commenter</span>
				</button>
			</div>
			<div className="space-y-6">
				{comments?.map((comment) => (
					<div key={comment.id} className="border-b pb-6 last:border-b-0 last:pb-0">
						<div className="flex items-center gap-4 mb-3">
							{/* <img src={comment.avatar} alt={comment.author} className="w-12 h-12 rounded-full object-cover" /> */}
							<div>
								<h3 className="font-semibold">{comment.userInfo?.firstName}</h3>
								<div className="flex items-center gap-2 text-sm text-gray-600">
									<div className="flex items-center">
										{Array.from({ length: comment.rating ?? 0 }).map((_, i) => (
											<Star key={i} className="w-4 h-4 fill-current text-yellow-400" />
										))}
									</div>
									<span>·</span>
									<span>{comment.createdAt ? format(comment.createdAt as Date, "dd/mm/yyyy") : "non defini"}</span>
								</div>
							</div>
						</div>
						<p className="text-gray-600">{comment.message}</p>
					</div>
				))}
			</div>
		</div>
	);
};
