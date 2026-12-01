import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { clerkMiddleware } from "@clerk/express";
import connectDB from "./Config/db.js";
import menuRoutes from "./Routes/menuRoutes.js";
import reservationRoutes from "./Routes/reservationRoute.js";
import orderRoutes from "./Routes/orderRoutes.js";
import userRoutes from "./Routes/users.js";
import reviewRoutes from "./Routes/reviewRoutes.js";
import uploadRoutes from "./Routes/uploadRoute.js";
import contactRoutes from "./Routes/contactRoutes.js";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
connectDB();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

const allowedOrigins = [
    "http://localhost:3000",
    "https://flavourhubrestuarant.vercel.app", // Apna live Vercel URL yahan lagayein (bina / ke)
];

app.use(
    cors({
        origin: function (origin, callback) {
            if (!origin || allowedOrigins.includes(origin)) {
                return callback(null, true);
            }
            return callback(new Error("Not allowed by CORS"));
        },
        credentials: true,
    })
);

app.use(express.json());
app.use(clerkMiddleware());

app.get("/", (req, res) => {
    res.send("API Running...");
});

app.use("/api/menu", menuRoutes);
app.use("/api/users", userRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/reservations", reservationRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/upload", uploadRoutes);
app.use(
    "/uploads",
    (req, res, next) => {
        res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
        next();
    },
    express.static(path.join(__dirname, "uploads"))
);
app.use("/api/contact", contactRoutes);

const PORT = process.env.PORT || 9000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});