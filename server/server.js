const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const aiRoutes = require('./routes/aiRoutes');
const mlRoutes = require('./routes/mlRoutes');
const adminRoutes = require('./routes/adminRoutes');

const Tool = require('./models/Tool');
const Course = require('./models/Course');
const Project = require('./models/Project');

const app = express();

const allowedOrigins = [
  'http://localhost:5173',
  process.env.CLIENT_URL?.replace(/\/$/, ''),
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin.replace(/\/$/, ''))) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
  })
);
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected to ai_ml_hub'))
  .catch((err) => console.error('MongoDB Connection Error:', err));

app.use('/api/auth', authRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/ml', mlRoutes);
app.use('/api/admin', adminRoutes);

// Global Search Endpoint
app.get('/api/search', async (req, res) => {
  try {
    const q = (req.query.q || '').trim();
    if (!q) return res.json({ tools: [], courses: [], projects: [] });

    const regex = new RegExp(q, 'i');
    const [tools, courses, projects] = await Promise.all([
      Tool.find({ $or: [{ name: regex }, { subCategory: regex }, { description: regex }] }).limit(5),
      Course.find({ $or: [{ title: regex }, { summary: regex }] }).limit(5),
      Project.find({ $or: [{ title: regex }, { description: regex }, { techStack: regex }] }).limit(5),
    ]);

    res.json({ tools, courses, projects });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// AI Study Tutor Endpoint (Gemini API + Built-in Fallback)
app.post('/api/tutor', async (req, res) => {
  const { prompt } = req.body;
  if (!prompt) return res.status(400).json({ reply: 'Please enter a question.' });

  try {
    if (process.env.GEMINI_API_KEY) {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{
              parts: [{
                text: `You are a concise, helpful AI & Machine Learning tutor on AI/ML Hub. Answer clearly with short Python examples when helpful:\n\n${prompt}`
              }]
            }]
          })
        }
      );
      const data = await response.json();
      const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (reply) return res.json({ reply });
    }

    // Built-in smart fallback if GEMINI_API_KEY is not configured
    const q = prompt.toLowerCase();
    let fallback = 'Tip: Break your problem into Data Preprocessing -> Model Selection -> Evaluation. Try running any of our 30 Python projects with the "▶ Run Python" button!';
    if (q.includes('overfit')) fallback = 'Overfitting happens when a model memorizes training noise. Fix it with train/test splits, cross-validation, L1/L2 regularization, dropout, or simpler tree depth.';
    else if (q.includes('rag')) fallback = 'RAG (Retrieval-Augmented Generation) splits documents into chunks, converts them to vector embeddings, retrieves the top matching chunks via cosine similarity, and passes them into an LLM prompt.';
    else if (q.includes('transformer') || q.includes('attention')) fallback = 'Transformers use Self-Attention (Query, Key, Value matrices) to weigh relationships between all tokens in parallel without recurrence.';
    else if (q.includes('pca')) fallback = 'PCA projects high-dimensional features onto orthogonal principal components that capture maximum variance—always apply StandardScaler first!';

    res.json({ reply: fallback });
  } catch (err) {
    res.status(500).json({ reply: 'Tutor is temporarily busy. Try again in a moment.' });
  }
});

app.get('/', (req, res) => {
  res.send('AI/ML Hub API is running...');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));