import JWT from "jsonwebtoken";
import bcrypt from "bcrypt";

export const generateToken = (user) => {
	const token = JWT.sign(
		{
			userId: user.userId,
			email: user.email,
			username: user.username,
		},
		process.env.JWT_SECRET,
		{ expiresIn: "10m" }
	);

	return token;
};

export const hashPassword = async (password) => {
	try {
		const salt = await bcrypt.genSalt(10);

		return await bcrypt.hash(password, salt);
	} catch (error) {
		console.error("Error hashing password:", error);

		throw new Error("Hashing failed");
	}
};

export const validatePasswordRule = (password) => {
	const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/; // At least 8 characters, one uppercase letter, one lowercase letter, and one number
	return passwordRegex.test(password);
};

export const comparePassword = async (password, hashedPassword) => {
	try {
		return await bcrypt.compare(password, hashedPassword);
	} catch (error) {
		console.error("Error verifying password:", error);

		throw new Error("Verification failed");
	}
};

export const validateEmailRule = (email) => {
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 
	return emailRegex.test(email);
};

export const validateUsernameRule = (username) => {
	const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/; // Allows alphanumeric characters and underscores, 3 to 20 characters long
	return usernameRegex.test(username);
};