const express = require('express');
const router = express.Router();
const upload = require('../middlewares/upload.middleware');
const convertController = require('../controllers/convert.controller');

router.post('/convert', upload.single('image'), convertController.convertSingle);
router.post('/convert/batch', upload.array('images', 50), convertController.convertBatch);

module.exports = router;
