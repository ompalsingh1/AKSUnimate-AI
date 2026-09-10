import jwt from "jsonwebtoken";
import User from "../models/userModel.js";

export const protect = async (req, res, next) => {
    try {
        let token;

        // Check Authorization header
        if (
            req.headers.authorization &&
            req.headers.authorization.startsWith("Bearer ")
        ) {
            token = req.headers.authorization.split(" ")[1];
        }

        if (!token) {
            return res.status(401).json({
                message: "Not authorized. Token required.",
            });
        }

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Find user
        const user = await User.findById(decoded.userId).select("-password");

        if (!user) {
            return res.status(401).json({
                message: "User no longer exists.",
            });
        }

        // Check account status
        if (user.status === "disabled") {
            return res.status(403).json({
                message: "Your account has been disabled.",
            });
        }

        // Attach user to request
        req.user = user;

        next();

    } catch (error) {
        console.error("Auth middleware error:", error.message);

        return res.status(401).json({
            message: "Not authorized. Invalid or expired token.",
        });
    }
};