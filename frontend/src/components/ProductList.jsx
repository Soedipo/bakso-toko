import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrashCan } from "@fortawesome/free-solid-svg-icons";

const renderCell = {
	image: (product) =>
		product.image ? (
			<img
				src={`${import.meta.env.VITE_IMAGE_URL + product.image}`}
				alt={product.name}
				className="h-12 w-12 object-cover rounded"
			/>
		) : (
			<div className="text-gray-400">No Image</div>
		),

	price: (product) => (
		<span className="text-green-500 font-medium">Rp {parseFloat(product.price).toLocaleString()}</span>
	),

	updatedat: (product) => {
		const date = new Date(product.updatedat);
		return (
			<span className="text-gray-300 text-sm">
				{date.toLocaleDateString()} {date.toLocaleTimeString()}
			</span>
		);
	},

	delete: (product) => (
		<div className="flex gap-4 items-center">
			<FontAwesomeIcon
				icon={faTrashCan}
				className="text-red-500 cursor-pointer"
				onClick={() => console.log("Delete product", product.uuid)}
			/>
		</div>
	),
};

export const ProductList = ({ products, tableColumns }) => (
	<>
		{products.map((product, index) => (
			<div
				key={product.uuid}
				className={`flex transition text-white ${index % 2 === 0 ? "bg-zinc-800" : "bg-zinc-700"}`}
			>
				{tableColumns.map(({ key, width }) => (
					<div key={key} className={`${width} px-4 py-2 border-b`}>
						{renderCell[key] ? renderCell[key](product) : product[key] ?? "-"}
					</div>
				))}
			</div>
		))}
	</>
);
