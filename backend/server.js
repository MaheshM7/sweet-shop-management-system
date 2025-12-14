import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import userRouter from "./routes/userRoute.js";
import "dotenv/config";
import cartRouter from "./routes/cartRoute.js";
import orderRouter from "./routes/orderRoute.js";
import sweetRouter from "./routes/sweetRoute.js";

// app config
const app = express();
const port = 4000;

// middleware
app.use(express.json());
app.use(cors());

// db connection
connectDB();

// api endpoints
app.use("/images", express.static("uploads"));
app.use("/api/user", userRouter);
app.use("/api/auth", userRouter); // Alias for requirements
app.use("/api/cart", cartRouter);
app.use("/api/order", orderRouter);
app.use("/api/sweets", sweetRouter);

app.get("/", (req, res) => {
  res.send("API Working");
});

app.listen(port, () => {
  console.log(`Server Started on http://localhost:${port}`);
});
