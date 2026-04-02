import Razorpay from "razorpay";
import crypto from "crypto";
import { User } from "../models/userSchema.js"; // ✅ ADD THIS

let razorpay;

// ✅ Initialize once
const getRazorpayInstance = () => {
    if (!razorpay) {
        razorpay = new Razorpay({
            key_id: process.env.RAZORPAY_KEY_ID,
            key_secret: process.env.RAZORPAY_KEY_SECRET,
        });
    }
    return razorpay;
};

// 🧾 Create Order
export const createOrder = async(req, res) => {
    try {
        const instance = getRazorpayInstance();

        const { amount } = req.body;

        if (!amount || amount <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid amount",
            });
        }

        const options = {
            amount: Math.round(amount * 100),
            currency: "INR",
        };

        const order = await instance.orders.create(options);

        res.json({
            success: true,
            order,
        });
    } catch (error) {
        console.log("RAZORPAY ERROR:", error);
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// ✅ Verify Payment
export const verifyPayment = async(req, res) => {
    try {
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
        } = req.body;

        const body = razorpay_order_id + "|" + razorpay_payment_id;

        const expectedSignature = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
            .update(body)
            .digest("hex");

        if (expectedSignature === razorpay_signature) {

            // ✅ 🔥 FIX: USER COMMISSION RESET
            const user = await User.findById(req.user._id);
            if (user) {
                user.unpaidCommission = 0;
                await user.save();
            }

            res.json({ success: true });
        } else {
            res.status(400).json({ success: false });
        }
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};