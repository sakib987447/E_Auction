import cron from "node-cron";
import { Auction } from "../models/auctionSchema.js";
import { User } from "../models/userSchema.js";
import { Bid } from "../models/bidSchema.js";
import { sendEmail } from "../utils/sendEmail.js";
import { calculateCommission } from "../controllers/commissionController.js";

export const endedAuctionCron = () => {
    cron.schedule("*/1 * * * *", async() => {
        const now = new Date();
        console.log("Cron for ended auction running...");

        const endedAuctions = await Auction.find({
            endTime: { $lt: now },
            commissionCalculated: false,
        });

        for (const auction of endedAuctions) {
            try {
                const commissionAmount = await calculateCommission(auction._id);

                // ✅ FIX: highest bid nikalna
                const highestBidder = await Bid.findOne({
                    auctionItem: auction._id,
                }).sort({ amount: -1 });

                const auctioneer = await User.findById(auction.createdBy);

                if (highestBidder) {
                    const bidderId = highestBidder.bidder.id;

                    auction.highestBidder = bidderId;
                    auction.commissionCalculated = true;
                    await auction.save();

                    const bidder = await User.findById(bidderId);

                    // ✅ leaderboard update
                    await User.findByIdAndUpdate(bidderId, {
                        $inc: {
                            moneySpent: highestBidder.amount,
                            auctionsWon: 1,
                        },
                    });

                    // ✅ auctioneer commission
                    await User.findByIdAndUpdate(auctioneer._id, {
                        $inc: {
                            unpaidCommission: commissionAmount,
                        },
                    });

                    // ✅ email safe check
                    if (bidder && bidder.email) {
                        const subject = `Congratulations! You won the auction for ${auction.title}`;
                        const message = `Dear ${bidder.userName},

Congratulations! You have won the auction for ${auction.title}.

Winning Amount: ₹${highestBidder.amount}

Contact auctioneer: ${auctioneer.email}

Thank you!`;

                        console.log("SENDING EMAIL TO:", bidder.email);
                        await sendEmail({
                            email: bidder.email,
                            subject,
                            message,
                        });
                        console.log("EMAIL SENT SUCCESSFULLY");
                    }
                } else {
                    auction.commissionCalculated = true;
                    await auction.save();
                }
            } catch (error) {
                console.error(error || "Some error in ended auction cron");
            }
        }
    });
};