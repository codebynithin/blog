import React, { useState, useEffect, useMemo } from 'react';
import { Grid2x2, List, Plus, Pencil, Trash } from 'lucide-react';
import PropTypes from 'prop-types';
import MarkdownIt from 'markdown-it';
import blogService from '../services/blog.service';
import BlogCreatePopup from './BlogCreatePopup';
import BlogEditPopup from './BlogEditPopup';

const Dashboard = ({ user, onBlogCreateSuccess, onBlogUpdateSuccess }) => {
  const [blogs, setBlogs] = useState([]);
  const [blog, setBlog] = useState(null);
  const [view, setView] = useState('grid');
  const [error, setError] = useState('');
  const [isBlogCreateOpen, setBlogCreateOpen] = useState(false);
  const [isBlogEditOpen, setBlogEditOpen] = useState(false);
  const md = useMemo(() => new MarkdownIt(), []);

  const fetchBlogs = async () => {
    try {
      const data = await blogService.getBlogs();
      setBlogs(data);
    } catch (err) {
      setError(err.message);
    }
  };

  const deleteBlog = async (id) => {
    try {
      await blogService.deleteBlog(id);
      fetchBlogs();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleBlogCreateSuccess = (userData) => {
    fetchBlogs();

    if (onBlogCreateSuccess) {
      onBlogCreateSuccess(userData);
    }
  };

  const handleBlogUpdateSuccess = (userData) => {
    fetchBlogs();

    if (onBlogUpdateSuccess) {
      onBlogUpdateSuccess(userData);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <div className="flex flex-col gap-2">
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <div className="flex justify-start py-2 px-6 gap-4 items-center border-b border-gray-200">
        <div className="title text-gray-800 text-3xl font-light mr-auto">
          {isBlogCreateOpen
            ? 'Create Blog'
            : isBlogEditOpen
            ? 'Edit Blog'
            : 'Blogs'}
        </div>
        {user && (
          <div className="add-blog relative group inline-block">
            <button
              onClick={() => setBlogCreateOpen(true)}
              className="py-2 px-4 bg-gray-800 text-white rounded hover:bg-gray-600"
            >
              <Plus></Plus>
            </button>
            <div className="absolute left-1/2 -translate-x-1/2 mt-2 hidden group-hover:block bg-black text-white text-sm whitespace-nowrap rounded px-2 py-1 z-10">
              Add Blog
            </div>
          </div>
        )}
        <div className="layout">
          <div className="relative group inline-block">
            <button
              onClick={() => setView('grid')}
              className={`py-2 px-4 ${
                view === 'grid' ? 'bg-gray-100' : 'bg-gray-300'
              } rounded-s hover:bg-gray-400`}
            >
              <Grid2x2></Grid2x2>
            </button>
            <div className="absolute left-1/2 -translate-x-1/2 mt-2 hidden group-hover:block bg-black text-white text-sm whitespace-nowrap rounded px-2 py-1 z-10">
              Grid View
            </div>
          </div>
          <div className="relative group inline-block">
            <button
              onClick={() => setView('list')}
              className={`py-2 px-4 ${
                view === 'list' ? 'bg-gray-100' : 'bg-gray-300'
              } rounded-e hover:bg-gray-400`}
            >
              <List></List>
            </button>
            <div className="absolute left-1/2 -translate-x-1/2 mt-2 hidden group-hover:block bg-black text-white text-sm whitespace-nowrap rounded px-2 py-1 z-10">
              List View
            </div>
          </div>
        </div>
      </div>
      {!isBlogCreateOpen && !isBlogEditOpen && !blogs.length && (
        <p className="text-gray-500 text-center">No blogs found!</p>
      )}
      {isBlogCreateOpen && (
        <BlogCreatePopup
          onClose={() => setBlogCreateOpen(false)}
          onBlogCreateSuccess={handleBlogCreateSuccess}
        ></BlogCreatePopup>
      )}
      {isBlogEditOpen && (
        <BlogEditPopup
          onClose={() => setBlogEditOpen(false)}
          onBlogUpdateSuccess={handleBlogUpdateSuccess}
          blog={blog}
        ></BlogEditPopup>
      )}
      {!isBlogCreateOpen && !isBlogEditOpen && (
        <div
          className={`grid gap-4 justify-start items-center py-2 px-6 ${
            view === 'grid' ? 'grid-cols-1 md:grid-cols-4' : 'grid-cols-1'
          }`}
        >
          {blogs.map((blog) => (
            <div
              key={blog.id}
              className="blog-item w-full flex flex-col bg-white p-4 rounded-lg text-black relative border border-gray-200 transition cursor-pointer hover:shadow-md"
            >
              <h2 className="text-2xl font-bold mb-4">{blog.title}</h2>
              <div
                className="prose prose-sm max-w-none"
                dangerouslySetInnerHTML={{
                  __html: md.render(blog.content),
                }}
              />
              {user && (
                <span>
                  <span
                    className="icon absolute transition top-[0.5rem] right-[3rem] bg-gray-100 duration-300 p-2 rounded-full hover:bg-gray-800 hover:text-white group inline-block"
                    onClick={() => {
                      setBlog(blog);
                      setBlogEditOpen(true);
                    }}
                  >
                    <Pencil className="w-4 h-4"></Pencil>
                    <div className="absolute left-1/2 -translate-x-1/2 mt-2 hidden group-hover:block bg-black text-white text-sm whitespace-nowrap rounded px-2 py-1 z-10">
                      Edit Blog
                    </div>
                  </span>
                  <span
                    className="icon absolute transition top-[0.5rem] right-[0.5rem] bg-red-100 duration-300 p-2 rounded-full hover:bg-red-800 hover:text-white group inline-block"
                    onClick={() => {
                      deleteBlog(blog.id);
                    }}
                  >
                    <Trash className="w-4 h-4"></Trash>
                    <div className="absolute left-1/2 -translate-x-1/2 mt-2 hidden group-hover:block bg-black text-white text-sm whitespace-nowrap rounded px-2 py-1 z-10">
                      Delete Blog
                    </div>
                  </span>
                </span>
              )}
            </div>
          ))}
        </div>
      )}{' '}
    </div>
  );
};

Dashboard.propTypes = {
  user: PropTypes.shape({
    name: PropTypes.string.isRequired,
  }),
  onBlogCreateSuccess: PropTypes.func.isRequired,
  onBlogUpdateSuccess: PropTypes.func.isRequired,
};

export default Dashboard;
