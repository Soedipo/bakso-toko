import { toast } from "sonner";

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
