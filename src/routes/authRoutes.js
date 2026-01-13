const express = require('express')
const router = express.Router();
const {register, login} = require('../controllers/auth/authController');
const authValidator = require('../middleware/requestValidation/authValidator')

router.post('/register', authValidator.registrationSchemaValidator , register);
router.post('/login', authValidator.loginSchemaValidator ,login);
/*
router.post('/logout', logout);
router.post('/refresh-token', refreshToken)
*/

module.exports = router;
