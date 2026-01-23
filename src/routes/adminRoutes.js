const express = require('express')
const router = express.Router();

const {
    getAllUsers, createUser,
    updateUser, getUserActivityLogs,
    deleteUserById

} = require('../controllers/admin/adminController');

const { createUserSchemaSchemaValidator, updateUserSchemaValidator} = require('../middleware/requestValidation/adminValidator');
const {userIdParamsValidator} = require('../middleware/requestValidation/paramsValidator')
router.post('/user', createUserSchemaSchemaValidator,  createUser)
router.get('/user', getAllUsers);
router.patch('/user/:id',userIdParamsValidator, updateUserSchemaValidator, updateUser);
router.delete('/user/:id',userIdParamsValidator, deleteUserById);
router.get('/activityLogs/:id',userIdParamsValidator, getUserActivityLogs);

module.exports = router