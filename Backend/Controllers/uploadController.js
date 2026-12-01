import { v2 as cloudinary } from "cloudinary";

const configureCloudinary = () => {
    cloudinary.config({
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
        api_key: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_API_SECRET,
    });
};

const uploadBufferToCloudinary = (buffer, folder = "flavourhub/menu") => {
    configureCloudinary();

    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            {
                folder,
                resource_type: "image",
            },
            (error, result) => {
                if (error) return reject(error);
                resolve(result);
            }
        );
        stream.end(buffer);
    });
};

const extractPublicId = (imageUrl) => {
    if (!imageUrl || !imageUrl.includes("res.cloudinary.com")) return null;
    const withoutQuery = imageUrl.split("?")[0];
    const uploadMarker = "/upload/";
    const idx = withoutQuery.indexOf(uploadMarker);
    if (idx === -1) return null;

    let afterUpload = withoutQuery.slice(idx + uploadMarker.length);
    afterUpload = afterUpload.replace(/^v\d+\//, "");
    return afterUpload.replace(/\.[^/.]+$/, "");
};

export const uploadImage = async (req, res) => {
    try {
        if (!req.file || !req.file.buffer) {
            return res.status(400).json({
                success: false,
                error: "No image file provided",
            });
        }

        const result = await uploadBufferToCloudinary(req.file.buffer, "flavourhub/menu");

        console.log("✅ Image uploaded to Cloudinary:", result.secure_url);

        res.status(200).json({
            success: true,
            imageUrl: result.secure_url,
            publicId: result.public_id,
            message: "Image uploaded successfully",
        });
    } catch (error) {
        console.error("❌ Cloudinary upload error:", {
            message: error?.message,
            http_code: error?.http_code,
            error: error?.error,
            name: error?.name,
        });
        res.status(500).json({
            success: false,
            error: error?.message || "Cloudinary upload failed",
        });
    } }


export const deleteImage = async (req, res) => {
    try {
        configureCloudinary();
        const { imageUrl, publicId } = req.body;
        const targetPublicId = publicId || extractPublicId(imageUrl);

        if (!targetPublicId) {
            return res.status(400).json({
                success: false,
                error: "Valid Cloudinary imageUrl or publicId required",
            });
        }

        await cloudinary.uploader.destroy(targetPublicId);
        console.log("🗑️ Image deleted from Cloudinary:", targetPublicId);

        res.status(200).json({
            success: true,
            message: "Image deleted successfully",
        });
    } catch (error) {
        console.error("❌ Cloudinary delete error:", error);
        res.status(500).json({
            success: false,
            error: error.message || "Cloudinary delete failed",
        });
    }
};