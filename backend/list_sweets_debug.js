import mongoose from "mongoose";
import sweetModel from "./models/sweetModel.js";

const list = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/food-del");
        const sweets = await sweetModel.find({}, 'name');
        console.log("SWEET_NAMES_START");
        sweets.forEach(s => console.log(s.name));
        console.log("SWEET_NAMES_END");
        process.exit();
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
}
list();
