const express = require('express')
const router = express.Router();
const {register, login, logout, refreshToken} = require('../controllers/auth/authController');
const authValidator = require('../middleware/requestValidation/authValidator')
const { Auth } = require('../middleware/auth');
const validateRefreshToken = require('../middleware/validateRefreshToken');

router.post('/register', authValidator.registrationSchemaValidator , register);
router.post('/login', authValidator.loginSchemaValidator ,login);
router.post('/logout', Auth, logout);
router.post('/refresh-token', validateRefreshToken, refreshToken);

module.exports = router;
