const multer = require('multer');
const path = require('node:path');
const fs = require('node:fs');
const ValidationException = require('../exceptions/ValidationException');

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
            new ValidationException('Only image files are allowed'),
            false
        );
    }
    cb(null, true);
};

const importFileFilter = (req, file, cb) => {
    const allowedExtensions = ['.csv'];
    const allowedMimeTypes = [
        'text/csv',
        'application/csv'
    ];

    const ext = path.extname(file.originalname).toLowerCase();

    if (!allowedExtensions.includes(ext) || !allowedMimeTypes.includes(file.mimetype)) {
        return cb(
            new ValidationException('Only CSV files (.csv) are allowed'),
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
