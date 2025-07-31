import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

export const LoadingSpinner = ({ loading = true, className = "" }) => {
	className = className === "" ? "text-white" : className;

	return <>{loading && <FontAwesomeIcon icon={faSpinner} spin className={className} />}</>;
};
