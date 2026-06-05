import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import axios from "axios";
import {
  FaArrowLeft,
  FaSave,
  FaTrash,
  FaUpload,
  FaUtensils,
  FaClock,
  FaTag,
  FaDollarSign,
  FaStar,
  FaFire,
  FaLeaf,
  FaCheckCircle,
  FaImage,
  FaSpinner,
} from "react-icons/fa";
import { useAuth } from "@clerk/clerk-react";
import {
  successToast,
  errorToast,
  warningToast,
} from "../../messages/toastify.js";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:9000/api";

const AddEditRecipe = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { getToken } = useAuth();
  const isEditing = !!id;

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
    rating: 5,
  });

  const [imagePreview, setImagePreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [errors, setErrors] = useState({});

  // Fetch data if editing
  useEffect(() => {
    if (isEditing && id) {
      fetchMenuItem();
    }
  }, [isEditing, id]);

  const fetchMenuItem = async () => {
    try {
      setFetching(true);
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
        rating: item.rating || 5,
      });
      setImagePreview(item.image);
    } catch (error) {
      errorToast("Failed to load menu item");
      navigate("/dashboard/menu");
    } finally {
      setFetching(false);
    }
  };

  const categories = [
    {
      value: "starters",
      label: "Starters",
      icon: FaFire,
      color: "bg-orange-100 text-orange-600",
    },
    {
      value: "main",
      label: "Main Course",
      icon: FaUtensils,
      color: "bg-green-100 text-green-600",
    },
    {
      value: "breads",
      label: "Breads",
      icon: FaUtensils,
      color: "bg-yellow-100 text-yellow-600",
    },
    {
      value: "desserts",
      label: "Desserts",
      icon: FaStar,
      color: "bg-pink-100 text-pink-600",
    },
    {
      value: "beverages",
      label: "Beverages",
      icon: FaClock,
      color: "bg-blue-100 text-blue-600",
    },
  ];

  const dietaryOptions = [
    { value: "halal", label: "Halal", icon: FaCheckCircle },
    { value: "vegetarian", label: "Vegetarian", icon: FaLeaf },
    { value: "gluten-free", label: "Gluten Free", icon: FaLeaf },
    { value: "vegan", label: "Vegan", icon: FaLeaf },
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleDietaryChange = (dietaryValue) => {
    setFormData((prev) => ({
      ...prev,
      dietary: prev.dietary.includes(dietaryValue)
        ? prev.dietary.filter((d) => d !== dietaryValue)
        : [...prev.dietary, dietaryValue],
    }));
  };

//  const handleImageUpload = async (e) => {
//    const file = e.target.files[0];
//    if (!file) return;

//    if (file.size > 5 * 1024 * 1024) {
//      errorToast("Image size should be less than 5MB");
//      return;
//    }
//    if (!file.type.startsWith("image/")) {
//      errorToast("Please upload a valid image file");
//      return;
//    }

//    // Show preview immediately
//    const reader = new FileReader();
//    reader.onloadend = () => {
//      setImagePreview(reader.result);
//    };
//    reader.readAsDataURL(file);

//    setUploading(true);

//    try {
//      const token = await getToken();
//      const uploadFormData = new FormData();
//      uploadFormData.append("image", file);

//      const response = await axios.post(
//        `${API_URL}/upload/image`,
//        uploadFormData,
//        {
//          headers: {
//            "Content-Type": "multipart/form-data",
//            Authorization: `Bearer ${token}`,
//          },
//        },
//      );

//      console.log("Upload response:", response.data); // Debug log

//      if (response.data.success) {
//        const uploadedUrl = response.data.imageUrl;
//        setFormData((prev) => ({ ...prev, image: uploadedUrl }));
//        successToast("Image uploaded successfully!");
//      }
//    } catch (error) {
//      console.error("Upload error:", error);
//      errorToast(error.response?.data?.error || "Failed to upload image");
//      // Reset preview on error
//      const reader = new FileReader();
//      reader.onloadend = () => {
//        setImagePreview(formData.image || null);
//      };
//      if (formData.image) {
//        reader.readAsDataURL(formData.image);
//      } else {
//        setImagePreview(null);
//      }
//    } finally {
//      setUploading(false);
//    }
//  };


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

    console.log("Upload response:", response.data);

    if (response.data.success) {
      const uploadedUrl = response.data.imageUrl;
      console.log("Image URL from AWS:", uploadedUrl);

      // IMPORTANT: Save the URL to formData
      setFormData((prev) => ({
        ...prev,
        image: uploadedUrl,
      }));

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

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Dish name is required";
    if (!formData.description.trim())
      newErrors.description = "Description is required";
    if (!formData.price) newErrors.price = "Price is required";
    if (
      formData.price &&
      (parseFloat(formData.price) <= 0 || isNaN(formData.price))
    ) {
      newErrors.price = "Price must be greater than 0";
    }
    if (!formData.image) newErrors.image = "Dish image is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   if (!validateForm()) {
  //     warningToast("Please fill all required fields");
  //     return;
  //   }

  //   setLoading(true);

  //   try {
  //     const submitData = {
  //       ...formData,
  //       price: Number(formData.price),
  //       prepTime: `${formData.prepTime} min`,
  //       rating: Number(formData.rating),
  //     };

  //     let response;
  //     if (isEditing) {
  //       response = await axios.put(`${API_URL}/menu/${id}`, submitData);
  //       successToast("Recipe updated successfully!");
  //     } else {
  //       response = await axios.post(`${API_URL}/menu`, submitData);
  //       successToast("Recipe added successfully!");
  //     }

  //     navigate("/dashboard/menu");
  //   } catch (error) {
  //     errorToast(error.response?.data?.error || "Failed to save recipe");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("Form data before submit:", formData); // Debug log

    if (!validateForm()) {
      warningToast("Please fill all required fields");
      return;
    }

    setLoading(true);

    try {
      const submitData = {
        ...formData,
        price: Number(formData.price),
        prepTime: `${formData.prepTime} min`,
        rating: Number(formData.rating),
      };

      console.log("Submitting data:", submitData); // Debug log

      let response;
      if (isEditing) {
        response = await axios.put(`${API_URL}/menu/${id}`, submitData);
        successToast("Recipe updated successfully!");
      } else {
        response = await axios.post(`${API_URL}/menu`, submitData);
        successToast("Recipe added successfully!");
      }

      console.log("Server response:", response.data); // Debug log

      navigate("/dashboard");
    } catch (error) {
      console.error("Save error:", error);
      errorToast(error.response?.data?.error || "Failed to save recipe");
    } finally {
      setLoading(false);
    }
  };
  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      try {
        await axios.delete(`${API_URL}/menu/${id}`);
        successToast("Menu item deleted successfully");
        navigate("/dashboard/menu");
      } catch (error) {
        errorToast("Failed to delete menu item");
      }
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  if (fetching) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-amber-500 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate("/dashboard/menu")}
            className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-amber-500 hover:text-white transition-all duration-300"
          >
            <FaArrowLeft size={18} />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {isEditing ? "Edit Recipe" : "Add New Recipe"}
            </h1>
            <p className="text-gray-500 mt-1">
              {isEditing
                ? "Update your delicious dish details"
                : "Create a new mouth-watering dish"}
            </p>
          </div>
        </div>
        {isEditing && (
          <button
            onClick={handleDelete}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition flex items-center gap-2"
          >
            <FaTrash /> Delete
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Form - Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Information Card */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
            >
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <FaUtensils className="text-amber-500" />
                Basic Information
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Dish Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition ${
                      errors.name ? "border-red-500" : "border-gray-200"
                    }`}
                    placeholder="e.g., Chicken Biryani"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description *
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="4"
                    className={`w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition resize-none ${
                      errors.description ? "border-red-500" : "border-gray-200"
                    }`}
                    placeholder="Describe your dish in detail..."
                  />
                  {errors.description && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.description}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <FaDollarSign className="inline mr-1 text-gray-400" />
                      Price (PKR) *
                    </label>
                    <input
                      type="number"
                      name="price"
                      value={formData.price}
                      onChange={handleChange}
                      step="0.01"
                      className={`w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition ${
                        errors.price ? "border-red-500" : "border-gray-200"
                      }`}
                      placeholder="0.00"
                    />
                    {errors.price && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.price}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <FaClock className="inline mr-1 text-gray-400" />
                      Prep Time (min)
                    </label>
                    <input
                      type="text"
                      name="prepTime"
                      value={formData.prepTime}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                      placeholder="e.g., 20-25"
                    />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Category Selection Card */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
            >
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <FaTag className="text-amber-500" />
                Category
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {categories.map((cat) => (
                  <button
                    key={cat.value}
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({ ...prev, category: cat.value }))
                    }
                    className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all duration-200 ${
                      formData.category === cat.value
                        ? "border-amber-500 bg-amber-50"
                        : "border-gray-200 hover:border-amber-300"
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${cat.color}`}
                    >
                      <cat.icon size={18} />
                    </div>
                    <span
                      className={`text-xs font-medium ${
                        formData.category === cat.value
                          ? "text-amber-600"
                          : "text-gray-600"
                      }`}
                    >
                      {cat.label}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Dietary Options Card */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
            >
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <FaLeaf className="text-amber-500" />
                Dietary Options
              </h2>

              <div className="flex flex-wrap gap-3">
                {dietaryOptions.map((diet) => (
                  <button
                    key={diet.value}
                    type="button"
                    onClick={() => handleDietaryChange(diet.value)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full border-2 transition-all duration-200 ${
                      formData.dietary.includes(diet.value)
                        ? "border-green-500 bg-green-50 text-green-700"
                        : "border-gray-200 text-gray-600 hover:border-green-300"
                    }`}
                  >
                    <diet.icon size={14} />
                    <span className="text-sm font-medium">{diet.label}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Image Upload Card */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
            >
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <FaImage className="text-amber-500" />
                Dish Image *
              </h2>

              <div className="space-y-4">
                <div
                  className={`relative w-full aspect-video bg-gray-50 rounded-xl overflow-hidden border-2 border-dashed transition-all ${
                    errors.image
                      ? "border-red-500"
                      : "border-gray-200 hover:border-amber-300"
                  }`}
                >
                  {imagePreview ? (
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full text-gray-400">
                      <FaUpload size={40} className="mb-2" />
                      <p className="text-sm">Click to upload image</p>
                      <p className="text-xs">PNG, JPG up to 5MB</p>
                    </div>
                  )}
                </div>

                <div className="flex gap-3">
                  <input
                    type="file"
                    id="image-upload"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      document.getElementById("image-upload").click()
                    }
                    disabled={uploading}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition disabled:opacity-50"
                  >
                    {uploading ? (
                      <>
                        <FaSpinner className="animate-spin" />
                        Uploading...
                      </>
                    ) : (
                      <>
                        <FaUpload size={16} />
                        {imagePreview ? "Change Image" : "Upload Image"}
                      </>
                    )}
                  </button>

                  {imagePreview && (
                    <button
                      type="button"
                      onClick={handleRemoveImage}
                      className="px-4 py-2.5 bg-red-500 text-white rounded-xl font-medium hover:bg-red-600 transition"
                    >
                      Remove
                    </button>
                  )}
                </div>

                {errors.image && (
                  <p className="text-red-500 text-xs">{errors.image}</p>
                )}
              </div>
            </motion.div>

            {/* Status Card */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
            >
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Status
              </h2>

              <div className="space-y-3">
                <label className="flex items-center justify-between cursor-pointer">
                  <div className="flex items-center gap-3">
                    <FaFire className="text-amber-500" />
                    <span className="text-gray-700">Mark as Popular</span>
                  </div>
                  <div className="relative">
                    <input
                      type="checkbox"
                      name="popular"
                      checked={formData.popular}
                      onChange={handleChange}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-amber-500 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                  </div>
                </label>

                <label className="flex items-center justify-between cursor-pointer">
                  <div className="flex items-center gap-3">
                    <FaCheckCircle className="text-green-500" />
                    <span className="text-gray-700">In Stock</span>
                  </div>
                  <div className="relative">
                    <input
                      type="checkbox"
                      name="inStock"
                      checked={formData.inStock}
                      onChange={handleChange}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-amber-500 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                  </div>
                </label>
              </div>
            </motion.div>

            {/* Rating Card */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.5 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
            >
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Rating
              </h2>

              <div className="flex items-center gap-3">
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() =>
                        setFormData((prev) => ({ ...prev, rating: star }))
                      }
                      className="focus:outline-none"
                    >
                      <FaStar
                        size={28}
                        className={`transition-all ${star <= formData.rating ? "text-yellow-400" : "text-gray-200"} hover:scale-110`}
                      />
                    </button>
                  ))}
                </div>
                <span className="text-sm text-gray-500">
                  ({formData.rating} stars)
                </span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Form Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8 flex gap-4 justify-end"
        >
          <button
            type="button"
            onClick={() => navigate("/dashboard/menu")}
            className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading || uploading}
            className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-xl font-medium hover:shadow-lg transition-all duration-300 disabled:opacity-50"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <FaSave size={18} />
                {isEditing ? "Update Recipe" : "Add Recipe"}
              </>
            )}
          </button>
        </motion.div>
      </form>
    </div>
  );
};

export default AddEditRecipe;