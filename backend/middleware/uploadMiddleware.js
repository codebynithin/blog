const multer = require('multer');
const path = require('path');
const fs = require('fs');
const sharp = require('sharp');

const uploadsDir = path.join(__dirname, '../uploads');
const bannerDir = path.join(uploadsDir, 'banners');
const thumbnailDir = path.join(uploadsDir, 'thumbnails');

[uploadsDir, bannerDir, thumbnailDir].forEach((dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadsDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, 'image-' + uniqueSuffix + ext);
  },
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Not an image! Please upload only images.'), false);
  }
};

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
  fileFilter: fileFilter,
});

const processImages = async (req, res, next) => {
  try {
    if (!req.file) {
      return next();
    }

    const filename = req.file.filename;
    const filePath = req.file.path;
    const fileExt = path.extname(filename);
    const fileNameWithoutExt = path.basename(filename, fileExt);
    const bannerFilename = `${fileNameWithoutExt}-banner${fileExt}`;
    const bannerPath = path.join(bannerDir, bannerFilename);

    await sharp(filePath)
      .resize({ width: 1200, withoutEnlargement: true })
      .toFile(bannerPath);

    const thumbnailFilename = `${fileNameWithoutExt}-thumbnail${fileExt}`;
    const thumbnailPath = path.join(thumbnailDir, thumbnailFilename);

    await sharp(filePath)
      .resize(200, 200, { fit: 'cover' })
      .toFile(thumbnailPath);

    req.processedImages = {
      original: `/uploads/${filename}`,
      banner: `/uploads/banners/${bannerFilename}`,
      thumbnail: `/uploads/thumbnails/${thumbnailFilename}`,
    };

    next();
  } catch (error) {
    next(error);
  }
};

module.exports = {
  upload,
  processImages,
};
