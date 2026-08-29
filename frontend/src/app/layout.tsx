import type { Metadata } from "next";
import { Geist, Geist_Mono , Onest} from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/shadcn/sonner";
import { getUserSession } from "@/lib/getUserSession";
import ClientUserHydrator from "@/components/ClientUserHydrator";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const onestSans = Onest({
	variable: "--font-onest-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "Baracah",
	description: "Trouvez votre proprieté",
};

export default async function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const user = await getUserSession();
	return (
		<html lang="en">
			<body className={`${onestSans.variable} ${geistMono.variable} antialiased`}>
				<ClientUserHydrator user={user} />
				{children}
				<Toaster richColors />
			</body>
		</html>
	);
}
