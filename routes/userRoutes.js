const express = require('express');
const router = express.Router();
const { registerUser, loginUser } = require('../controllers/userController'); // ✅ 同时引入 registerUser 和 loginUser

// 注册接口
router.post('/register', registerUser);

// 登录接口
router.post('/login', loginUser);

module.exports = router;
