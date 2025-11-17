// controllers/userController.js
const User = require('../models/User');
const jwt = require('jsonwebtoken');

// 生成 JWT token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
}

// 注册用户
const registerUser = async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ message: '请填写所有字段' });
  }

  // 检查用户是否已存在
  const userExists = await User.findOne({ email });
  if (userExists) {
    return res.status(400).json({ message: '用户已存在' });
  }

  // 创建用户
  const user = await User.create({
    username,
    email,
    password
  });

  if (user) {
    res.status(201).json({
      _id: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
      token: generateToken(user._id)
    });
  } else {
    res.status(400).json({ message: '无效的用户数据' });
  }
}

module.exports = { registerUser };

// 登录用户
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  // 检查用户是否存在
  const user = await User.findOne({ email });

  if (user && (await user.matchPassword(password))) {
    res.json({
      _id: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
      token: jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '30d' })
    });
  } else {
    res.status(401).json({ message: '邮箱或密码错误' });
  }
}

module.exports = { registerUser, loginUser };
