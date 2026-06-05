import React, { useState } from "react";
import axios from "axios";
import { useAuth } from "@clerk/clerk-react";
import { FaUpload, FaSpinner, FaTrash, FaImage } from "react-icons/fa";
import { successToast, errorToast } from "../messages/toastify.js";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:9000/api";

const ImageUpload = ({ onImageUploaded, currentImage, onImageRemove }) => {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(currentImage || null);
  const { getToken } = useAuth();

  const handleFileSelect = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      errorToast("Please select an image file");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      errorToast("Image size should be less than 5MB");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
    };
    reader.readAsDataURL(file);

    setUploading(true);

    try {
      const token = await getToken();
      const formData = new FormData();
      formData.append("image", file);

      const response = await axios.post(`${API_URL}/upload/image`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.data.success) {
        successToast("Image uploaded successfully!");
        onImageUploaded(response.data.imageUrl);
      }
    } catch (error) {
      errorToast(error.response?.data?.error || "Failed to upload image");
      // Reset preview on error
      setPreview(currentImage || null);
    } finally {
      setUploading(false);
    }
  };

  const handleRemove = () => {
    setPreview(null);
    if (onImageRemove) {
      onImageRemove();
    }
    onImageUploaded(null);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-4">
        {/* Image Preview */}
        <div className="w-32 h-32 bg-gray-100 rounded-xl overflow-hidden border-2 border-dashed border-gray-300 flex items-center justify-center">
          {preview ? (
            <img
              src={preview}
              alt="Preview"
              className="w-full h-full object-cover"
            />
          ) : (
            <FaImage className="text-4xl text-gray-400" />
          )}
        </div>

        {/* Upload Button */}
        <div className="flex-1">
          <label className="cursor-pointer">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
              disabled={uploading}
            />
            <div
              className={`flex items-center justify-center gap-2 px-4 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition ${uploading ? "opacity-50 cursor-not-allowed" : ""}`}
            >
              {uploading ? (
                <>
                  <FaSpinner className="animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  <FaUpload />
                  {preview ? "Change Image" : "Upload Image"}
                </>
              )}
            </div>
          </label>
          {preview && (
            <button
              type="button"
              onClick={handleRemove}
              className="mt-2 flex items-center gap-1 text-sm text-red-500 hover:text-red-600 transition"
            >
              <FaTrash size={12} /> Remove Image
            </button>
          )}
        </div>
      </div>
      <p className="text-xs text-gray-400">
        Supported formats: JPEG, PNG, WEBP, GIF. Max size: 5MB
      </p>
    </div>
  );
};

export default ImageUpload;
