'use client';


import { useEffect, useRef, useState } from "react";

interface ImageComponentProps {
	onChange: (data: string[]) => void;
}

const ImageComponent: React.FC<ImageComponentProps> = ({ onChange }) => {
	const inputRef = useRef<HTMLInputElement>(null);
	const [base64Images, setBase64Image] = useState<string[]>([]);

	useEffect(() => {
		onChange(base64Images);
	  }, [base64Images]); // This will trigger whenever base64Image changes


	const addImage = (ing: string) => {
		setBase64Image((prev)=>prev.includes(ing) ? prev : [...prev, ing]);
	};

	const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const file = event.target.files?.[0];
		if (file) {
			// Convert the file to Base64
			const reader = new FileReader();
			reader.onloadend = () => {
				addImage(reader.result as string);
			};
			reader.readAsDataURL(file);
		}
	};

	return (
		<>
			<input type="file" accept="image/*"  className="hidden" ref={inputRef} onChange={handleFileChange} />
			<div className="flex flex-row gap-2 flex-wrap">
				{base64Images.map((baseImage, index) => (
					<img key={"img"+index} src={baseImage} className="max-w-[100px]" />
				))}
			</div>
			<button
				type="button"
				onClick={() => {
					inputRef.current?.click();
				}}
				className="px-3 py-1.5 rounded-lg w-full border-2 text-white bg-slate-600">
				Ajouter une image
			</button>
		</>
	);
};

export default ImageComponent;
