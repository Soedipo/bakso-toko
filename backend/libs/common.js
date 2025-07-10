import { pool } from "../libs/database.js";

export const getRoleId = async (roleUuid) => {
	try {
		const result = await pool.query({
			text: "SELECT id FROM roless WHERE uuid = $1",
			values: [roleUuid],
		});

		if (result.rows.length === 0) {
			return -1; // Role not found
		}

		return result.rows[0].id;
	} catch (error) {
		console.error("Error fetching role id:", error);
		throw new Error("Fetch failed");
	}
};

export function getMonthName(index) {
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  return months[index];
}