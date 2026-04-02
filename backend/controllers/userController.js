import { catchAsyncErrors } from "../middlewares/catchAsyncErrors.js";
import ErrorHandler from "../middlewares/error.js";
import { User } from "../models/userSchema.js";
import { v2 as cloudinary } from "cloudinary";
import { generateToken } from "../utils/jwtToken.js";
import crypto from "crypto";
import { sendEmail } from "../utils/sendEmail.js";

// 🔹 REGISTER
export const register = catchAsyncErrors(async(req, res, next) => {
    if (!req.files || Object.keys(req.files).length === 0) {
        return next(new ErrorHandler("Profile Image Required.", 400));
    }

    const { profileImage } = req.files;

    const allowedFormats = ["image/png", "image/jpeg", "image/webp"];
    if (!allowedFormats.includes(profileImage.mimetype)) {
        return next(new ErrorHandler("File format not supported.", 400));
    }

    const {
        userName,
        email,
        password,
        phone,
        address,
        role,
    } = req.body;

    if (!userName || !email || !phone || !password || !address || !role) {
        return next(new ErrorHandler("Please fill full form.", 400));
    }

    const isRegistered = await User.findOne({ email });
    if (isRegistered) {
        return next(new ErrorHandler("User already registered.", 400));
    }

    const cloudinaryResponse = await cloudinary.uploader.upload(
        profileImage.tempFilePath, { folder: "MERN_AUCTION_PLATFORM_USERS" }
    );

    const user = await User.create({
        userName,
        email,
        password,
        phone,
        address,
        role,
        profileImage: {
            public_id: cloudinaryResponse.public_id,
            url: cloudinaryResponse.secure_url,
        },
    });

    generateToken(user, "User Registered.", 201, res);
});

// 🔹 LOGIN
export const login = catchAsyncErrors(async(req, res, next) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return next(new ErrorHandler("Please fill full form.", 400));
    }

    const user = await User.findOne({ email }).select("+password");

    if (!user) {
        return next(new ErrorHandler("Invalid credentials.", 400));
    }

    const isPasswordMatch = await user.comparePassword(password);

    if (!isPasswordMatch) {
        return next(new ErrorHandler("Invalid credentials.", 400));
    }

    generateToken(user, "Login successfully.", 200, res);
});

// 🔹 GET PROFILE
export const getProfile = catchAsyncErrors(async(req, res, next) => {
    res.status(200).json({
        success: true,
        user: req.user,
    });
});

// 🔹 LOGOUT
export const logout = catchAsyncErrors(async(req, res, next) => {
    res
        .status(200)
        .cookie("token", "", {
            expires: new Date(0),
            httpOnly: true,
            sameSite: "lax",
            secure: false,
        })
        .json({
            success: true,
            message: "Logout Successfully.",
        });
});

// 🔹 LEADERBOARD
export const fetchLeaderboard = catchAsyncErrors(async(req, res, next) => {
    const users = await User.find({ moneySpent: { $gt: 0 } });
    const leaderboard = users.sort((a, b) => b.moneySpent - a.moneySpent);

    res.status(200).json({
        success: true,
        leaderboard,
    });
});

// 🔹 FORGOT PASSWORD
export const forgotPassword = catchAsyncErrors(async(req, res, next) => {
    const user = await User.findOne({ email: req.body.email });

    if (!user) {
        return next(new ErrorHandler("User not found.", 404));
    }

    const resetToken = crypto.randomBytes(20).toString("hex");

    user.resetPasswordToken = crypto
        .createHash("sha256")
        .update(resetToken)
        .digest("hex");

    user.resetPasswordExpire = Date.now() + 15 * 60 * 1000;

    await user.save({ validateBeforeSave: false });

    const resetUrl = `http://localhost:5173/password/reset/${resetToken}`;

    await sendEmail({
        email: user.email,
        subject: "Reset Password",
        message: `Reset your password using this link:\n\n${resetUrl}`,
    });

    res.status(200).json({
        success: true,
        message: "Reset password link sent to email.",
    });
});

// 🔹 RESET PASSWORD (ADDED)
export const resetPassword = catchAsyncErrors(async(req, res, next) => {
    const hashedToken = crypto
        .createHash("sha256")
        .update(req.params.token)
        .digest("hex");

    const user = await User.findOne({
        resetPasswordToken: hashedToken,
        resetPasswordExpire: { $gt: Date.now() },
    });

    if (!user) {
        return next(new ErrorHandler("Token is invalid or expired", 400));
    }

    const { password } = req.body;

    if (!password) {
        return next(new ErrorHandler("Password is required", 400));
    }

    user.password = password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;

    await user.save();

    generateToken(user, "Password reset successfully", 200, res);
});