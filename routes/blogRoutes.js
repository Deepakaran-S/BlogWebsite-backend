const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const verifyToken = require("../middlewares/verifyToken")
const Blog = require('../models/Blog');
const upload = require("../middlewares/upload")


const {
  createBlog,
  getAllBlogs,
  getBlogById,
  updateBlog,
  deleteBlog
} = require('../controllers/blogController');

router.post('/', auth, createBlog);
router.get('/', getAllBlogs);
router.get('/:id', getBlogById);
router.put('/:id', auth, updateBlog);
router.delete('/:id', auth, deleteBlog);
router.get("/my-blogs", verifyToken, async (req, res) => {
  try {
    const userBlogs = await Blog.find({ author: req.user.id });
    res.status(200).json(userBlogs);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch user blogs", error });
  }
});

router.post('/', upload.single('coverImage'), async (req, res) => {
  try {
    const { title, content } = req.body;
    const coverImage = req.file ? `/uploads/${req.file.filename}` : "";

    const blog = new Blog({
      title,
      content,
      coverImage,
      author: req.userId, // set this using your auth middleware
    });

    await blog.save();
    res.status(201).json(blog);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to create blog" });
  }
});


module.exports = router;
