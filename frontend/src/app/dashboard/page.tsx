"use client";

import { BarStat } from "@/components/ui/charts/bar";
import { PieStat } from "@/components/ui/charts/pie";
import { LayoutDashboard } from "lucide-react";
const chartUserTypeData = [
	{ name: "agent", value: 12, fill: "#FBF3DF" },
	{ name: "client", value: 22, fill: "#FFBF0D" },
];

const chartSubscrTypeData = [
	{ name: "pack 1", value: 10, fill: "#81A6FD" },
	{ name: "pack 2", value: 8, fill: "#3C77FF" },
];

const chartData = [
	{ name: "January", value: 186 },
	{ name: "February", value: 305 },
	{ name: "March", value: 237 },
	{ name: "April", value: 73 },
	{ name: "May", value: 209 },
	{ name: "June", value: 214 },
];
export default function DashboardHomePage() {
	return (
		<main className="w-full rounded-xl min-h-[98vh] bg-slate-300">
			<section className="px-3 py-5 ">
				<div className="w-full flex flex-row gap-3 p-5 items-center">
					<LayoutDashboard size={18} onClick={() => {}} />
					<h3 className="text-xl">Tableau de bord</h3>
				</div>

				<div className="grid grid-cols-4 grid-rows-2 gap-3 p-3">
					<div className="bg-white rounded-lg p-3 shadow-xs border col-span-1 row-span-1 grid grid-cols-7">
						<div className="col-span-6 flex flex-col gap-4">
							<h3 className="font-semibold text-lg">Propriétés</h3>
							<h1 className="font-bold text-3xl">250</h1>
							<p> 4 nouveaux ajouts cette semaine</p>
						</div>
						<div className="col-span-1 ml-auto">
							<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24">
								<path
									fill="currentColor"
									d="M17.23 8.77h1.54V7.23h-1.54zm0 4h1.54v-1.54h-1.54zm0 4h1.54v-1.54h-1.54zM16 20v-1h5V5h-9.615v2.189l-1-.72V4H22v16zM2 20v-8.5l6-4.27l6 4.27V20H9.27v-4.5H6.73V20zm1-1h2.73v-4.5h4.54V19H13v-7L8 8.489L3 12zm7.27 0v-4.5H5.73V19v-4.5h4.54z"
								/>
							</svg>
						</div>
					</div>
					<div className="bg-white rounded-lg p-3 shadow-xs border col-span-1 row-span-1 grid grid-cols-7">
						<div className="col-span-6 flex flex-col gap-4">
							<h3 className="font-semibold text-lg">Demandes de visites</h3>
							<h1 className="font-bold text-3xl">250</h1>
							<p> 4 nouveaux ajouts cette semaine</p>
						</div>
						<div className="col-span-1"></div>
					</div>
					<div className="bg-white rounded-lg p-3 shadow-xs border col-span-1 row-span-2">
						<h3 className="font-semibold text-lg">Utilisateurs</h3>
						<h1 className="font-bold text-3xl">350</h1>
						<div className="flex h-full">
							<div id="legend-user"></div>
							{PieStat(chartUserTypeData)}
						</div>
					</div>
					<div className="bg-white rounded-lg p-3 shadow-xs border col-span-1 row-span-2">
						<h3 className="font-semibold text-lg">Souscriptions</h3>
						<h1 className="font-bold text-3xl">1201</h1>
						<div className="flex h-full">
							<div id="legend-subsc"></div>
							{PieStat(chartSubscrTypeData)}
						</div>
					</div>
					<div className="bg-white rounded-lg p-3 shadow-xs border col-span-1 row-span-1 grid grid-cols-7">
						<div className="col-span-6 flex flex-col gap-4">
							<h3 className="font-semibold text-lg">Montant total</h3>
							<h1 className="font-bold text-3xl">250</h1>
							<p> 4 nouveaux ajouts cette semaine</p>
						</div>
						<div className="col-span-1 ml-auto">
							<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24">
								<path
									fill="currentColor"
									d="M15.309 2a.75.75 0 0 1 .75.75v.169c.748.19 1.302.867 1.302 1.674a.75.75 0 0 1-1.5 0a.227.227 0 0 0-.227-.227h-.395a.483.483 0 0 0-.17.935l1.005.377a1.983 1.983 0 0 1-.015 3.72v.236a.75.75 0 0 1-1.5 0v-.17a1.73 1.73 0 0 1-1.303-1.673a.75.75 0 0 1 1.5 0c0 .125.102.226.227.226h.395a.483.483 0 0 0 .17-.934l-1.005-.377a1.983 1.983 0 0 1 .016-3.72V2.75a.75.75 0 0 1 .75-.75m4.118 9.084a1.578 1.578 0 0 1 2.226 2.212l-3.867 4.829a1.98 1.98 0 0 1-1.544.742h-6.174a.75.75 0 0 0-.503.194l-.525.474a.75.75 0 0 1-.34.877L6.124 21.9a.75.75 0 0 1-1.025-.275l-2.998-5.194a.75.75 0 0 1 .274-1.024l2.577-1.488a.75.75 0 0 1 .743-.004l1.693-1.352c.553-.443 1.253-.748 2.025-.751c.813-.004 2.099.068 3.262.493h2.598c.662 0 1.239.359 1.548.893zM8.559 17.948a2.25 2.25 0 0 1 1.51-.581h6.173a.48.48 0 0 0 .373-.18l3.867-4.828a.078.078 0 0 0-.11-.11l-3.852 3.124a1.78 1.78 0 0 1-1.247.507h-2.735a.75.75 0 0 1 0-1.5h2.735q.07 0 .13-.03l.024-.022l.073-.059a.288.288 0 0 0-.227-.465h-2.682q-.197-.001-.369-.068c-.926-.353-2.033-.428-2.802-.424c-.374.001-.755.15-1.096.422l-1.788 1.43l1.75 3.03zm-4.784-1.617l2.248 3.895l1.278-.738l-2.249-3.895z"
								/>
							</svg>
						</div>
					</div>
					<div className="bg-white rounded-lg p-3 shadow-xs border col-span-1 row-span-1 grid grid-cols-7">
						<div className="col-span-6 flex flex-col gap-4">
							<h3 className="font-semibold text-lg">Gains</h3>
							<h1 className="font-bold text-3xl">250</h1>
							<p> 4 nouveaux ajouts cette semaine</p>
						</div>
						<div className="col-span-1 ml-auto">
							<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 16 16">
								<path
									fill="currentColor"
									fillRule="evenodd"
									d="M13.5 8a5.5 5.5 0 1 1-11 0a5.5 5.5 0 0 1 11 0M15 8A7 7 0 1 1 1 8a7 7 0 0 1 14 0M8.75 4.25a.75.75 0 0 0-1.5 0v.339a2.5 2.5 0 0 0-1.007.47a1.95 1.95 0 0 0-.74 1.546c0 .764.474 1.265.94 1.559c.456.287 1.007.448 1.448.547c.462.102.843.191 1.118.341c.228.125.275.224.275.376c0 .102-.04.217-.248.341c-.224.135-.577.229-.982.229c-.344 0-.683-.114-.953-.29c-.281-.184-.42-.388-.457-.506a.75.75 0 1 0-1.43.452c.171.543.591 1 1.068 1.31c.284.185.612.335.968.429v.357a.75.75 0 0 0 1.5 0v-.313c.375-.067.74-.19 1.058-.382c.53-.319.976-.864.976-1.627c0-.864-.51-1.394-1.055-1.692c-.478-.26-1.056-.389-1.46-.478l-.053-.012c-.386-.086-.736-.202-.973-.352c-.227-.142-.24-.236-.24-.29a.45.45 0 0 1 .18-.375c.134-.108.403-.227.87-.227c.47 0 .742.11.9.218a.83.83 0 0 1 .316.41a.75.75 0 0 0 1.407-.52a2.33 2.33 0 0 0-.878-1.13a2.7 2.7 0 0 0-1.048-.417z"
									clipRule="evenodd"
								/>
							</svg>
						</div>
					</div>
				</div>


				<div className="grid grid-cols-2 p-3">
					<div className="bg-white p-5 rounded-lg">
						<h3 className="font-semibold text-lg">Reservations </h3>
						{BarStat(chartData, "#3C77FF")}
					</div>
				</div>
			</section>
		</main>
	);
}
