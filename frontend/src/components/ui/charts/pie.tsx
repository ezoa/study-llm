"use client";

import { Label, Pie, PieChart, Sector } from "recharts";
import { PieSectorDataItem } from "recharts/types/polar/Pie";

import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/shadcn/chart";



export function PieStat(chartData: {name:string, value:number, fill:string}[]) {
	return (
		<ChartContainer config={{}} className="mx-auto aspect-square max-h-[250px]">
			<PieChart>
				<ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
				<Pie
					data={chartData}
					dataKey="value"
					nameKey="name"
					innerRadius={60}
					strokeWidth={5}
					activeIndex={0}
					activeShape={({ outerRadius = 0, ...props }: PieSectorDataItem) => <Sector {...props} outerRadius={outerRadius + 10} />}
				/>
			</PieChart>
		</ChartContainer>
	);
}
