const express = require('express');
const { upload, processImages } = require('../middleware/uploadMiddleware');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

/**
 * @swagger
 * /api/v1/upload:
 *   post:
 *     summary: Upload an image
 *     tags: [Upload]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               image:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Image uploaded successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 original:
 *                   type: string
 *                 banner:
 *                   type: string
 *                 thumbnail:
 *                   type: string
 *       400:
 *         description: No image uploaded
 *       500:
 *         description: Server error
 */
router.post('/', protect, upload.single('image'), processImages, (req, res) => {
  try {
    if (!req.processedImages) {
      return res.status(400).json({ message: 'No image uploaded' });
    }

    res.status(200).json(req.processedImages);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
