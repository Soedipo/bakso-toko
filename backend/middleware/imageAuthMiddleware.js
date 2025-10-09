// imageAuthMiddleware.js
import JWT from "jsonwebtoken";

const imageAuthMiddleware = async (req, res, next) => {
	const token = req?.query?.t;

	if (!token) {
		return res.status(401).json({ status: "auth_failed", message: "Authentication failed" });
	}

	try {
		const userToken = JWT.verify(token, process.env.JWT_SECRET);
		req.user = { userId: userToken.userId };
		next();
	} catch (error) {
		console.log(error);
		return res.status(401).json({ status: "auth_failed", message: "Authentication failed" });
	}
};

export default imageAuthMiddleware;
