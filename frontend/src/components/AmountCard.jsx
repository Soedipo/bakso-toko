import { icon } from "@fortawesome/fontawesome-svg-core";
import { faHelicopter, faMoneyBill } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { LoadingSpinner } from "./LoadingSpinner";

export const AmountCard = ({
	text = "Total Amount",
	amount,
	color,
	width = "w-full",
	height = "",
	icon = faMoneyBill,
	loading = false,
}) => {
	const colorList = {
		g: "bg-green-800",
		r: "bg-red-800",
		b: "bg-blue-800",
		y: "bg-yellow-500",
		default: "bg-zinc-800",
	};

	const getColor = (type) => {
		if (type === "green") return colorList.g;
		if (type === "red") return colorList.r;
		if (type === "blue") return colorList.b;
		if (type === "yellow") return colorList.y;
		return colorList.default;
	};

	return (
		<div className={`summary ${getColor(color)} shadow-md rounded-lg ${width} ${height} p-4 gap-4`}>
			<div className="flex items-center gap-2 amount text-xs 3xl:text-base">
				<FontAwesomeIcon icon={icon} />
				<h3 className="font-semibold text-zinc-300">{text}</h3>
			</div>
			<div className="amount mt-1">
				{loading ? (
					<p className="text-lg 3xl:text-xl font-bold">
						<LoadingSpinner loading={loading} />
					</p>
				) : (
					<p className="text-lg 3xl:text-xl font-bold">{amount}</p>
				)}
			</div>
		</div>
	);
};
