const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authmiddleware");
const {upload,compressImage} = require ("../middleware/multerconfig")   
const {
  createBlog,
  getAllBlogs,
  updateBlog,
  deleteBlog,
  getMyBlogs,
  addComment,
  likeBlog,

} = require("../controller/blog.controller");


// Create blog
router.post("/create", authMiddleware, upload.single("image"), compressImage, createBlog);

// Get all blogs
router.get("/", getAllBlogs);

// Update blog
router.put("/edit/:id", authMiddleware, upload.single("image"), compressImage, updateBlog);


router.delete("/delete/:id", authMiddleware, deleteBlog);


router.get("/myblogs", authMiddleware, getMyBlogs);



// Like a blog
router.patch('/like/:id', authMiddleware,likeBlog);

// Add comment
router.patch('/comment/:id',authMiddleware,addComment);


module.exports = router;
