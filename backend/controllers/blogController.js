const Blog = require('../models/Blog');

const createBlog = async (req, res) => {
  const { title, content, author } = req.body;

  try {
    const blog = await Blog.create({ title, content, author });

    res.status(201).json(blog);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find();

    if (blogs) {
      return res.status(200).json(blogs);
    }

    res.status(404).json({ message: 'No blogs found' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getBlog = async (req, res) => {
  const { id } = req.params;

  try {
    const blog = await Blog.findById(id);

    if (blog) {
      return res.status(200).json(blog);
    }

    res.status(404).json({ message: 'Blog not found' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const updateBlog = async (req, res) => {
  const { id } = req.params;
  const { title, content, author } = req.body;

  try {
    const blog = await Blog.findByIdAndUpdate(
      id,
      { title, content, author },
      { new: true },
    );

    if (blog) {
      return res.status(200).json(blog);
    }

    res.status(404).json({ message: 'Blog not found' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const deleteBlog = async (req, res) => {
  const { id } = req.params;

  try {
    const blog = await Blog.findByIdAndDelete(id);

    if (blog) {
      return res.status(200).json(blog);
    }

    res.status(404).json({ message: 'Blog not found' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { createBlog, getBlogs, getBlog, updateBlog, deleteBlog };
