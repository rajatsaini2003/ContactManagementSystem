const express = require("express");
const helloWorldRoute = require('./helloWorld')
const authRoutes = require("./authRoutes");
const contactRoutes = require('./contactRoutes');
const adminRoutes = require('./adminRoutes');
const categoryRoutes = require('./categoryRoutes');
const router = express.Router();
const {Auth, AdminAuth} = require('../middleware/auth');
const { authLimiter, apiLimiter } = require("../middleware/rateLimiter");

router.use('/', helloWorldRoute);

router.use('/auth', authLimiter, authRoutes);
router.use('/contact', apiLimiter, Auth, contactRoutes);
router.use('/admin', apiLimiter,  AdminAuth, adminRoutes);
router.use('/category', apiLimiter, Auth, categoryRoutes);
module.exports = router