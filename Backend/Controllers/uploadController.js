// import { S3Client, PutObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";
// import multer from "multer";
// import crypto from "crypto";
// import path from "path";
// import dotenv from "dotenv";

// dotenv.config();

// const s3Client = new S3Client({
//     region: process.env.AWS_REGION,
//     credentials: {
//         accessKeyId: process.env.AWS_ACCESS_KEY_ID,
//         secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
//     },
// });

// const generateFileName = (originalName) => {
//     const fileExt = path.extname(originalName);
//     const randomBytes = crypto.randomBytes(16).toString("hex");
//     const timestamp = Date.now();
//     return `menu/${timestamp}-${randomBytes}${fileExt}`;
// };

// const storage = multer.memoryStorage();
// const upload = multer({
//     storage: storage,
//     limits: { fileSize: 5 * 1024 * 1024 },
//     fileFilter: (req, file, cb) => {
//         const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp", "image/gif"];
//         if (allowedTypes.includes(file.mimetype)) {
//             cb(null, true);
//         } else {
//             cb(new Error("Only image files are allowed"), false);
//         }
//     },
// });
// export const uploadImage = async (req, res) => {
//     try {
//         if (!req.file) {
//             return res.status(400).json({
//                 success: false,
//                 error: "No image file provided"
//             });
//         }

//         const file = req.file;
//         const fileName = generateFileName(file.originalname);

//         const params = {
//             Bucket: process.env.AWS_S3_BUCKET_NAME,
//             Key: fileName,
//             Body: file.buffer,
//             ContentType: file.mimetype,
//             ACL: 'public-read',
//         };

//         const command = new PutObjectCommand(params);
//         await s3Client.send(command);

//         const imageUrl = `https://${process.env.AWS_S3_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${fileName}`;

//         console.log("✅ Image uploaded successfully:");
//         console.log("   URL:", imageUrl);

//         res.status(200).json({
//             success: true,
//             imageUrl: imageUrl,
//             message: "Image uploaded successfully"
//         });
//     } catch (error) {
//         console.error("❌ Upload error:", error);
//         res.status(500).json({
//             success: false,
//             error: error.message
//         });
//     }
// };
// export const deleteImage = async (req, res) => {
//     try {
//         const { imageUrl } = req.body;
//         const key = imageUrl.split('.amazonaws.com/')[1];

//         const params = {
//             Bucket: process.env.AWS_S3_BUCKET_NAME,
//             Key: key,
//         };

//         const command = new DeleteObjectCommand(params);
//         await s3Client.send(command);

//         res.status(200).json({
//             success: true,
//             message: "Image deleted successfully"
//         });
//     } catch (error) {
//         console.error("Delete error:", error);
//         res.status(500).json({
//             success: false,
//             error: error.message
//         });
//     }
// };

// export { upload };

import fs from "fs";
import path from "path";

export const uploadImage = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                error: "No image file provided"
            });
        }

        const file = req.file;
        // Windows path backslashes ko forward slash mein convert karna
        const normalizedPath = file.path.replace(/\\/g, "/");

        // Base URL ya relative path generate karein (Server URL ke sath ya bina)
        // Agar aap chahein toh poora URL bhi de sakte hain: `${req.protocol}://${req.get('host')}/${normalizedPath}`
        const imageUrl = `${normalizedPath}`;

        console.log("✅ Image uploaded locally:");
        console.log("  Path:", imageUrl);

        res.status(200).json({
            success: true,
            imageUrl: imageUrl,
            message: "Image uploaded successfully"
        });
    } catch (error) {
        console.error("❌ Upload error:", error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

export const deleteImage = async (req, res) => {
    try {
        const { imageUrl } = req.body;
        if (!imageUrl) {
            return res.status(400).json({ success: false, error: "Image URL/Path required" });
        }

        // File path nikalna (e.g. uploads/123456.jpg)
        const filePath = path.resolve(imageUrl);

        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
            console.log("🗑️ Image deleted locally:", filePath);
        }

        res.status(200).json({
            success: true,
            message: "Image deleted successfully"
        });
    } catch (error) {
        console.error("Delete error:", error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};