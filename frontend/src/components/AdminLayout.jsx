import React from "react";
import { SideNav } from "./SideNav";

export default function AdminLayout({ children }) {
	return (
		<>
			<SideNav />
			<div className="flex bg-zinc-900 min-h-screen transition-all duration-300">
				<div className="side-main hidden lg:flex lg:w-52 2xl:w-64 flex-col items-center gap-6 p-4 bg-zinc-700 min-h-screen text-white"></div>
				<div className="side-main flex flex-grow flex-col items-center w-full md:w-auto gap-6 p-4 bg-zinc-700 min-h-screen text-white">
					{children}
				</div>
			</div>
		</>
	);
}
