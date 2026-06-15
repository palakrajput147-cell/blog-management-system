const Blog = require("../models/blog.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/user.model")

// Create blog
exports.createBlog = async (req, res) => {
  try {
    const { title, content } = req.body;
    const image = req.file ? req.file.filename : null;

    const blog = await Blog.create({
      title,
      content,
      image,
      author: req.user._id,
    });

    res.status(201).json({ success: true, message: "Blog created successfully", blog });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get all blogs
exports.getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find()
      .populate("author", "username email dp")
      .sort({ createdAt: -1 });
    res.json({ success: true, blogs });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Update blog
exports.updateBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content } = req.body;
    const image = req.file ? req.file.filename : null;

    const blog = await Blog.findById(id);
    if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });

    if (blog.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: "Unauthorized" });
    }

    blog.title = title || blog.title;
    blog.content = content || blog.content;
    if (image) blog.image = image;

    await blog.save();
    res.json({ success: true, message: "Blog updated successfully", blog });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Delete blog


exports.deleteBlog = async (req, res) => {
  try {
    const { id } = req.params;

    // Ensure blog exists
    const blog = await Blog.findById(id);
    if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });

    // Check author
    if (blog.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: "Unauthorized" });
    }

    // Safe delete
    await Blog.findByIdAndDelete(id);

    res.json({ success: true, message: "Blog deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error: " + err.message });
  }
};

exports.getMyBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find({ author: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json({ blogs });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



exports.likeBlog = async (req, res) => {
  try {
    const userId = req.user.id; 
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: "Blog not found" });


    if (!blog.likedBy) blog.likedBy = [];

    const alreadyLiked = blog.likedBy.includes(userId);

    if (alreadyLiked) {
      // user already liked → dislike
      blog.likedBy = blog.likedBy.filter((id) => id.toString() !== userId.toString());
      blog.likes -= 1;
    } else {
      
      blog.likedBy.push(userId);
      blog.likes += 1;
    }

    await blog.save();
    res.json(blog);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Add comment


exports.addComment = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    const user = await User.findById(req.user._id);
    const username = user ? user.username : "Anonymous";

    const { comment } = req.body;
    if (!comment || !comment.trim()) return res.status(400).json({ message: "Comment cannot be empty" });

    blog.comments.push({ username, text: comment });
    await blog.save();

    res.status(200).json(blog);
  } catch (err) {
    console.error(err); // ye console me detailed error dega
    res.status(500).json({ error: err.message });
  }
};

