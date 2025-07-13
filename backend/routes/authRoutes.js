import express from "express";
import { loginUser, registerUser } from "../controllers/authController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/register", authMiddleware, roleMiddleware(["admin"]), registerUser);
router.post("/login", loginUser);

export default router;

// Add more authentication routes as needed
// e.g., password reset, email verification, etc.
// You can also add middleware for authentication checks if needed
// Example middleware for checking authentication
//
// const isAuthenticated = (req, res, next) => {
//     const token = req.headers['authorization'];
//     if (token) {
//         // Verify token and extract user information
//         next();
//     } else {
//         res.status(401).json({ message: 'Unauthorized' });
//     }
// };
// router.use(isAuthenticated); // Apply authentication middleware to all routes
//
// You can also create separate routes for user profile, password management, etc.
// Example user profile route
//
// router.get('/profile', (req, res) => {
//     // Handle fetching user profile
// });
