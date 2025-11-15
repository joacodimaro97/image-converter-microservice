const sharp = require('sharp');

const allowed = require('../utils/allowedFormats');

function getSharpFormat(format) {
  const f = format.toLowerCase();
  if (!allowed.includes(f)) throw new Error('Formato no soportado: ' + format);
  return f;
}

exports.getContentType = (format) => {
  const map = {
    png: 'image/png',
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
    webp: 'image/webp',
    avif: 'image/avif',
    tiff: 'image/tiff',
    heif: 'image/heif',
    pdf: 'application/pdf'
  };
  return map[format] || 'application/octet-stream';
};

exports.convert = async (buffer, options = {}) => {
  const format = getSharpFormat(options.format || 'png');
  let pipeline = sharp(buffer, { failOnError: false });

  if (options.width) pipeline = pipeline.resize({ width: options.width, withoutEnlargement: true });
  if (options.rotate) pipeline = pipeline.rotate();

  const quality = options.quality ? Math.max(1, Math.min(100, options.quality)) : undefined;

  switch (format) {
    case 'png':
      return pipeline.png({ quality }).toBuffer();
    case 'jpg':
    case 'jpeg':
      return pipeline.jpeg({ quality }).toBuffer();
    case 'webp':
      return pipeline.webp({ quality }).toBuffer();
    case 'avif':
      return pipeline.avif({ quality }).toBuffer();
    case 'tiff':
      return pipeline.tiff().toBuffer();
    case 'heif':
      return pipeline.heif({ quality }).toBuffer();
    case 'pdf':
      // convert to PDF by embedding image in single-page PDF
      return pipeline.pdf().toBuffer();
    default:
      throw new Error('Formato no manejado: ' + format);
  }
};
