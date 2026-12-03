const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  xp: { type: Number, default: 20 },
  completedExercises: [{ type: String }],
  completedCourses: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Course' }],
  bookmarkedProjects: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Project' }],
  courseNotes: [
    {
      courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' },
      note: { type: String, default: '' },
      updatedAt: { type: Date, default: Date.now },
    }
  ],
  certificates: [
    {
      track: { type: String, enum: ['AI', 'ML'] },
      score: Number,
      certificateId: String,
      issuedAt: { type: Date, default: Date.now },
    }
  ],
  streakCount: { type: Number, default: 1 },
  lastActiveDate: { type: String, default: () => new Date().toISOString().slice(0, 10) },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);