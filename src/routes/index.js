const express = require("express");
const helloWorldRoute = require('./helloWorld')
const authRoutes = require("./authRoutes");
const contactRoutes = require('./contactRoutes');
const adminRoutes = require('./adminRoutes');
const categoryRoutes = require('./categoryRoutes');
const router = express.Router();
const {Auth, AdminAuth} = require('../middleware/auth');

router.use('/', helloWorldRoute);

router.use('/auth', authRoutes);
router.use('/contact', Auth, contactRoutes);
router.use('/admin', AdminAuth, adminRoutes);
router.use('/category', Auth, categoryRoutes);
module.exports = router