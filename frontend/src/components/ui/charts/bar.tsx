"use client";

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";

import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/shadcn/chart";


export function BarStat(chartData: {name:string, value:number}[], color:string) {
	return (
		<ChartContainer config={{}}>
			<BarChart accessibilityLayer data={chartData}>
				<CartesianGrid vertical={false} />
				<XAxis dataKey="name" tickLine={false} tickMargin={2} axisLine={false} tickFormatter={(value) => value.slice(0, 3)} />
				<ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
				<Bar dataKey="value" fill={color} radius={8} />
			</BarChart>
		</ChartContainer>
	);
}
