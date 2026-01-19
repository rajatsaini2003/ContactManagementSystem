const multer = require('multer');
const path = require('node:path');
const fs = require('node:fs');
const AppError = require('../exceptions/AppError');
const { StatusCodes } = require('http-status-codes');

const ensureDir = (dirPath) => {
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
    }
};

ensureDir('uploads/avatars');
ensureDir('uploads/imports');

const avatarStorage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/avatars');
    },
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname).toLowerCase();
        cb(null, `avatar_${Date.now()}_${Math.round(Math.random() * 1e9)}${ext}`);
    }
});

const importStorage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/imports');
    },
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname).toLowerCase();
        cb(null, `import_${Date.now()}_${Math.round(Math.random() * 1e9)}${ext}`);
    }
});

const imageFileFilter = (req, file, cb) => {
    if (!file.mimetype.startsWith('image/')) {
        return cb(
            new AppError('Only image files are allowed', StatusCodes.BAD_REQUEST),
            false
        );
    }
    cb(null, true);
};

const importFileFilter = (req, file, cb) => {
    const allowedExtensions = ['.csv', '.xls', '.xlsx'];
    const allowedMimeTypes = [
        'text/csv',
        'application/csv',
        'application/vnd.ms-excel',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    ];

    const ext = path.extname(file.originalname).toLowerCase();

    if (!allowedExtensions.includes(ext) || !allowedMimeTypes.includes(file.mimetype)) {
        return cb(
            new AppError(
                'Only CSV or Excel files (.csv, .xls, .xlsx) are allowed',
                StatusCodes.BAD_REQUEST
            ),
            false
        );
    }

    cb(null, true);
};

const avatarUpload = multer({
    storage: avatarStorage,
    fileFilter: imageFileFilter,
    limits: {
        fileSize: 2 * 1024 * 1024 // 2 MB
    }
});

const importFileUpload = multer({
    storage: importStorage,
    fileFilter: importFileFilter,
    limits: {
        fileSize: 10 * 1024 * 1024 // 10 MB
    }
});

module.exports = {
    avatarUpload,
    importFileUpload
};
