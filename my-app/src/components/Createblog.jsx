
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreateBlog = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
  });
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    } else {
      setImagePreview(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("content", form.description);
      formData.append("category", form.category);
      if (image) formData.append("image", image);

      await axios.post("http://localhost:3000/blogs/create", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });

      setMessage("Blog created successfully!");
      setForm({ title: "", description: "", category: "" });
      setImage(null);
      setImagePreview(null);
      navigate("/blogs");
    } catch (err) {
      console.log(err.response?.data || err.message);
      setMessage("Failed to create blog.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen  bg-gradient-to-r from-purple-400 via-blue-400 to-indigo-500 flex justify-center pt-28 px-4">

<div className="w-full max-w-3xl bg-gradient-to-br from-yellow-200 to-purple-500 rounded-3xl shadow-2xl p-10 md:p-16">



        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-6 text-center">
          Create a New Blog
        </h2>

        {message && (
          <p
            className={`mb-6 text-center font-medium ${
              message.includes("successfully") ? "text-green-600" : "text-red-500"
            }`}
          >
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <input
            type="text"
            name="title"
            placeholder="Blog Title"
            value={form.title}
            onChange={handleChange}
            className="w-full border-2 border-gray-300 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 px-5 py-3 rounded-2xl outline-none transition shadow-sm"
            required
          />

          <input
            type="text"
            name="category"
            placeholder="Category"
            value={form.category}
            onChange={handleChange}
            className="w-full border-2 border-gray-300 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 px-5 py-3 rounded-2xl outline-none transition shadow-sm"
          />

          <textarea
            name="description"
            placeholder="Blog Description"
            value={form.description}
            onChange={handleChange}
            className="w-full border-2 border-gray-300 focus:border-pink-500 focus:ring-1 focus:ring-pink-500 px-5 py-3 rounded-2xl outline-none transition resize-none shadow-sm"
            rows="6"
            required
          ></textarea>

          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="block w-full text-gray-600 file:border-2 file:border-gray-300 file:rounded-xl file:px-4 file:py-2 file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200 cursor-pointer transition"
          />

          {imagePreview && (
            <div className="mt-4 flex justify-center">
              <img
                src={imagePreview}
                alt="Preview"
                className="max-h-64 w-auto rounded-2xl shadow-lg border border-gray-300 object-cover"
              />
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-semibold py-3 rounded-2xl hover:scale-105 transform transition-all shadow-lg"
          >
            {loading ? "Creating..." : "Create Blog"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateBlog;
