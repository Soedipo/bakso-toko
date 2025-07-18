import React from "react";

export default function SideMain({ children }) {
	return (
		<div className="flex bg-zinc-900 min-h-screen">
			<div className="side-main ml-64 w-11/12 flex flex-col items-center gap-6 p-4 bg-zinc-700 min-h-screen text-white">
				{children}
			</div>
		</div>
	);
}
