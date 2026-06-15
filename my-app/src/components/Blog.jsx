
import React, { useEffect, useState } from "react";
import axios from "axios";

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openBlogId, setOpenBlogId] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      const userData = JSON.parse(localStorage.getItem("user"));
      setUser(userData);
    }

    const fetchBlogs = async () => {
      try {
        const response = await axios.get("http://localhost:3000/blogs");
        const blogsArray = Array.isArray(response.data)
          ? response.data
          : Array.isArray(response.data.blogs)
          ? response.data.blogs
          : [];
        setBlogs(blogsArray);
      } catch (err) {
        console.log(err);
        setBlogs([]);
      }
      setLoading(false);
    };

    fetchBlogs();
  }, []);

  const getLikedBlogs = () => {
    const liked = localStorage.getItem(`likedBlogs_${user?._id}`);
    return liked ? JSON.parse(liked) : [];
  };

  const handleLikeToggle = async (blogId) => {
    if (!user) {
      alert("You must be logged in to like a blog!");
      return;
    }

    const likedBlogs = getLikedBlogs();
    const isLiked = likedBlogs.includes(blogId);

    try {
      const token = localStorage.getItem("token");
      const response = await axios.patch(
        `http://localhost:3000/blogs/like/${blogId}`,
        { like: !isLiked },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const updatedBlog = response.data;
      setBlogs((prev) =>
        prev.map((b) => (b._id === blogId ? updatedBlog : b))
      );

      const updatedLikedBlogs = isLiked
        ? likedBlogs.filter((id) => id !== blogId)
        : [...likedBlogs, blogId];
      localStorage.setItem(
        `likedBlogs_${user._id}`,
        JSON.stringify(updatedLikedBlogs)
      );
    } catch (err) {
      console.log(err);
    }
  };

  const handleComment = async (blogId, commentText) => {
    if (!commentText.trim()) return;

    if (!user) {
      alert("You must be logged in to comment!");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const response = await axios.patch(
        `http://localhost:3000/blogs/comment/${blogId}`,
        { comment: commentText },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const updatedBlog = response.data;
      setBlogs((prev) =>
        prev.map((b) => (b._id === blogId ? updatedBlog : b))
      );
    } catch (err) {
      console.log(err);
    }
  };

  const toggleComments = (blogId) => {
    setOpenBlogId((prev) => (prev === blogId ? null : blogId));
  };

  if (loading) {
    return <p className="text-center mt-20 text-lg">Loading blogs...</p>;
  }

  return (
    <div className="min-h-screen bg-blue-200 p-8 mt-15">
      <h1 className="text-4xl text-blue-500 font-bold text-center mb-8">
        All Blogs
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogs.length === 0 ? (
          <p className="col-span-full text-center text-gray-500">
            No blogs created yet.
          </p>
        ) : (
          blogs.map((blog) => {
            const isLiked = getLikedBlogs().includes(blog._id);
            const isOpen = openBlogId === blog._id;

            // Format publish date
            const publishDate = blog.createdAt
              ? new Date(blog.createdAt).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })
              : "Unknown";

            return (
              <div
                key={blog._id}
                className="bg-white rounded-2xl shadow-lg p-6 flex flex-col transition-transform duration-200 hover:scale-[1.02]"
              >
                {blog.image && (
                  <img
                    src={`http://localhost:3000/uploads/${blog.image}`}
                    alt={blog.title}
                    className="h-48 w-full object-cover rounded-xl mb-4"
                  />
                )}

                <h2 className="text-2xl font-semibold mb-1">{blog.title}</h2>
                <p className="text-gray-600 mb-1">{blog.category}</p>

                {/*  Published Date */}
                <p className="text-sm text-gray-500 mb-3">
                  Published on: <span className="font-medium">{publishDate}</span>
                </p>

                <p className="text-gray-700 flex-1 mb-4">{blog.content}</p>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleLikeToggle(blog._id)}
                    className={`px-3 py-1 text-sm rounded-full font-semibold shadow-md transition-all duration-200 ${
                      isLiked
                        ? "bg-red-500 text-white hover:bg-red-600"
                        : "bg-blue-500 text-white hover:bg-blue-600"
                    }`}
                  >
                    {isLiked ? "💔 Dislike" : "❤️ Like"} {blog.likes || 0}
                  </button>

                  <button
                    onClick={() => toggleComments(blog._id)}
                    className="px-3 py-1 text-sm rounded-full bg-gray-300 text-gray-800 hover:bg-gray-400 transition"
                  >
                    🗨️ Comment
                  </button>
                </div>

                {isOpen && (
                  <div className="bg-gray-50 p-4 rounded-lg shadow-inner mt-3 animate-fadeIn">
                    <h3 className="font-semibold mb-2 text-lg text-gray-700">
                      Comments
                    </h3>

                    <div className="flex flex-col gap-2 mb-3 max-h-40 overflow-y-auto">
                      {(blog.comments || []).map((c, idx) => (
                        <div
                          key={idx}
                          className="bg-white border border-gray-200 rounded p-2 shadow-sm"
                        >
                          <span className="font-semibold text-blue-600">
                            {c.username || "Anonymous"}:
                          </span>{" "}
                          <span className="text-gray-700">{c.text}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-2">
                      <input
                        type="text"
                        id={`comment-${blog._id}`}
                        placeholder="Add a comment..."
                        className="flex-1 border rounded px-2 py-1 focus:outline-blue-400"
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            handleComment(blog._id, e.target.value);
                            e.target.value = "";
                          }
                        }}
                      />
                      <button
                        onClick={() => {
                          const input = document.getElementById(
                            `comment-${blog._id}`
                          );
                          handleComment(blog._id, input.value);
                          input.value = "";
                        }}
                        className="px-3 py-1 bg-green-500 text-white text-sm rounded hover:bg-green-600"
                      >
                        Post
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Blog;
