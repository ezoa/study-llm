import { UserRound } from "lucide-react";

interface HouseCommentProps {
	houseId: string
}

const HouseComment: React.FC<HouseCommentProps> = ( { houseId }: HouseCommentProps) => {
	return (
		<section className="p-3">
			<h2 className="mb-8 text-xl">Commentaires</h2>
			<div className="flex flex-col gap-2">
				<div className="flex flex-row gap-2 items-start">
					<div className="p-2 bg-gray-200 rounded-full">
						<UserRound />
					</div>
					<p className="text-sm">Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
				</div>
			</div>

			<div className="mt-10">
				<div className="bg-gray-100 p-2 mb-5">
					<textarea rows={3} className="w-full outline-none" placeholder="laisser un commentaire"></textarea>
				</div>
				<button className="p-2 bg-green-600 text-white rounded">Poster</button>
			</div>
		</section>
	);
};


export default HouseComment;
