const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;

  // 检查请求头 Authorization 是否存在，并且以 Bearer 开头
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // 获取 token
      token = req.headers.authorization.split(' ')[1];

      // 验证 token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // 获取用户信息，排除密码
      req.user = await User.findById(decoded.id).select('-password');

      next(); // 放行，继续执行路由
    } catch (error) {
      console.error(error);
      res.status(401).json({ message: 'Token 无效，请重新登录' });
    }
  } else {
    res.status(401).json({ message: '没有授权，请提供 token' });
  }
};

module.exports = { protect };
