const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, enum: ['AI', 'ML'], required: true },
  level: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], default: 'Beginner' },
  duration: { type: String, required: true },
  youtubeId: { type: String, required: true }, // e.g. 'aircAruvnKk'
  summary: { type: String, required: true },
  topicsCovered: [String],
}, { timestamps: true });

module.exports = mongoose.model('Course', courseSchema);