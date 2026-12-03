const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Comment = require('../models/Comment');

const router = express.Router();

const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Access denied. Please login.' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(400).json({ message: 'Invalid token' });
  }
};

const updateStreak = (user) => {
  const today = new Date().toISOString().slice(0, 10);
  if (user.lastActiveDate === today) return;
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  user.streakCount = user.lastActiveDate === yesterday ? (user.streakCount || 1) + 1 : 1;
  user.lastActiveDate = today;
};

// Register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: 'Email already registered' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword, xp: 20 });
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role, xp: user.xp }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

    updateStreak(user);
    await user.save();

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role, xp: user.xp || 20 }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get Full Profile
router.get('/profile', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .select('-password')
      .populate('completedCourses')
      .populate('bookmarkedProjects');
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Toggle Completed Course (+50 XP)
router.post('/toggle-course/:courseId', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const { courseId } = req.params;
    const idx = user.completedCourses.indexOf(courseId);
    if (idx === -1) {
      user.completedCourses.push(courseId);
      user.xp = (user.xp || 0) + 50;
    } else {
      user.completedCourses.splice(idx, 1);
      user.xp = Math.max(0, (user.xp || 0) - 50);
    }
    updateStreak(user);
    await user.save();
    res.json({ completedCourses: user.completedCourses, xp: user.xp });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Toggle Bookmarked Project (+20 XP)
router.post('/toggle-project/:projectId', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const { projectId } = req.params;
    const idx = user.bookmarkedProjects.indexOf(projectId);
    if (idx === -1) {
      user.bookmarkedProjects.push(projectId);
      user.xp = (user.xp || 0) + 20;
    } else {
      user.bookmarkedProjects.splice(idx, 1);
      user.xp = Math.max(0, (user.xp || 0) - 20);
    }
    updateStreak(user);
    await user.save();
    res.json({ bookmarkedProjects: user.bookmarkedProjects, xp: user.xp });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Complete Interactive Exercise (+25 XP)
router.post('/complete-exercise', verifyToken, async (req, res) => {
  try {
    const { exerciseId } = req.body;
    const user = await User.findById(req.user.id);
    if (!user.completedExercises.includes(exerciseId)) {
      user.completedExercises.push(exerciseId);
      user.xp = (user.xp || 0) + 25;
      updateStreak(user);
      await user.save();
    }
    res.json({ completedExercises: user.completedExercises, xp: user.xp });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Save Personal Study Note
router.post('/save-note/:courseId', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const { courseId } = req.params;
    const { note } = req.body;
    const existing = user.courseNotes.find((n) => n.courseId.toString() === courseId);
    if (existing) {
      existing.note = note;
      existing.updatedAt = new Date();
    } else {
      user.courseNotes.push({ courseId, note });
    }
    updateStreak(user);
    await user.save();
    res.json({ courseNotes: user.courseNotes });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Claim Quiz Certificate (+100 XP)
router.post('/claim-certificate', verifyToken, async (req, res) => {
  try {
    const { track, score } = req.body;
    if (score < 80) return res.status(400).json({ message: 'Score at least 80% to earn a certificate.' });

    const user = await User.findById(req.user.id);
    const existing = user.certificates.find((c) => c.track === track);
    if (existing) {
      if (score > existing.score) existing.score = score;
    } else {
      const certificateId = `AIML-${track}-${Date.now().toString(36).toUpperCase()}`;
      user.certificates.push({ track, score, certificateId });
      user.xp = (user.xp || 0) + 100;
    }
    updateStreak(user);
    await user.save();
    res.json({ certificates: user.certificates, xp: user.xp });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Public Certificate Verification Endpoint
router.get('/verify/:certificateId', async (req, res) => {
  try {
    const { certificateId } = req.params;
    const user = await User.findOne({ 'certificates.certificateId': certificateId }).select('name certificates');
    if (!user) return res.status(404).json({ valid: false, message: 'Certificate ID not found.' });

    const cert = user.certificates.find((c) => c.certificateId === certificateId);
    res.json({
      valid: true,
      holderName: user.name,
      track: cert.track,
      score: cert.score,
      certificateId: cert.certificateId,
      issuedAt: cert.issuedAt,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Global XP Leaderboard
router.get('/leaderboard', async (req, res) => {
  try {
    const leaders = await User.find()
      .select('name xp streakCount completedCourses certificates')
      .sort({ xp: -1 })
      .limit(20);
    res.json(leaders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Lesson Discussion Comments (GET & POST)
router.get('/comments/:courseId', async (req, res) => {
  try {
    const comments = await Comment.find({ courseId: req.params.courseId }).sort({ createdAt: -1 });
    res.json(comments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/comments/:courseId', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const comment = await Comment.create({
      courseId: req.params.courseId,
      userId: user._id,
      userName: user.name,
      text: req.body.text,
    });
    res.status(201).json(comment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;