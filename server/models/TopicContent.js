const mongoose = require('mongoose');

const topicContentSchema = new mongoose.Schema({
  category: { type: String, enum: ['AI', 'ML'], required: true, unique: true },
  introduction: { type: String, required: true },
  benefits: [String],
  futureScope: [String],
  recentImprovements: [String],
  advantages: [String],
  disadvantages: [String],
  evolution: [
    {
      era: String,
      title: String,
      description: String,
    }
  ],
}, { timestamps: true });

module.exports = mongoose.model('TopicContent', topicContentSchema);