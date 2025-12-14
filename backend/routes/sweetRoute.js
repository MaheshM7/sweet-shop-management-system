import express from "express";
import { addSweet, listSweets, searchSweets, updateSweet, deleteSweet, purchaseSweet, restockSweet } from "../controllers/sweetController.js";
import multer from "multer";
import authMiddleware from "../middleware/auth.js"; // Standard auth
import adminMiddleware from "../middleware/adminMiddleware.js"; // My new admin check

const sweetRouter = express.Router();

// Image Storage Engine
const storage = multer.diskStorage({
    destination: "uploads",
    filename: (req, file, cb) => {
        return cb(null, `${Date.now()}${file.originalname}`)
    }
})

const upload = multer({ storage: storage })

// Routes
sweetRouter.post("/add", authMiddleware, adminMiddleware, upload.single("image"), addSweet);
sweetRouter.get("/list", listSweets);
sweetRouter.get("/search", searchSweets);
sweetRouter.put("/:id", authMiddleware, adminMiddleware, updateSweet);
sweetRouter.delete("/:id", authMiddleware, adminMiddleware, deleteSweet);
sweetRouter.post("/:id/purchase", authMiddleware, purchaseSweet);
sweetRouter.post("/:id/restock", authMiddleware, adminMiddleware, restockSweet);

export default sweetRouter;
