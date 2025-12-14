import mongoose from "mongoose";
import sweetModel from "./models/sweetModel.js";
import fs from "fs";
import path from "path";
import https from "https";
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const sweetsData = [
    // Existing Items
    {
        name: "Butterscotch Pastry",
        category: "Cake",
        price: 15,
        quantity: 10,
        description: "Creamy butterscotch pastry with crunchy praline topping.",
        imageUrl: "",
        filename: "butterscotch_pastry.jpeg"
    },
    {
        name: "Macaron Box",
        category: "Others",
        price: 15,
        quantity: 1,
        description: "Assorted colorful macarons with various fillings like strawberry, pistachio, and vanilla.",
        imageUrl: "",
        filename: "images.jpeg" // Assuming this is Macarons based on elimination
    },
    {
        name: "Rasmalai",
        category: "Milk Sweets",
        price: 12,
        quantity: 2,
        description: "Traditional Indian dessert, soft cheese dumplings in saffron milk.",
        imageUrl: "",
        filename: "rasmalai.jpeg"
    },
    {
        name: "Red Velvet Cupcake",
        category: "Cake",
        price: 5,
        quantity: 20,
        description: "Classic red velvet cupcake with cream cheese frosting.",
        imageUrl: "",
        filename: "red_velvet.png"
    },
    {
        name: "Choco Chip Cookies",
        category: "Others",
        price: 8,
        quantity: 15,
        description: "Crunchy cookies loaded with chocolate chips.",
        imageUrl: "",
        filename: "choco_chip_cookies.jpg"
    },

    // New Items
    {
        name: "Besan Laddu",
        category: "Ghee Sweets",
        price: 10,
        quantity: 120,
        description: "Round sweet balls made of gram flour, sugar, and ghee.",
        imageUrl: "",
        filename: "besan_ladoo.webp"
    },
    {
        name: "Milk Barfi",
        category: "Milk Sweets",
        price: 14,
        quantity: 70,
        description: "A dense milk-based sweet confectionery.",
        imageUrl: "",
        filename: "milk_barfi.png"
    },
    {
        name: "Soan Papdi",
        category: "Ghee Sweets",
        price: 12,
        quantity: 90,
        description: "A cubic shaped crisp and flaky sweet made with gram flour, ghee, milk...",
        imageUrl: "",
        filename: "soan_papdi.jpeg"
    },
    {
        name: "Dharwad Peda",
        category: "Milk Sweets",
        price: 18,
        quantity: 40,
        description: "A dark brown coloured semi-soft sweet with a unique taste, originating...",
        imageUrl: "",
        filename: "dharwad_peda.webp"
    },
    {
        name: "Gajar Ka Halwa",
        category: "Ghee Sweets",
        price: 20,
        quantity: 30,
        description: "A carrot-based sweet dessert pudding made by placing grated carrots in...",
        imageUrl: "",
        filename: "gajar_halwa.jpeg"
    }
];

// Helper to download image
const downloadImage = (url, filepath) => {
    return new Promise((resolve, reject) => {
        const file = fs.createWriteStream(filepath);
        https.get(url, (response) => {
            if (response.statusCode !== 200) {
                // Fallback or ignore
                console.log(`Failed to download ${url}: ${response.statusCode}`);
                return resolve(false);
            }
            response.pipe(file);
            file.on('finish', () => {
                file.close(() => resolve(true));
            });
        }).on('error', (err) => {
            fs.unlink(filepath, () => { }); // Delete the file async. (But we don't check result)
            console.log(`Error downloading ${url}: ${err.message}`);
            resolve(false);
        });
    });
};

const seedDB = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/food-del");
        console.log("Connected to DB...");

        const uploadsDir = path.join(__dirname, "uploads");
        if (!fs.existsSync(uploadsDir)) {
            fs.mkdirSync(uploadsDir);
        }

        for (const sweet of sweetsData) {
            // 1. Download Image
            const localPath = path.join(uploadsDir, sweet.filename);
            if (!fs.existsSync(localPath)) {
                console.log(`Downloading image for ${sweet.name}...`);
                await downloadImage(sweet.imageUrl, localPath);
            }

            // 2. Upsert Database
            const existing = await sweetModel.findOne({ name: sweet.name });
            if (existing) {
                // Update image to local filename
                existing.image = sweet.filename;
                await existing.save();
                console.log(`Updated: ${sweet.name}`);
            } else {
                await sweetModel.create({
                    name: sweet.name,
                    description: sweet.description,
                    price: sweet.price,
                    category: sweet.category,
                    quantity: sweet.quantity,
                    image: sweet.filename // Store ONLY filename
                });
                console.log(`Added: ${sweet.name}`);
            }
        }

        console.log("Seeding and Downloading complete!");
        process.exit();
    } catch (error) {
        console.error("Seeding failed:", error);
        process.exit(1);
    }
};

seedDB();
