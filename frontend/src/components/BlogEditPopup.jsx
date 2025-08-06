import React, { useState } from 'react';
import PropTypes from 'prop-types';
import SlateEditor from './SlateEditor';
import blogService from '../services/blog.service';

const BlogEditPopup = ({ onClose, onBlogUpdateSuccess, blog }) => {
  const [title, setTitle] = useState(blog.title);
  const [content, setContent] = useState(blog.content);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const user = await blogService.updateBlog(blog.id, { title, content });

      localStorage.setItem('user', JSON.stringify(user));
      onBlogUpdateSuccess(user);
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-w-xs bg-white py-2 px-6 rounded-lg text-black">
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-gray-700">Title</label>
          <input
            type="text"
            className="w-full p-2 border border-gray-300 rounded mt-1"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Description</label>
          <SlateEditor value={content} onChange={setContent} />
        </div>
        <div className="flex justify-end gap-4">
          <button
            type="button"
            onClick={onClose}
            className="py-2 px-4 bg-gray-300 rounded hover:bg-gray-400"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="py-2 px-4 bg-gray-800 text-white rounded hover:bg-gray-900"
            disabled={loading}
          >
            Update
          </button>
        </div>
      </form>
    </div>
  );
};

BlogEditPopup.propTypes = {
  onClose: PropTypes.func.isRequired,
  onBlogUpdateSuccess: PropTypes.func.isRequired,
  blog: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    content: PropTypes.string.isRequired,
  }),
};

export default BlogEditPopup;
