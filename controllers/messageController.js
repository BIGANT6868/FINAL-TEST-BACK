const Message = require('../models/Message');

// 提交联系表单（公开）
const createMessage = async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ message: '请填写完整信息' });
  }

  const newMessage = await Message.create({ name, email, message });
  res.status(201).json(newMessage);
}

module.exports = { createMessage };
