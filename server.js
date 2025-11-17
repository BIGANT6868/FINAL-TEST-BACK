const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

dotenv.config();
connectDB();

const app = express();

// 中间件
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));

// 路由引入
const userRoutes = require('./routes/userRoutes');
const blogRoutes = require('./routes/blogRoutes');
const commentRoutes = require('./routes/commentRoutes');
const projectRoutes = require('./routes/projectRoutes');
const messageRoutes = require('./routes/messageRoutes');

// 路由挂载
app.use('/api/users', userRoutes);
app.use('/api/blog', blogRoutes);
app.use('/api/blog/:postId/comments', commentRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/contact', messageRoutes);

// 测试接口
app.get('/', (req, res) => {
  res.send('BIG ANT 后端 API 正常运行');
});

// 全局错误处理中间件
const { notFound, errorHandler } = require('./middleware/errorMiddleware');
app.use(notFound);
app.use(errorHandler);

// 启动服务器
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
