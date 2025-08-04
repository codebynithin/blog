import React, { useState, useEffect } from 'react';
import blogService from '../services/blog.service';
import { Grid2x2, List, Plus } from 'lucide-react';

const Dashboard = () => {
  const [blogs, setBlogs] = useState([]);
  const [view, setView] = useState('grid');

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
    <div className="flex flex-col gap-4">
      <div className="flex justify-start p-4 gap-4 items-center border-b border-gray-200">
        <div className="title text-gray-800 text-3xl font-light mr-auto">
          Blogs
        </div>
        <div className="add-blog">
          <button className="py-2 px-4 bg-gray-800 text-white rounded hover:bg-gray-600">
            <Plus />
          </button>
        </div>
        <div className="layout">
          <button
            onClick={() => setView('grid')}
            className={`py-2 px-4 ${
              view === 'grid' ? 'bg-gray-200' : 'bg-gray-300'
            } rounded-s hover:bg-gray-400`}
          >
            <Grid2x2 />
          </button>
          <button
            onClick={() => setView('list')}
            className={`py-2 px-4 ${
              view === 'list' ? 'bg-gray-200' : 'bg-gray-300'
            } rounded-e hover:bg-gray-400`}
          >
            <List />
          </button>
        </div>
      </div>
      <div
        className={`grid gap-4 justify-start items-center ${
          view === 'grid' ? 'grid-cols-1 md:grid-cols-4' : 'grid-cols-1'
        }`}
      >
        {blogs.map((blog) => (
          <div key={blog._id} className="bg-white p-8 rounded-lg text-black">
            <h2 className="text-2xl font-bold mb-4">{blog.title}</h2>
            <p className="text-gray-600">{blog.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
