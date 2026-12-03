const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Tool = require('../models/Tool');
const Course = require('../models/Course');
const Project = require('../models/Project');

const router = express.Router();

const verifyAdmin = async (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Unauthorized' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user || user.role !== 'admin') {
      return res.status(403).json({ message: 'Admin access required' });
    }
    req.user = user;
    next();
  } catch {
    res.status(400).json({ message: 'Invalid token' });
  }
};

// Add Tool / Course / Project
router.post('/tools', verifyAdmin, async (req, res) => {
  const created = await Tool.create(req.body);
  res.status(201).json(created);
});

router.delete('/tools/:id', verifyAdmin, async (req, res) => {
  await Tool.findByIdAndDelete(req.params.id);
  res.json({ message: 'Tool deleted' });
});

router.post('/courses', verifyAdmin, async (req, res) => {
  const created = await Course.create(req.body);
  res.status(201).json(created);
});

router.delete('/courses/:id', verifyAdmin, async (req, res) => {
  await Course.findByIdAndDelete(req.params.id);
  res.json({ message: 'Course deleted' });
});

router.post('/projects', verifyAdmin, async (req, res) => {
  const created = await Project.create(req.body);
  res.status(201).json(created);
});

router.delete('/projects/:id', verifyAdmin, async (req, res) => {
  await Project.findByIdAndDelete(req.params.id);
  res.json({ message: 'Project deleted' });
});

module.exports = router;