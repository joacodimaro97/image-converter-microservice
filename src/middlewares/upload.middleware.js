const multer = require('multer');
const fileFilter = require('../utils/fileValidator');

const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: parseInt(process.env.MAX_FILE_SIZE || '10485760') }, // 10MB default
  fileFilter
});

module.exports = upload;
