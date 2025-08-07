export const Input = ({ id, type = "text", placeholder, value, optionValue, onChange, options = [], ...props }) => {
	props.className =
		!props.className || props.className === ""
			? "border border-zinc-700 rounded w-full px-3 py-2 bg-zinc-700 text-white placeholder-gray-400 focus:outline-none focus:ring-0 focus:border-zinc-500"
			: props.className;

	switch (type) {
		case "text":
		case "number":
		case "date":
			return <input id={id} type={type} placeholder={placeholder} value={value} onChange={onChange} {...props} />;
		case "select-option":
			return (
				<select id={id} onChange={onChange} value={optionValue} {...props}>
					<option value="" disabled>
						{placeholder ?? "Select Option"}
					</option>
					{options.map((option) => (
						<option key={option.value ?? option} value={option.value ?? option}>
							{option.label ?? option}
						</option>
					))}
				</select>
			);
		case "file":
			return (
				<input
					id={id}
					type="file"
					onChange={onChange}
					{...props}
					className="block w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4
        file:rounded file:border-0 file:text-sm file:font-semibold
        file:bg-indigo-600 file:text-white
        hover:file:bg-indigo-700
        bg-zinc-700 rounded"
				/>
			);

		default:
			return <input id={id} type={type} placeholder={placeholder} value={value} onChange={onChange} {...props} />;
	}
};
