import jwt from "jsonwebtoken";

export const generateToken = (user, message, statusCode, res) => {
    const token = user.generateJsonWebToken();

    const cookieExpire = process.env.COOKIE_EXPIRE || 7;

    res
        .status(statusCode)
        .cookie("token", token, {
            expires: new Date(
                Date.now() + cookieExpire * 24 * 60 * 60 * 1000
            ),
            httpOnly: true,
            sameSite: "lax", // ✅ FIX
            secure: false, // ✅ FIX (development)
        })
        .json({
            success: true,
            message,
            user,
            token,
        });
};