const mongoose = require('mongoose');

const toolSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, enum: ['AI', 'ML'], required: true },
  subCategory: { type: String, required: true },
  isTop10: { type: Boolean, default: false },
  rank: { type: Number, default: 99 },
  image: { type: String, required: true },
  description: { type: String, required: true },
  installCmd: { type: String, default: '' },
  docsUrl: { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('Tool', toolSchema);