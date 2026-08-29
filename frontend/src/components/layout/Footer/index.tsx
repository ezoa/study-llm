"use client";
import { ROUTER } from "@/lib/router";
import { Facebook, Globe, Instagram, Twitter } from "lucide-react";
import { useRouter } from "next/navigation";
import { SVGProps } from "react";

interface FooterProps {}

export function CibLinkedin(props: SVGProps<SVGSVGElement>) {
	return (
		<svg xmlns="http://www.w3.org/2000/svg" width="1.5em" height="1.5em" viewBox="0 0 32 32" {...props}>
			<path
				fill="currentColor"
				d="M27.26 27.271h-4.733v-7.427c0-1.771-.037-4.047-2.475-4.047c-2.468 0-2.844 1.921-2.844 3.916v7.557h-4.739V11.999h4.552v2.083h.061c.636-1.203 2.183-2.468 4.491-2.468c4.801 0 5.692 3.161 5.692 7.271v8.385zM7.115 9.912a2.75 2.75 0 0 1-2.751-2.756a2.753 2.753 0 1 1 2.751 2.756m2.374 17.359H4.74V12h4.749zM29.636 0H2.36C1.057 0 0 1.031 0 2.307v27.387c0 1.276 1.057 2.307 2.36 2.307h27.271c1.301 0 2.369-1.031 2.369-2.307V2.307C32 1.031 30.932 0 29.631 0z"></path>
		</svg>
	);
}

export function IcBaselineTiktok(props: SVGProps<SVGSVGElement>) {
	return (
		<svg xmlns="http://www.w3.org/2000/svg" width="1.5em" height="1.5em" viewBox="0 0 24 24" {...props}>
			<path
				fill="currentColor"
				d="M16.6 5.82s.51.5 0 0A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6c0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64c0 3.33 2.76 5.7 5.69 5.7c3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48"></path>
		</svg>
	);
}

export function MdiInstagram(props: SVGProps<SVGSVGElement>) {
	return (
		<svg xmlns="http://www.w3.org/2000/svg" width="1.5em" height="1.5em" viewBox="0 0 24 24" {...props}>
			<path
				fill="currentColor"
				d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4zm9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8A1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5a5 5 0 0 1-5 5a5 5 0 0 1-5-5a5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3a3 3 0 0 0 3 3a3 3 0 0 0 3-3a3 3 0 0 0-3-3"></path>
		</svg>
	);
}

export function MaterialSymbolsArrowDropDownRounded(props: SVGProps<SVGSVGElement>) {
	return (
		<svg xmlns="http://www.w3.org/2000/svg" width="1.5em" height="1.5em" viewBox="0 0 24 24" {...props}>
			<path
				fill="currentColor"
				d="M11.475 14.475L7.85 10.85q-.075-.075-.112-.162T7.7 10.5q0-.2.138-.35T8.2 10h7.6q.225 0 .363.15t.137.35q0 .05-.15.35l-3.625 3.625q-.125.125-.25.175T12 14.7t-.275-.05t-.25-.175"></path>
		</svg>
	);
}

const FooterPage: React.FC<FooterProps> = () => {

  const router = useRouter()

  const goToAdminDashboard = () => {
    router.push(ROUTER.DASHBOARD_HOME)
  }
	return (
		
		<footer className=" mt-16 border-t bg-gray-50">
        <div className="max-w-6xl mx-auto px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-600 hover:underline">Help Center</a></li>
                <li><a href="#" className="text-gray-600 hover:underline">AirCover</a></li>
                <li><a href="#" className="text-gray-600 hover:underline">Safety information</a></li>
                <li><a href="#" className="text-gray-600 hover:underline">Supporting people with disabilities</a></li>
                <li><a onClick={goToAdminDashboard} className="cursor-pointer text-gray-600 hover:underline">Admin Dashboard</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Hosting</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-600 hover:underline">Airbnb your home</a></li>
                <li><a href="#" className="text-gray-600 hover:underline">AirCover for Hosts</a></li>
                <li><a href="#" className="text-gray-600 hover:underline">Hosting resources</a></li>
                <li><a href="#" className="text-gray-600 hover:underline">Community forum</a></li>
                <li><a href="#" className="text-gray-600 hover:underline">Hosting responsibly</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Residence</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-600 hover:underline">Newsroom</a></li>
                <li><a href="#" className="text-gray-600 hover:underline">New features</a></li>
                <li><a href="#" className="text-gray-600 hover:underline">Careers</a></li>
                <li><a href="#" className="text-gray-600 hover:underline">Investors</a></li>
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-col md:flex-row items-center gap-4">
              <div className="flex items-center gap-2">
                <span>&copy; 2025 Baracah, Inc.</span>
                <span>·</span>
                <a href="#" className="hover:underline">Privacy</a>
                <span>·</span>
                <a href="#" className="hover:underline">Terms</a>
                <span>·</span>
                <a href="#" className="hover:underline">Sitemap</a>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Globe className="w-5 h-5" />
                <a href="#" className="hover:underline">English (US)</a>
              </div>
              <div className="flex items-center gap-4">
                <a href="#" className="hover:text-gray-900"><Facebook className="w-5 h-5" /></a>
                <a href="#" className="hover:text-gray-900"><Twitter className="w-5 h-5" /></a>
                <a href="#" className="hover:text-gray-900"><Instagram className="w-5 h-5" /></a>
              </div>
            </div>
          </div>
        </div>
      </footer>
	);
};

export default FooterPage;


/***
 * 
 * <footer className="flex flex-col gap-5 w-full mt-10 ">
			<p className="text-2xl flex flex-row items-center gap-0 px-3 font-bold italic">
                Baracah
			</p>
			<div className="flex flex-row items-center gap-3 pl-3">
				<MdiInstagram />
				<IcBaselineTiktok />
				<CibLinkedin />
			</div>

			<div className="flex px-2">
				<p className="bg-gray-200 rounded-full py-3 pl-4 pr-2 flex flex-row items-center gap-2 ">
					<span className="font-semibold">Français</span>
					<MaterialSymbolsArrowDropDownRounded />
				</p>
			</div>

            <div className="flex flex-col py-5 px-3 gap-3">

                <span className="text-gray-500">Inscription</span>

                <span className="text-gray-500">Connexion</span>


                <div className="my-2 w-10"></div>

                <span className="text-gray-500">A propos</span>

                <span className="text-gray-500">Aide</span>

            </div>


		</footer>
 */