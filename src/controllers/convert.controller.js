const converter = require('../services/converter.service');
const archiver = require('archiver');

exports.convertSingle = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded (field "image")' });

    const { format = 'png', width, quality } = req.query;
    const buffer = req.file.buffer;

    const out = await converter.convert(buffer, { format, width: width ? parseInt(width) : undefined, quality: quality ? parseInt(quality) : undefined });

    // content type for some formats
    const contentType = converter.getContentType(format);
    res.set('Content-Type', contentType);
    res.set('Content-Disposition', `attachment; filename="${req.file.originalname.split('.')[0]}.${format}"`);
    res.send(out);
  } catch (err) {
    next(err);
  }
};

exports.convertBatch = async (req, res, next) => {
  try {
    if (!req.files || req.files.length === 0) return res.status(400).json({ error: 'No files uploaded (field "images")' });

    const { format = 'png', width, quality } = req.query;

    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', 'attachment; filename=converted.zip');

    const archive = archiver('zip', { zlib: { level: 9 } });
    archive.on('error', err => { throw err; });
    archive.pipe(res);

    for (const file of req.files) {
      const out = await converter.convert(file.buffer, { format, width: width ? parseInt(width) : undefined, quality: quality ? parseInt(quality) : undefined });
      const filename = `${file.originalname.split('.').slice(0, -1).join('.')}.${format}`;
      archive.append(out, { name: filename });
    }

    await archive.finalize();
  } catch (err) {
    next(err);
  }
};
