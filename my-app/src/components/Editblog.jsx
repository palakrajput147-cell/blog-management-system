
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const EditBlog = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    const [formData, setFormData] = useState({
        title: "",
        category: "",
        content: "",
        image: "",
    });

    const [preview, setPreview] = useState(null);

    // 🔹 Fetch blog details when page loads
    useEffect(() => {
        const fetchBlog = async () => {
            try {
                const res = await axios.get(`http://localhost:3000/blogs/${id}`);
                const blog = res.data.blog || res.data;

                setFormData({
                    title: blog.title || "",
                    category: blog.category || "",
                    content: blog.content || "",
                    image: blog.image || "",
                });
                setPreview(`http://localhost:3000/uploads/${blog.image}`);
            } catch (err) {
                console.error("Error fetching blog:", err);
            }
        };
        fetchBlog();
    }, [id]);

    // 🔹 Handle text input change
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // 🔹 Handle image upload
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        setFormData({ ...formData, image: file });
        setPreview(URL.createObjectURL(file));
    };

    // 🔹 Handle form submit
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const form = new FormData();
            form.append("title", formData.title);
            form.append("category", formData.category);
            form.append("content", formData.content);
            if (formData.image instanceof File) {
                form.append("image", formData.image);
            }

            await axios.put(`http://localhost:3000/blogs/edit/${id}`, form, {
                headers: {
                    "Content-Type": "multipart/form-data",
                    Authorization: `Bearer ${token}`,
                },
            });

            alert("Blog updated successfully!");
            navigate("/blogs");
        } catch (err) {
            console.error("Update error:", err);
            alert("Failed to update blog!");
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200 flex justify-center items-center px-4 py-10 mt-10">
            <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-2xl">
                <h1 className="text-3xl font-bold text-center text-purple-600 mb-8">
                    Edit Blog ✏️
                </h1>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block font-semibold mb-2 text-gray-700">
                            Title
                        </label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-400 outline-none"
                            placeholder="Enter blog title"
                            required
                        />
                    </div>

                    <div>
                        <label className="block font-semibold mb-2 text-gray-700">
                            Category
                        </label>
                        <input
                            type="text"
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-400 outline-none"
                            placeholder="Enter category"
                        />
                    </div>

                    <div>
                        <label className="block font-semibold mb-2 text-gray-700">
                            Content
                        </label>
                        <textarea
                            name="content"
                            rows="5"
                            value={formData.content}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-400 outline-none"
                            placeholder="Write your blog..."
                        ></textarea>
                    </div>

                    <div>
                        <label className="block font-semibold mb-2 text-gray-700">
                            Image
                        </label>

                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageChange}
                            className="block w-full text-sm text-gray-600 
                              file:mr-4 file:py-2 file:px-4
                              file:rounded-xl file:border-0
                               file:text-sm file:font-semibold
                               file:bg-gradient-to-r file:from-purple-500 file:to-pink-500
                              file:text-white
                               hover:file:opacity-90 hover:file:scale-105
                                 transition-all duration-300 cursor-pointer"
                        />

                        {preview && (
                            <img
                                src={preview}
                                alt="Preview"
                                className="mt-4 w-full h-48 object-cover rounded-lg"
                            />
                        )}
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-purple-500 text-white py-2 rounded-lg font-semibold hover:bg-purple-600 transition"
                    >
                        Update Blog
                    </button>
                </form>
            </div>
        </div>
    );
};

export default EditBlog;
