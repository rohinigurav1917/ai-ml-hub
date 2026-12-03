const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, enum: ['AI', 'ML'], required: true },
  difficulty: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], default: 'Beginner' },
  description: { type: String, required: true },
  techStack: [String],
  language: { type: String, default: 'python' },
  sourceCode: { type: String, required: true },
}, { timestamps: true });

module.exports = mongoose.model('Project', projectSchema);