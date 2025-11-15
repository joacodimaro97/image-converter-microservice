const allowedMimes = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/tiff',
  'image/heif',
  'image/avif',
  'image/svg+xml',
  'application/pdf'
];

module.exports = function (req, file, cb) {
  if (allowedMimes.includes(file.mimetype)) cb(null, true);
  else cb(new Error('Tipo de archivo no soportado: ' + file.mimetype));
};
