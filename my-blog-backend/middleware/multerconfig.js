
const multer = require("multer");
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

// Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = "uploads/";
    if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    // temporary name with 'temp-' prefix
    cb(null, "temp-" + Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// Compress image middleware
const compressImage = async (req, res, next) => {
  if (!req.file) return next();

  const tempPath = req.file.path; // temp file path
  const targetDir = "uploads/";
  if (!fs.existsSync(targetDir)) fs.mkdirSync(targetDir, { recursive: true });

  // create final filename
  const finalFilename = Date.now() + "-" + req.file.originalname.split(" ").join("-");
  const targetPath = path.join(targetDir, finalFilename);

  try {
    // read temp file, compress & save to new targetPath
    await sharp(tempPath)
      .resize({ width: 300 })   // resize width
      .jpeg({ quality: 80 })    // better quality
      .toFile(targetPath);

    // remove temp file
    fs.unlinkSync(tempPath);

    // update req.file info for controller
    req.file.filename = finalFilename;
    req.file.path = targetPath;

    next();
  } catch (err) {
    console.error("Error compressing image:", err);
    next(err);
  }
};

module.exports = { upload, compressImage };
