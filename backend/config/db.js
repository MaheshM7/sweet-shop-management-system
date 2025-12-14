// import mongoose from "mongoose";

// export const connectDB = async () => {
//   try {
//     await mongoose.connect(
//       "mongodb+srv://mallisettymahesh37:mahesh37@cluster0.cutjp.mongodb.net/food-del"
//     );
//     console.log("DB Connected");
//   } catch (error) {
//     console.error("DB Connection Failed:", error.message);
//   }
// };

import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/food-del");
    console.log("Local MongoDB Connected");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};
