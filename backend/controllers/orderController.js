import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const placeOrder = async (req, res) => {
  try {
    const userId = req.userId;
    const { items, amount, address } = req.body;

    // 1. Check stock and decrement
    for (const item of items) {
      const sweet = await import("../models/sweetModel.js").then(m => m.default.findById(item._id));
      if (!sweet || sweet.quantity < item.quantity) {
        return res.json({ success: false, message: `Insufficient stock for ${item.name}` });
      }
      sweet.quantity -= item.quantity;
      await sweet.save();
    }

    // 2. Create Order
    const newOrder = new orderModel({
      userId: userId,
      items: items,
      amount: amount,
      address: address || { firstName: "Counter", lastName: "Purchase" }, // Default if not provided
      payment: true, // Auto-paid for simple flow
      status: "Food Processing"
    });
    await newOrder.save();

    // 3. Clear Cart
    await userModel.findByIdAndUpdate(userId, { cartData: {} });

    res.json({ success: true, message: "Purchase Successful!" });

  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Error" });
  }
}

const verifyOrder = async (req, res) => {
  const { orderId, success } = req.body;
  try {
    if (success == "true") {
      await orderModel.findByIdAndUpdate(orderId, { payment: true });
      return res.json({ success: true, message: "Paid" });
    } else {
      await orderModel.findByIdAndDelete(orderId);
      return res.json({ success: false, message: "Not Paid" });
    }
  } catch (error) {
    console.error("Error in verifyOrder:", error);
    return res.json({ success: false, message: error.message || "Error" });
  }
};

// user orders for frontend

const userOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({ userId: req.userId });
    res.json({ success: true, data: orders });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

// Listing orders for admin panel
const listOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({});
    res.json({ success: true, data: orders });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

// api for updating order status
const updateStatus = async (req, res) => {
  try {
    await orderModel.findByIdAndUpdate(req.body.orderId, {
      status: req.body.status,
    });
    res.json({ success: true, message: "Status Updated" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};
export { placeOrder, verifyOrder, userOrders, listOrders, updateStatus };
