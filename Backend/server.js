import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { clerkMiddleware } from "@clerk/express";
import connectDB from "./Config/db.js";
import menuRoutes from './Routes/menuRoutes.js';
import reservationRoutes from './Routes/reservationRoute.js';
import orderRoutes from './Routes/orderRoutes.js';
import userRoutes from "./Routes/users.js";
import reviewRoutes from './Routes/reviewRoutes.js';
import uploadRoutes from './Routes/uploadRoute.js';
import contactRoutes from './Routes/contactRoutes.js';
import path from "path";


dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use(clerkMiddleware());
app.get("/", (req, res) => {
    res.send("API Running...");
});
app.use("/api/menu", menuRoutes);
app.use("/api/users", userRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/reservations", reservationRoutes);
app.use('/api/reviews', reviewRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));
app.use('/api/contact', contactRoutes);



const PORT = process.env.PORT || 9000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});