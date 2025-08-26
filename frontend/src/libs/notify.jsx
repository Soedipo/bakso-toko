import React from "react";
import { toast } from "sonner";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimeline, faTimes, faX } from "@fortawesome/free-solid-svg-icons";

export function notify({ mode = "info", title, description, duration = 3000 }) {
	const modes = {
		success: toast.success,
		error: toast.error,
		warning: toast.warning,
		info: toast,
	};

	const trigger = modes[mode] || toast;

	trigger(title ?? description, {
		// ✅ if no title, desc becomes main text
		description: title ? description : undefined,
		duration,
		cancel: {
			label: "Close",
		},
	});
}
