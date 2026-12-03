const express = require('express');
const TopicContent = require('../models/TopicContent');
const Tool = require('../models/Tool');
const Course = require('../models/Course');
const Project = require('../models/Project');

const router = express.Router();

router.get('/overview', async (req, res) => {
  const data = await TopicContent.findOne({ category: 'AI' });
  res.json(data);
});

router.get('/tools', async (req, res) => {
  const top10 = await Tool.find({ category: 'AI', isTop10: true }).sort({ rank: 1 });
  const allTools = await Tool.find({ category: 'AI' }).sort({ name: 1 });
  res.json({ top10, allTools });
});

router.get('/courses', async (req, res) => {
  const courses = await Course.find({ category: 'AI' });
  res.json(courses);
});

router.get('/projects', async (req, res) => {
  const projects = await Project.find({ category: 'AI' });
  res.json(projects);
});

module.exports = router;