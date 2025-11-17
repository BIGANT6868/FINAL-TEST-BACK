const express = require('express');
const router = express.Router();
const { createMessage } = require('../controllers/messageController');

// 公共接口，不需要登录
router.post('/', createMessage);

module.exports = router;
