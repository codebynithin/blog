import { apiFetch } from './http';

/**
 * Upload an image to the server
 * @param {File} imageFile - The image file to upload
 * @returns {Promise<Object>} - The uploaded image URLs
 */
async function uploadImage(imageFile) {
  const formData = new FormData();

  formData.append('image', imageFile);

  const response = await apiFetch('upload', {
    method: 'POST',
    body: formData,
  });
  const res = await response.json();

  if (!response.ok) {
    throw new Error(res.message || 'Failed to upload image');
  }

  return res;
}

const uploadService = {
  uploadImage,
};

export default uploadService;
