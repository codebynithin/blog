import React, { useState, useRef } from 'react';
import PropTypes from 'prop-types';
import SlateEditor from './SlateEditor';
import blogService from '../services/blog.service';
import uploadService from '../services/upload.service';
import { processImage } from '../utils/imageUtils';

const BlogFormPopup = ({ onClose, onSuccess, blog = null }) => {
  const isEditMode = !!blog;
  const [title, setTitle] = useState(isEditMode ? blog.title : '');
  const [content, setContent] = useState(isEditMode ? blog.content : '');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [bannerImage, setBannerImage] = useState(
    isEditMode && blog.banner ? blog.banner : null,
  );
  const [uploadProgress, setUploadProgress] = useState(false);
  const fileInputRef = useRef(null);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      setUploadProgress(true);
      setError('');

      const processedImages = await processImage(file);
      const uploadResult = await uploadService.uploadImage(
        processedImages.banner,
      );

      setBannerImage(uploadResult.banner);
      setUploadProgress(false);
    } catch (err) {
      setError('Failed to upload image: ' + err.message);
      setUploadProgress(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      let user;
      const blogData = { title, content };

      if (bannerImage) {
        blogData.banner = bannerImage;
      }

      if (isEditMode) {
        user = await blogService.updateBlog(blog.id, blogData);
      } else {
        user = await blogService.createBlog(blogData);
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
          <label className="block text-gray-700">Banner Image</label>
          <div className="mt-1 flex items-center">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
              ref={fileInputRef}
              disabled={uploadProgress}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current.click()}
              className="py-2 px-4 bg-gray-200 rounded hover:bg-gray-300 mr-2"
              disabled={uploadProgress || loading}
            >
              {uploadProgress ? 'Uploading...' : 'Choose Image'}
            </button>
            {bannerImage && (
              <div className="relative">
                <img
                  src={bannerImage}
                  alt="Banner preview"
                  className="h-16 w-auto rounded object-cover"
                />
                <button
                  type="button"
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center"
                  onClick={() => setBannerImage(null)}
                >
                  ×
                </button>
              </div>
            )}
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Recommended size: 1200×800 pixels. Image will be resized
            automatically.
          </p>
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
    banner: PropTypes.string,
  }),
};

export default BlogFormPopup;
