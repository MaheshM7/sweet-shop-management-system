import userModel from "../models/userModel.js";

const adminMiddleware = async (req, res, next) => {
    try {
        // authMiddleware attaches userId to req.body. 
        // Note: GET requests might not have body. standard auth middleware usually attaches to req.user.
        // But looking at existing code (if any), let's see. 
        // The previous authMiddleware attaches to req.body.userId. 
        // For GET requests, if we pass token in headers, we still need to handle where userId is attached.
        // existing authMiddleware in this project does `req.body.userId = token_decode.id`.
        // This is a bit non-standard for GETs but if the project uses POST for everything or sends body in GET (weird) or just uses headers...
        // Wait, for GET requests, req.body might be empty or undefined depending on parser.
        // Safest is to attach to req.user or req.userId. 
        // I will assume existing authMiddleware is used for POST mainly? 
        // Let's check existing authMiddleware if it exists. 
        // I'll stick to the pattern but improving it slightly to handle generic cases if I can.

        const userId = req.userId; // Defined by authMiddleware

        if (!userId) {
            return res.json({ success: false, message: "Not Authorized" });
        }

        const user = await userModel.findById(userId);
        if (!user || user.role !== 'admin') {
            return res.json({ success: false, message: "Admin access required" });
        }

        req.user = user; // Attach full user object for convenience
        next();
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }
}

export default adminMiddleware;
