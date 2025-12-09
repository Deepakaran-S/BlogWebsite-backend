const Blog = require('../models/Blog');

exports.createBlog = async (req, res) => {
  try {
    const blog = await Blog.create({ ...req.body, author: req.user });
    res.status(201).json(blog);
  } catch (err) {
    res.status(500).json({ msg: "Failed to create blog" });
  }
};

exports.getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find().populate('author', 'username').sort({ createdAt: -1 });
    res.json(blogs);
  } catch (err) {
    res.status(500).json({ msg: "Failed to get blogs" });
  }
};

exports.getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id).populate('author', 'username');
    if (!blog) return res.status(404).json({ msg: "Blog not found" });
    res.json(blog);
  } catch (err) {
    res.status(500).json({ msg: "Error fetching blog" });
  }
};

exports.updateBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ msg: "Blog not found" });
    if (blog.author.toString() !== req.user) return res.status(403).json({ msg: "Not authorized" });

    blog.title = req.body.title;
    blog.content = req.body.content;
    await blog.save();

    res.json(blog);
  } catch (err) {
    res.status(500).json({ msg: "Error updating blog" });
  }
};

exports.deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ msg: "Blog not found" });
    if (blog.author.toString() !== req.user) return res.status(403).json({ msg: "Not authorized" });

    await blog.deleteOne();
    res.json({ msg: "Blog deleted" });
  } catch (err) {
    res.status(500).json({ msg: "Error deleting blog" });
  }
};
