import { useEffect, useRef, useState } from "react";
import { Slider } from "../shadcn/slider";
import { formatPrice } from "@/lib/utils";

interface PriceRangeSelectorProps {
	onChange: (data: number[]) => void;
	defaultValue:  number[] | undefined
}

const PriceRangeSelector: React.FC<PriceRangeSelectorProps> = ({ onChange , defaultValue}) => {
	const navRef = useRef<HTMLDivElement | null>(null);
	const [isDisplayed, setDisplay] = useState<boolean>(false);
	const [range, setRange] = useState<[number, number]>([10, 20000]);

	const [text, setText] = useState<string | null>(null);

	useEffect(() => {
		function handleClickOutside(event: MouseEvent) {
			console.log("Clicked outside of event : ", event);
			if (navRef.current && !navRef.current.contains(event.target as Node)) {
				setDisplay(false);
			}
		}
		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, [isDisplayed]);

	const applyPrice = () => {
		if (range && range[0] && range[1]) {
			setText(`${formatPrice(range[0])} - ${formatPrice(range[1])}`);
			setDisplay(false);
			onChange([range[0], range[1]]);
		}
	};



	useEffect(()=> {
		if (defaultValue && defaultValue.length > 1) {
			setRange([defaultValue[0], defaultValue[1]])
			setText(`${formatPrice(defaultValue[0])} - ${formatPrice(defaultValue[1])}`);
		}
	}, [defaultValue])

	return (
		<div ref={navRef} className="relative">
			<div id="main" className="border rounded p-3 min-w-[250px]" onClick={() => setDisplay(true)}>
				{text && text}
				{!text && "Choisissez un interval de prix"}
			</div>

			{isDisplayed && (
				<div className="shadow-2xl bg-white absolute z-[999999] flex flex-col p-3 min-w-[300px]">
					<h2 className="font-semibold">Prix</h2>
					<div className="w-full my-5">
						<Slider
							defaultValue={range}
							min={0}
							max={100000000}
							step={10000}
							onValueChange={(val: [number, number]) => setRange(val)}
							className="w-full"
							minStepsBetweenThumbs={1}
						/>
					</div>

					<div className="grid grid-cols-2 items-center gap-2  w-full">
						<div className="p-2 bg-gray-50 border">
							<p>{formatPrice(range[0])}</p>
						</div>

						<div className="p-2 bg-gray-50 border">
							<p>{formatPrice(range[1])}</p>
						</div>
					</div>

					<div className="grid grid-cols-2 items-center gap-2 w-full mt-3">
						<button type="button" className="col-span-1 rounded-full border bg-blue-100 py-2 px-4" onClick={() => setDisplay(false)}>
							{" "}
							Fermer
						</button>

						<button type="button" className="col-span-1 rounded-full border bg-[var(--primary-color)] text-white py-2 px-4" onClick={applyPrice}>
							{" "}
							Appliquer
						</button>
					</div>
				</div>
			)}
		</div>
	);
};

export default PriceRangeSelector;
