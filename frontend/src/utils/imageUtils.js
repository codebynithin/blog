import { readAndCompressImage } from 'browser-image-resizer';

const bannerConfig = {
  quality: 0.8,
  maxWidth: 1200,
  maxHeight: 800,
  autoRotate: true,
  debug: false,
};

const thumbnailConfig = {
  quality: 0.7,
  maxWidth: 200,
  maxHeight: 200,
  autoRotate: true,
  debug: false,
};

/**
 * Process an image file to create banner and thumbnail versions
 * @param {File} file - The original image file
 * @returns {Promise<{original: File, banner: Blob, thumbnail: Blob}>} - Processed images
 */
export const processImage = async (file) => {
  try {
    // Create banner version
    const bannerBlob = await readAndCompressImage(file, bannerConfig);
    const bannerFile = new File([bannerBlob], file.name, {
      type: file.type,
    });

    // Create thumbnail version
    const thumbnailBlob = await readAndCompressImage(file, thumbnailConfig);
    const thumbnailFile = new File([thumbnailBlob], file.name, {
      type: file.type,
    });

    return {
      original: file,
      banner: bannerFile,
      thumbnail: thumbnailFile,
    };
  } catch (error) {
    console.error('Error processing image:', error);
    throw new Error('Failed to process image');
  }
};
