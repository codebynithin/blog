import React, { useState } from 'react';
import PropTypes from 'prop-types';
import authService from '../services/auth.service';
import SlateEditor from './SlateEditor';

const BlogCreatePopup = ({ onClose, onBlogCreateSuccess }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Description is already HTML from our editor
      const user = await authService.auth(title, description);

      localStorage.setItem('user', JSON.stringify(user));
      onBlogCreateSuccess(user);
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
          {/* <input
              type="text"
              className="w-full p-2 border border-gray-300 rounded mt-1"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            /> */}
          <SlateEditor value={description} onChange={setDescription} />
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
            className="py-2 px-4 bg-blue-500 text-white rounded hover:bg-blue-600"
            disabled={loading}
          >
            Create
          </button>
        </div>
      </form>
    </div>
  );
};

BlogCreatePopup.propTypes = {
  onClose: PropTypes.func.isRequired,
  onBlogCreateSuccess: PropTypes.func.isRequired,
};

export default BlogCreatePopup;
