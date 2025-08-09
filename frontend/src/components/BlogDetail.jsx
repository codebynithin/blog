import React, { useState, useEffect, useMemo } from 'react';
import PropTypes from 'prop-types';
import { useParams } from 'react-router-dom';
import MarkdownIt from 'markdown-it';
import blogService from '../services/blog.service';
import BackToBlogs from './BackToBlogs';
import { Pencil, Trash } from 'lucide-react';

const formatDate = (dateString) => {
  const date = new Date(dateString);
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const year = date.getFullYear();
  const minutes = date.getMinutes().toString().padStart(2, '0');
  let hours = date.getHours();

  hours = hours % 12;
  hours = hours ? hours : 12;

  const ampm = hours >= 12 ? 'PM' : 'AM';
  const timeStr = `${hours}:${minutes} ${ampm}`;

  return `${day}/${month}/${year} ${timeStr}`;
};

const BlogDetail = ({ user }) => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const md = useMemo(() => new MarkdownIt(), []);
  const deleteBlog = async (id) => {
    try {
      await blogService.deleteBlog(id);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setLoading(true);
        const data = await blogService.getBlogById(id);
        setBlog(data);
      } catch (err) {
        setError(err.message || 'Failed to fetch blog');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchBlog();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="flex flex-col gap-2 p-4">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/3 mb-6"></div>
          <div className="h-4 bg-gray-200 rounded mb-2 w-full"></div>
          <div className="h-4 bg-gray-200 rounded mb-2 w-full"></div>
          <div className="h-4 bg-gray-200 rounded mb-2 w-5/6"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col gap-2 p-4">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          <p>{error}</p>
          <BackToBlogs variant="error" />
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="flex flex-col gap-2 p-4">
        <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded">
          <p>Blog not found</p>
          <BackToBlogs variant="warning" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2 p-4">
      <div className="flex items-center">
        <BackToBlogs />
        {user && (
          <span className="h-8 ml-auto relative flex gap-2">
            <span
              className="icon relative transition bg-gray-100 duration-300 p-2 rounded-full hover:bg-gray-800 hover:text-white group inline-block"
              onClick={() => {
                setBlog(blog);
              }}
            >
              <Pencil className="w-4 h-4"></Pencil>
              <div className="absolute left-0 top-1/2 -translate-x-full -translate-y-1/2 -ml-2 hidden group-hover:block bg-black text-white text-sm whitespace-nowrap rounded px-2 py-1 z-10">
                Edit Blog
              </div>
            </span>
            <span
              className="icon relative transition bg-red-100 duration-300 p-2 rounded-full hover:bg-red-800 hover:text-white group inline-block"
              onClick={() => {
                deleteBlog(blog.id);
              }}
            >
              <Trash className="w-4 h-4"></Trash>
              <div className="absolute left-0 top-1/2 -translate-x-full -translate-y-1/2 -ml-2 hidden group-hover:block bg-black text-white text-sm whitespace-nowrap rounded px-2 py-1 z-10">
                Delete Blog
              </div>
            </span>
          </span>
        )}
      </div>

      <article className="bg-white p-6 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold mb-6">{blog.title}</h1>

        {blog.banner && (
          <div className="mb-6">
            <img
              src={blog.banner}
              alt="Blog banner"
              className="w-full h-auto rounded-lg object-cover max-h-[400px]"
            />
          </div>
        )}

        <div
          className="prose prose-lg max-w-none"
          dangerouslySetInnerHTML={{
            __html: md.render(blog.content),
          }}
        />
        <div className="mt-6 text-sm text-gray-500">
          <p>Author: {blog.author?.name}</p>
          <p>Published: {formatDate(blog.createdAt)}</p>
          {blog.createdAt !== blog.updatedAt && (
            <p>Updated: {formatDate(blog.updatedAt)}</p>
          )}
        </div>
      </article>
    </div>
  );
};

BlogDetail.propTypes = {
  user: PropTypes.shape({
    id: PropTypes.string,
    name: PropTypes.string,
  }),
};

export default BlogDetail;
