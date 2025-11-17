const Project = require('../models/Project');

// 获取所有项目
const getProjects = async (req, res) => {
  const projects = await Project.find().populate('author', 'username email');
  res.json(projects);
}

// 获取单个项目
const getProjectById = async (req, res) => {
  const project = await Project.findById(req.params.id).populate('author', 'username email');
  if (!project) return res.status(404).json({ message: '项目不存在' });
  res.json(project);
}

// 创建项目（登录用户）
const createProject = async (req, res) => {
  const { title, description, link, imageUrl } = req.body;

  const project = await Project.create({
    title,
    description,
    link,
    imageUrl,
    author: req.user._id
  });

  res.status(201).json(project);
}

// 更新项目（登录用户）
const updateProject = async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ message: '项目不存在' });

  // 只有作者或管理员可以修改
  if (project.author.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: '没有权限修改' });
  }

  project.title = req.body.title || project.title;
  project.description = req.body.description || project.description;
  project.link = req.body.link || project.link;
  project.imageUrl = req.body.imageUrl || project.imageUrl;

  const updatedProject = await project.save();
  res.json(updatedProject);
}

// 删除项目（登录用户）
const deleteProject = async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ message: '项目不存在' });

  if (project.author.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: '没有权限删除' });
  }

  await project.remove();
  res.json({ message: '项目已删除' });
}

module.exports = { getProjects, getProjectById, createProject, updateProject, deleteProject };
