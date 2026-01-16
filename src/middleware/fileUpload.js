const multer = require('multer');
const path = require('node:path');
const AppError = require('../exceptions/AppError');
const { StatusCodes } = require('http-status-codes');

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname);
        cb(null, `${Date.now()}${ext}`);
    }
});

const fileFilter = (req, file, cb) => {
    if (!file.mimetype.startsWith('image/')) {
        return cb(
            new AppError('Only image files are allowed',StatusCodes.BAD_REQUEST),
            false
        );
    }
    cb(null, true);
};

const avatarUpload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 2 * 1024 * 1024 // 10MB
    }
});

module.exports = avatarUpload;
