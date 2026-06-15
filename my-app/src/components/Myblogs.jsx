
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Myblogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMyBlogs = async () => {
      try {
        const response = await axios.get("http://localhost:3000/blogs/myblogs", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setBlogs(response.data.blogs || []);
      } catch (err) {
        console.error("Error fetching blogs:", err);
      }
      setLoading(false);
    };
    fetchMyBlogs();
  }, [token]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this blog?")) return;

    try {
      await axios.delete(`http://localhost:3000/blogs/delete/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setBlogs(blogs.filter((blog) => blog._id !== id));
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert("Failed to delete blog. Check console for details.");
    }
  };

  const handleEdit = (id) => {
    navigate(`/blogs/editblog/${id}`);
  };

  if (loading) {
    return <p className="text-center text-lg mt-20">Loading your blogs...</p>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-purple-100 to-indigo-100 p-8 pt-28">
      <h1 className="text-4xl font-extrabold text-center text-indigo-600 mb-10">
        My Blogs ✍️
      </h1>

      {blogs.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">You haven’t created any blogs yet.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <div
              key={blog._id}
              className="bg-white rounded-2xl shadow-xl p-6 flex flex-col"
            >
              {blog.image && (
                <img
                  src={`http://localhost:3000/uploads/${blog.image}`}
                  alt={blog.title}
                  className="h-48 w-full object-cover rounded-xl mb-4"
                />
              )}
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">{blog.title}</h2>
              <p className="text-sm text-gray-500 mb-2 italic">
                Category: {blog.category || "General"}
              </p>
              <p className="text-gray-700 flex-1">{blog.content?.slice(0, 150)}...</p>
              <div className="mt-4 flex justify-between items-center text-sm text-gray-500">
                <p>Published: {new Date(blog.createdAt).toLocaleDateString()}</p>
              </div>

              {/* Buttons */}
              <div className="mt-4 flex gap-3">
                <button
                  onClick={() => handleEdit(blog._id)}
                  className="flex-1 bg-yellow-400 hover:bg-yellow-500 text-white font-semibold py-2 rounded-lg transition"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(blog._id)}
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold py-2 rounded-lg transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Myblogs;
