import React, { useState } from 'react';
import PropTypes from 'prop-types';
import SlateEditor from './SlateEditor';
import blogService from '../services/blog.service';

const BlogFormPopup = ({ onClose, onSuccess, blog = null }) => {
  const isEditMode = !!blog;
  const [title, setTitle] = useState(isEditMode ? blog.title : '');
  const [content, setContent] = useState(isEditMode ? blog.content : '');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      let user;

      if (isEditMode) {
        user = await blogService.updateBlog(blog.id, { title, content });
      } else {
        user = await blogService.createBlog({ title, content });
      }

      localStorage.setItem('user', JSON.stringify(user));
      onSuccess(user);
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
            {isEditMode ? 'Update' : 'Create'}
          </button>
        </div>
      </form>
    </div>
  );
};

BlogFormPopup.propTypes = {
  onClose: PropTypes.func.isRequired,
  onSuccess: PropTypes.func.isRequired,
  blog: PropTypes.shape({
    id: PropTypes.string,
    title: PropTypes.string,
    content: PropTypes.string,
  }),
};

export default BlogFormPopup;
