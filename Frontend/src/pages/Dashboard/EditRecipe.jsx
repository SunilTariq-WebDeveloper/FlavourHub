import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import {
  FaArrowLeft,
  FaSave,
  FaTrash,
  FaUpload,
  FaUtensils,
  FaClock,
  FaTag,
  FaStar,
  FaSpinner,
} from "react-icons/fa";
import { useAuth } from "@clerk/clerk-react";
import { successToast, errorToast } from "../../messages/toastify.js";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:9000/api";

const EditRecipe = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { getToken } = useAuth();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [imagePreview, setImagePreview] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "main",
    image: "",
    popular: false,
    inStock: true,
    prepTime: "20-25",
    dietary: [],
    rating: 4,
  });

  const categories = [
    { value: "starters", label: "Starters" },
    { value: "main", label: "Main Course" },
    { value: "breads", label: "Breads" },
    { value: "desserts", label: "Desserts" },
    { value: "beverages", label: "Beverages" },
  ];

  const dietaryOptions = [
    { value: "halal", label: "Halal" },
    { value: "vegetarian", label: "Vegetarian" },
    { value: "gluten-free", label: "Gluten Free" },
    { value: "vegan", label: "Vegan" },
  ];

  useEffect(() => {
    fetchMenuItem();
  }, [id]);

  const fetchMenuItem = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/menu/${id}`);
      const item = response.data.data;

      setFormData({
        name: item.name || "",
        description: item.description || "",
        price: item.price || "",
        category: item.category || "main",
        image: item.image || "",
        popular: item.popular || false,
        inStock: item.inStock !== undefined ? item.inStock : true,
        prepTime: item.prepTime?.replace(" min", "") || "20-25",
        dietary: item.dietary || [],
        rating: item.rating || 4,
      });
      setImagePreview(item.image);
    } catch (error) {
      errorToast("Failed to load menu item");
      navigate("/dashboard");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleDietaryChange = (dietaryValue) => {
    setFormData((prev) => ({
      ...prev,
      dietary: prev.dietary.includes(dietaryValue)
        ? prev.dietary.filter((d) => d !== dietaryValue)
        : [...prev.dietary, dietaryValue],
    }));
  };

  // AWS S3 Image Upload for Edit
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      errorToast("Image size should be less than 5MB");
      return;
    }
    if (!file.type.startsWith("image/")) {
      errorToast("Please upload a valid image file");
      return;
    }

    // Show preview immediately
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);

    setUploading(true);

    try {
      const token = await getToken();
      const uploadFormData = new FormData();
      uploadFormData.append("image", file);

      const response = await axios.post(
        `${API_URL}/upload/image`,
        uploadFormData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (response.data.success) {
        const uploadedUrl = response.data.imageUrl;
        setFormData((prev) => ({ ...prev, image: uploadedUrl }));
        successToast("Image uploaded successfully!");
      }
    } catch (error) {
      console.error("Upload error:", error);
      errorToast(error.response?.data?.error || "Failed to upload image");
      // Reset preview on error
      if (formData.image) {
        setImagePreview(formData.image);
      } else {
        setImagePreview(null);
      }
    } finally {
      setUploading(false);
    }
  };

  const handleRemoveImage = () => {
    setImagePreview(null);
    setFormData((prev) => ({ ...prev, image: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.description || !formData.price) {
      errorToast("Please fill all required fields");
      return;
    }

    setSubmitting(true);
    try {
      const submitData = {
        ...formData,
        price: Number(formData.price),
        prepTime: `${formData.prepTime} min`,
        rating: Number(formData.rating),
      };

      await axios.put(`${API_URL}/menu/${id}`, submitData);
      successToast("Menu item updated successfully!");
      navigate("/dashboard");
    } catch (error) {
      errorToast(error.response?.data?.error || "Failed to update menu item");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      try {
        await axios.delete(`${API_URL}/menu/${id}`);
        successToast("Menu item deleted successfully");
        navigate("/dashboard");
      } catch (error) {
        errorToast("Failed to delete menu item");
      }
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-amber-500 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate("/dashboard/menu")}
            className="text-gray-600 hover:text-amber-500 transition"
          >
            <FaArrowLeft size={24} />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Edit Recipe</h1>
            <p className="text-gray-500 text-sm mt-1">
              Update your menu item details
            </p>
          </div>
        </div>
        <button
          onClick={handleDelete}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition"
        >
          <FaTrash /> Delete Item
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <FaUtensils className="text-amber-500" />
            Basic Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Dish Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                placeholder="e.g., Chicken Biryani"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Price (PKR) *
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                placeholder="e.g., 450"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-none"
              placeholder="Describe your dish..."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500"
              >
                {categories.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Preparation Time
              </label>
              <input
                type="text"
                name="prepTime"
                value={formData.prepTime}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500"
                placeholder="e.g., 20-25"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <FaTag className="text-amber-500" />
            Dietary Options
          </h2>

          <div className="flex flex-wrap gap-3">
            {dietaryOptions.map((diet) => (
              <button
                key={diet.value}
                type="button"
                onClick={() => handleDietaryChange(diet.value)}
                className={`px-4 py-2 rounded-full border-2 transition ${
                  formData.dietary.includes(diet.value)
                    ? "border-green-500 bg-green-50 text-green-700"
                    : "border-gray-200 text-gray-600 hover:border-green-300"
                }`}
              >
                {diet.label}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <FaStar className="text-amber-500" />
            Rating & Status
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Rating (1-5)
              </label>
              <select
                name="rating"
                value={formData.rating}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500"
              >
                {[1, 2, 3, 4, 5].map((r) => (
                  <option key={r} value={r}>
                    {r} Star{r !== 1 ? "s" : ""}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex gap-6 items-center">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="popular"
                  checked={formData.popular}
                  onChange={handleChange}
                  className="w-4 h-4 rounded text-amber-500 focus:ring-amber-500"
                />
                <span className="text-gray-700">Mark as Popular</span>
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="inStock"
                  checked={formData.inStock}
                  onChange={handleChange}
                  className="w-4 h-4 rounded text-amber-500 focus:ring-amber-500"
                />
                <span className="text-gray-700">In Stock</span>
              </label>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <FaUpload className="text-amber-500" />
            Dish Image
          </h2>

          <div className="flex items-start gap-6">
            <div className="w-32 h-32 bg-gray-100 rounded-xl overflow-hidden border-2 border-dashed border-gray-300">
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex items-center justify-center h-full text-gray-400">
                  <FaUtensils size={40} />
                </div>
              )}
            </div>

            <div>
              <input
                type="file"
                id="image-upload"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => document.getElementById("image-upload").click()}
                disabled={uploading}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition disabled:opacity-50 flex items-center gap-2"
              >
                {uploading ? (
                  <>
                    <FaSpinner className="animate-spin" />
                    Uploading...
                  </>
                ) : (
                  <>
                    <FaUpload />
                    {imagePreview ? "Change Image" : "Upload Image"}
                  </>
                )}
              </button>
              {imagePreview && (
                <button
                  type="button"
                  onClick={handleRemoveImage}
                  className="mt-2 text-sm text-red-500 hover:text-red-600 transition flex items-center gap-1"
                >
                  <FaTrash size={12} /> Remove Image
                </button>
              )}
              <p className="text-xs text-gray-400 mt-2">PNG, JPG up to 5MB</p>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-4">
          <button
            type="button"
            onClick={() => navigate("/dashboard/menu")}
            className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting || uploading}
            className="px-6 py-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-lg font-medium hover:shadow-lg transition disabled:opacity-50 flex items-center gap-2"
          >
            {submitting ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <FaSave /> Save Changes
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditRecipe;