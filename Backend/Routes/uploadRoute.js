import express from "express";
import upload from "../config/multer.js";
import { uploadImage, deleteImage } from "../controllers/uploadController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.post("/image", protect, upload.single("image"), uploadImage);
router.delete("/image", protect,  deleteImage);

export default router;