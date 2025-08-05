import React, { useState, useEffect, useMemo } from 'react';
import blogService from '../services/blog.service';
import { Grid2x2, List, Plus } from 'lucide-react';
import PropTypes from 'prop-types';
import BlogCreatePopup from './BlogCreatePopup';
import MarkdownIt from 'markdown-it';

const Dashboard = ({ user, onBlogCreateSuccess }) => {
  const [blogs, setBlogs] = useState([]);
  const [view, setView] = useState('grid');
  const [isBlogCreateOpen, setBlogCreateOpen] = useState(false);

  // Initialize markdown-it parser
  const md = useMemo(() => new MarkdownIt(), []);

  useEffect(() => {
    async function fetchBlogs() {
      try {
        const data = await blogService.getBlogs();
        setBlogs(data);
      } catch (error) {
        console.error('Error fetching blogs:', error);
      }
    }

    fetchBlogs();
  }, []);

  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-start py-2 px-6 gap-4 items-center border-b border-gray-200">
        <div className="title text-gray-800 text-3xl font-light mr-auto">
          {isBlogCreateOpen ? 'Create Blog' : 'Blogs'}
        </div>
        {user && (
          <div className="add-blog relative group inline-block">
            <button
              onClick={() => setBlogCreateOpen(true)}
              className="py-2 px-4 bg-gray-800 text-white rounded hover:bg-gray-600"
            >
              <Plus />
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
                view === 'grid' ? 'bg-gray-200' : 'bg-gray-300'
              } rounded-s hover:bg-gray-400`}
            >
              <Grid2x2 />
            </button>
            <div className="absolute left-1/2 -translate-x-1/2 mt-2 hidden group-hover:block bg-black text-white text-sm whitespace-nowrap rounded px-2 py-1 z-10">
              Grid View
            </div>
          </div>
          <div className="relative group inline-block">
            <button
              onClick={() => setView('list')}
              className={`py-2 px-4 ${
                view === 'list' ? 'bg-gray-200' : 'bg-gray-300'
              } rounded-e hover:bg-gray-400`}
            >
              <List />
            </button>
            <div className="absolute left-1/2 -translate-x-1/2 mt-2 hidden group-hover:block bg-black text-white text-sm whitespace-nowrap rounded px-2 py-1 z-10">
              List View
            </div>
          </div>
        </div>
      </div>
      {!isBlogCreateOpen && (
        <div
          className={`grid gap-4 justify-start items-center ${
            view === 'grid' ? 'grid-cols-1 md:grid-cols-4' : 'grid-cols-1'
          }`}
        >
          {blogs.map((blog) => (
            <div key={blog._id} className="bg-white p-8 rounded-lg text-black">
              <h2 className="text-2xl font-bold mb-4">{blog.title}</h2>
              <div
                className="prose prose-sm max-w-none"
                dangerouslySetInnerHTML={{ __html: md.render(blog.content) }}
              />
            </div>
          ))}
        </div>
      )}
      {isBlogCreateOpen && (
        <BlogCreatePopup
          onClose={() => setBlogCreateOpen(false)}
          onBlogCreateSuccess={onBlogCreateSuccess}
        />
      )}
    </div>
  );
};

Dashboard.propTypes = {
  user: PropTypes.shape({
    name: PropTypes.string.isRequired,
  }),
  onBlogCreateSuccess: PropTypes.func.isRequired,
};

export default Dashboard;
