const express = require("express");
const helloWorldRoute = require('./helloWorld')
const authRoutes = require("./authRoutes");
const contactRoutes = require('./contactRoutes')
const router = express.Router();
const {Auth} = require('../middleware/auth')
router.use('/', helloWorldRoute);

router.use('/auth', authRoutes);
router.use('/contact', Auth, contactRoutes)
module.exports = router