import express from "express";
import { clerkClient } from "@clerk/clerk-sdk-node";

const router = express.Router();

router.get("/all-users", async (req, res) => {
    try {
        const users = await clerkClient.users.getUserList();

        res.json({
            success: true,
            users: users.data, // ⚠️ IMPORTANT FIX
        });

    } catch (error) {
        console.error("Clerk Error:", error);

        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
});

export default router;