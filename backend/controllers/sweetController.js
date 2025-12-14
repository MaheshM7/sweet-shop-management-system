import sweetModel from "../models/sweetModel.js";
import fs from "fs";

// Add sweet
const addSweet = async (req, res) => {
    // Admin only, handled by route middleware
    // Image handling assumed to be done via multer uploads middleware which attaches req.file

    let image_filename = `${req.file.filename}`;

    const sweet = new sweetModel({
        name: req.body.name,
        description: req.body.description,
        price: req.body.price,
        category: req.body.category,
        quantity: req.body.quantity,
        image: image_filename
    });

    try {
        await sweet.save();
        res.json({ success: true, message: "Sweet Added" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }
}

// List all sweets
const listSweets = async (req, res) => {
    try {
        const sweets = await sweetModel.find({});
        res.json({ success: true, data: sweets });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }
}

// Search sweets
const searchSweets = async (req, res) => {
    try {
        const { query, category, minPrice, maxPrice } = req.query;
        let filter = {};

        if (query) {
            filter.name = { $regex: query, $options: 'i' };
        }
        if (category) {
            filter.category = category;
        }
        if (minPrice || maxPrice) {
            filter.price = {};
            if (minPrice) filter.price.$gte = Number(minPrice);
            if (maxPrice) filter.price.$lte = Number(maxPrice);
        }

        const sweets = await sweetModel.find(filter);
        res.json({ success: true, data: sweets });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }
}

// Update sweet
const updateSweet = async (req, res) => {
    try {
        // If image is updated, handle logic? For now assume basic details update
        // Or if simple update
        await sweetModel.findByIdAndUpdate(req.params.id, req.body);
        res.json({ success: true, message: "Sweet Updated" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }
}

// Delete sweet
const deleteSweet = async (req, res) => {
    try {
        const sweet = await sweetModel.findById(req.params.id);
        fs.unlink(`uploads/${sweet.image}`, () => { });

        await sweetModel.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: "Sweet Deleted" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }
}

// Purchase sweet
const purchaseSweet = async (req, res) => {
    try {
        const sweet = await sweetModel.findById(req.params.id);
        if (!sweet) {
            return res.json({ success: false, message: "Sweet not found" });
        }
        if (sweet.quantity <= 0) {
            return res.json({ success: false, message: "Out of stock" });
        }

        sweet.quantity -= 1;
        await sweet.save();
        res.json({ success: true, message: "Purchase successful", quantity: sweet.quantity });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }
}

// Restock sweet
const restockSweet = async (req, res) => {
    try {
        const { quantity } = req.body; // Amount to add
        const sweet = await sweetModel.findById(req.params.id);
        if (!sweet) {
            return res.json({ success: false, message: "Sweet not found" });
        }

        sweet.quantity += Number(quantity);
        await sweet.save();
        res.json({ success: true, message: "Restock successful", quantity: sweet.quantity });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }
}

export { addSweet, listSweets, searchSweets, updateSweet, deleteSweet, purchaseSweet, restockSweet };
