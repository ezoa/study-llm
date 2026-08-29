import { useEffect, useRef, useState } from "react";

interface ImageComponentProps {
	onChange: (data: string[]) => void;
}

const ImageComponent: React.FC<ImageComponentProps> = ({ onChange }) => {
	const inputRef = useRef<HTMLInputElement>(null);
	const [base64Images, setBase64Image] = useState<string[]>([]);

	useEffect(() => {
		onChange(base64Images);
	}, [base64Images]);

	const addImage = (ing: string) => {
		setBase64Image((prev) => (prev.includes(ing) ? prev : [...prev, ing]));
	};

	const removeImage = (index: number) => {
		setBase64Image((prev) => prev.filter((_, i) => i !== index));
	};

	const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const file = event.target.files?.[0];
		if (file) {
			const reader = new FileReader();
			reader.onloadend = () => {
				addImage(reader.result as string);
			};
			reader.readAsDataURL(file);
		}
	};

	return (
		<>
			<input type="file" accept="image/*" className="hidden" ref={inputRef} onChange={handleFileChange} />
			<div className="flex flex-row gap-2 flex-wrap">
				{base64Images.map((baseImage, index) => (
					<div key={"img" + index} className="relative group">
						<img src={baseImage} className="max-w-[100px] rounded border" />
						<button
							type="button"
							onClick={() => removeImage(index)}
							className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-1 opacity-80 hover:opacity-100 transition"
							title="Supprimer cette image"
						>
							&#128465;
						</button>
					</div>
				))}
			</div>
			<button
				type="button"
				onClick={() => {
					inputRef.current?.click();
				}}
				className="px-3 py-1.5 rounded-lg w-full border-2 text-white bg-slate-600 mt-2">
				Ajouter une image
			</button>
		</>
	);
};

export default ImageComponent; 