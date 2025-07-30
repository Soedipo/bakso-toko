const Pagination = ({ page, totalPages, onPageChange }) => {
	const handlePrevious = () => {
		if (page > 1) onPageChange(page - 1);
	};

	const handleNext = () => {
		if (page < totalPages) onPageChange(page + 1);
	};

	if (totalPages <= 1) return null;

	return (
		<div className="flex justify-center items-center gap-4 mt-4">
			<button
				onClick={handlePrevious}
				disabled={page === 1}
				className="px-3 py-1 bg-zinc-700 text-white rounded disabled:opacity-50"
			>
				Previous
			</button>
			<span className="text-sm text-zinc-300">
				Page {page} of {totalPages}
			</span>
			<button
				onClick={handleNext}
				disabled={page === totalPages}
				className="px-3 py-1 bg-zinc-700 text-white rounded disabled:opacity-50"
			>
				Next
			</button>
		</div>
	);
};

export default Pagination;
