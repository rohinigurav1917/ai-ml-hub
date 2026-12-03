const mongoose = require('mongoose');
require('dotenv').config();

const TopicContent = require('./models/TopicContent');
const Tool = require('./models/Tool');
const Course = require('./models/Course');
const Project = require('./models/Project');

const overviews = [
  {
    category: 'AI',
    introduction:
      'Artificial Intelligence (AI) is the branch of computer science dedicated to building autonomous systems capable of perceiving their environment, reasoning over complex knowledge, understanding human language, and executing multi-step decisions. Unlike traditional rule-based software where programmers explicitly hardcode every conditional branch, modern AI systems learn representations from massive multimodal datasets—spanning text, code, images, audio, and sensor streams. Today, AI powers everything from conversational copilots and Retrieval-Augmented Generation (RAG) enterprise search engines to autonomous software coding agents and medical diagnostic assistants.',
    benefits: [
      '24/7 Autonomous Operations: AI agents continuously monitor infrastructure, triage customer support tickets, and execute multi-step workflows without fatigue or downtime.',
      'High-Speed Multimodal Synthesis: Processes millions of unstructured PDFs, medical scans, and audio logs in seconds to surface actionable insights.',
      'Precision & Error Reduction: Eliminates repetitive manual data-entry mistakes and detects subtle fraud or clinical anomalies missed by human review.',
      'Hyper-Personalization at Scale: Adapts tutoring curricula, e-commerce storefronts, and healthcare plans dynamically to each individual user.',
      'Accelerated Software & Scientific R&D: Coding agents and protein-folding models compress months of engineering and laboratory experimentation into days.',
      'Predictive Resource Optimization: Anticipates supply-chain bottlenecks, energy spikes, and equipment failures before costly outages occur.'
    ],
    evolution: [
      { era: '1950 – 1956', title: 'The Turing Test & Birth of AI', description: 'Alan Turing proposed the Imitation Game to evaluate machine intelligence, followed by John McCarthy coining "Artificial Intelligence" at the 1956 Dartmouth Conference.' },
      { era: '1970s – 1980s', title: 'Symbolic AI & Expert Systems', description: 'Rule-based inference engines (such as MYCIN for medical diagnosis) encoded human domain expertise into explicit IF-THEN knowledge bases.' },
      { era: '1997 – 2011', title: 'Statistical AI & Game Mastery', description: 'IBM Deep Blue defeated world chess champion Garry Kasparov using tree search, and IBM Watson won Jeopardy! using natural language processing.' },
      { era: '2012 – 2016', title: 'The Deep Learning Revolution', description: 'AlexNet shattered ImageNet error rates using GPU-accelerated Convolutional Neural Networks, and DeepMind AlphaGo mastered Go via deep reinforcement learning.' },
      { era: '2017 – 2022', title: 'Transformers & Generative Foundation Models', description: 'The "Attention Is All You Need" paper replaced sequential recurrence with parallel Self-Attention, enabling GPT, BERT, and diffusion image generators.' },
      { era: '2023 – 2026', title: 'Reasoning Models & Autonomous Agentic AI', description: 'AI evolved from single-turn chatbots into multimodal reasoning agents capable of tool calling, repository-level coding, and multi-agent orchestration.' }
    ],
    advantages: [
      'Automates repetitive cognitive and administrative tasks across healthcare, finance, legal, and software engineering.',
      'Operates reliably in hazardous environments such as deep-sea exploration, space robotics, and nuclear inspection.',
      'Scales expert-level assistance globally at near-zero marginal cost per query.',
      'Uncovers hidden cross-domain correlations across petabytes of unstructured data.',
      'Delivers consistent, sub-second decision latency in real-time fraud detection and autonomous navigation.'
    ],
    disadvantages: [
      'High Compute & Energy Footprint: Training and serving frontier foundation models requires specialized GPU/TPU clusters and substantial electricity.',
      'Hallucinations & Reliability Risks: Generative models can produce fluent yet factually incorrect outputs if not grounded with RAG or verification guardrails.',
      'Algorithmic Bias & Fairness Concerns: Models trained on uncurated historical data can inadvertently amplify demographic or socioeconomic biases.',
      'Data Privacy & IP Compliance: Enterprise deployments require strict governance, PII redaction, and adherence to frameworks like the EU AI Act and NIST AI RMF.',
      'Workforce Transition & Skill Gaps: Rapid automation requires continuous upskilling in AI orchestration, prompt engineering, and system auditing.'
    ],
    recentImprovements: [
      'Agentic AI & Multi-Agent Orchestration: Systems now plan tasks, call external APIs/databases, write and execute code, and verify outputs autonomously.',
      'Test-Time Compute & Chain-of-Thought Reasoning: Frontier models allocate extra inference compute to verify logic step-by-step on math, coding, and science problems.',
      'Native Multimodal Fusion: Unified architectures process text, live video, speech, and sensor inputs simultaneously with sub-300ms conversational latency.',
      'Small Language Models (SLMs) & Quantization: 4-bit quantization and LoRA fine-tuning allow capable 3B–8B parameter models to run locally on laptops and edge devices.',
      'GraphRAG & Hybrid Vector Retrieval: Combining knowledge graphs with dense vector search dramatically reduces hallucinations on complex enterprise documents.'
    ],
    futureScope: [
      'AI-Driven Scientific Discovery: Autonomous "self-driving labs" designing novel battery materials, superconductors, and targeted therapeutics.',
      'Embodied AI & General-Purpose Robotics: Vision-Language-Action (VLA) models enabling humanoid and warehouse robots to adapt to unstructured physical environments.',
      'Personalized AI Tutors & Precision Medicine: Lifelong adaptive learning companions and genomic-tailored treatment protocols for every individual.',
      'Hybrid Quantum-Classical AI: Pairing quantum processors with AI models to simulate molecular chemistry and combinatorial logistics at unprecedented scale.',
      'AI Governance, Security & Red-Teaming Careers: High-demand roles auditing model safety, defending against adversarial attacks, and ensuring regulatory compliance.'
    ]
  },
  {
    category: 'ML',
    introduction:
      'Machine Learning (ML) is the core scientific discipline of Artificial Intelligence that enables algorithms to uncover statistical patterns in historical data and generalize predictions to unseen inputs without explicit rule programming. Formally defined by Tom Mitchell, a computer program learns from experience (E) with respect to a class of tasks (T) and performance measure (P) if its performance improves with experience. From gradient-boosted decision trees powering credit-risk scoring and demand forecasting to deep neural networks driving computer vision and recommender systems, ML forms the quantitative backbone of modern data-driven engineering.',
    benefits: [
      'Data-Driven Predictive Accuracy: Transforms raw historical logs into calibrated forecasts for customer churn, dynamic pricing, and inventory demand.',
      'Automated Feature & Pattern Discovery: Identifies non-linear interactions across hundreds of variables that manual spreadsheet analysis cannot capture.',
      'Continuous Adaptation to Concept Drift: Retraining pipelines automatically adjust model weights as consumer behavior, fraud tactics, or market conditions evolve.',
      'Scalable Anomaly & Fraud Detection: Evaluates millions of financial transactions or IoT sensor readings per second to flag outliers in real time.',
      'End-to-End Pipeline Reproducibility: Standardized Scikit-Learn and MLOps workflows ensure preprocessing, validation, and deployment remain auditable.',
      'Broad Applicability Across Tabular, Time-Series & Unstructured Data: Specialized algorithms solve classification, regression, clustering, and ranking problems.'
    ],
    evolution: [
      { era: '1952 – 1959', title: 'First Self-Learning Programs', description: 'Arthur Samuel built a self-improving Checkers program and coined "Machine Learning," while Frank Rosenblatt invented the Perceptron neural unit.' },
      { era: '1986', title: 'Backpropagation Popularization', description: 'Rumelhart, Hinton, and Williams demonstrated how backpropagation trains multi-layer neural networks using gradient descent.' },
      { era: '1995 – 2001', title: 'Support Vector Machines & Random Forests', description: 'Vapnik introduced kernel-based SVMs and Leo Breiman introduced Random Forests, establishing gold-standard baselines for tabular classification.' },
      { era: '2014 – 2017', title: 'Gradient Boosting Dominance (XGBoost & LightGBM)', description: 'Regularized gradient boosted trees became the winning architecture across Kaggle competitions and enterprise tabular workloads.' },
      { era: '2018 – 2022', title: 'AutoML & MLOps Standardization', description: 'Automated hyperparameter optimization (Optuna), experiment tracking (MLflow), and feature stores industrialized ML model lifecycles.' },
      { era: '2023 – 2026', title: 'Tabular Foundation Models, Privacy-Preserving & Edge ML', description: 'Pretrained tabular transformers, Federated Learning, and TinyML enable low-latency, privacy-compliant inference directly on edge hardware.' }
    ],
    advantages: [
      'Excels on structured tabular datasets where gradient boosting (XGBoost, LightGBM, CatBoost) delivers unmatched accuracy and speed.',
      'Strong Mathematical Interpretability: Tools like SHAP values and feature importance plots explain exactly why a model made a specific prediction.',
      'Lightweight Infrastructure Requirements: Classical ML models train in seconds on standard CPUs without needing expensive GPU clusters.',
      'Robust Statistical Validation: Cross-validation, ROC-AUC, and precision-recall curves provide rigorous, measurable quality guarantees before deployment.',
      'Seamless Integration into Existing SQL, Python, and Cloud Data Warehouses.'
    ],
    disadvantages: [
      'Garbage In, Garbage Out (Data Dependency): Missing values, label noise, class imbalance, or data leakage can severely degrade real-world generalization.',
      'Feature Engineering Effort: Tabular models often require domain-specific feature transformations (lags, ratios, encodings) to reach peak performance.',
      'Overfitting on Small or High-Dimensional Datasets: Complex models can memorize training noise unless controlled with regularization and cross-validation.',
      'Concept & Data Drift Maintenance: Production models degrade silently over time if input distributions shift without automated drift monitoring.',
      'Limited Out-of-the-Box Reasoning on Unstructured Text/Vision compared to large multimodal foundation models.'
    ],
    recentImprovements: [
      'Tabular Foundation Models (TabPFN): In-context learning architectures that perform near-instant classification on small tabular datasets without manual tuning.',
      'Privacy-Preserving ML & Federated Learning: Training collaborative models across hospitals or mobile devices without centralizing raw sensitive user data.',
      'Explainable AI (XAI) & SHAP Integration: Built-in local and global feature attribution required for regulated banking, insurance, and healthcare approvals.',
      'Automated Machine Learning (AutoML 2.0): End-to-end automated feature synthesis, neural architecture search, and Bayesian hyperparameter optimization.',
      'Edge ML & TinyML Quantization: Compiling quantized models to ONNX/TensorRT for sub-millisecond inference on microcontrollers and industrial IoT sensors.'
    ],
    futureScope: [
      'Causal Machine Learning: Moving beyond correlation to estimate true cause-and-effect treatment impacts for pricing, policy, and clinical trials.',
      'Real-Time Streaming ML & Online Learning: Models that update weights continuously on Apache Kafka streams with zero batch retraining delay.',
      'Physics-Informed Machine Learning (PINNs): Embedding differential equations into neural networks to simulate fluid dynamics, climate, and aerodynamics.',
      'Automated MLOps & Self-Healing Pipelines: Autonomous agents that detect data drift, diagnose feature pipeline bugs, and trigger safe canary rollbacks.',
      'Green & Energy-Efficient ML: Sparse architectures and low-bit quantization drastically reducing the carbon footprint of large-scale model inference.'
    ]
  }
];

const tools = [
  // ================= AI TOP 10 =================
  { name: 'OpenAI GPT & Responses API', category: 'AI', subCategory: 'LLMs & Reasoning', isTop10: true, rank: 1, image: 'https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg', description: 'Multimodal reasoning models supporting structured JSON outputs, tool calling, vision, and real-time voice agents.', installCmd: 'pip install openai', docsUrl: 'https://platform.openai.com/docs' },
  { name: 'LangChain & LangGraph', category: 'AI', subCategory: 'Agent Orchestration', isTop10: true, rank: 2, image: 'https://avatars.githubusercontent.com/u/126733545?s=200&v=4', description: 'Stateful orchestration framework for cyclic multi-agent workflows, RAG pipelines, persistent memory, and tool execution.', installCmd: 'pip install langchain langgraph', docsUrl: 'https://python.langchain.com' },
  { name: 'Hugging Face Transformers', category: 'AI', subCategory: 'Model Hub', isTop10: true, rank: 3, image: 'https://huggingface.co/front/assets/huggingface_logo-noborder.svg', description: 'Open-source ecosystem hosting 1M+ pretrained NLP, vision, and audio models alongside Tokenizers and PEFT/LoRA.', installCmd: 'pip install transformers', docsUrl: 'https://huggingface.co/docs' },
  { name: 'PyTorch', category: 'AI', subCategory: 'Deep Learning', isTop10: true, rank: 4, image: 'https://upload.wikimedia.org/wikipedia/commons/1/10/PyTorch_logo_icon.svg', description: 'Dynamic computation-graph deep learning framework favored by researchers and production teams for training neural networks.', installCmd: 'pip install torch', docsUrl: 'https://pytorch.org/docs' },
  { name: 'Google Gemini API', category: 'AI', subCategory: 'Multimodal AI', isTop10: true, rank: 5, image: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/Google_Gemini_logo.svg', description: 'Natively multimodal AI models featuring 1M+ token context windows across codebases, PDFs, audio, and video.', installCmd: 'pip install google-genai', docsUrl: 'https://ai.google.dev/docs' },
  { name: 'Anthropic Claude', category: 'AI', subCategory: 'Coding & Agents', isTop10: true, rank: 6, image: 'https://upload.wikimedia.org/wikipedia/commons/7/78/Anthropic_logo.svg', description: 'Safety-aligned frontier models widely used for autonomous software engineering, computer use, and Model Context Protocol (MCP).', installCmd: 'pip install anthropic', docsUrl: 'https://docs.anthropic.com' },
  { name: 'LlamaIndex', category: 'AI', subCategory: 'Data & RAG', isTop10: true, rank: 7, image: 'https://avatars.githubusercontent.com/u/130722866?s=200&v=4', description: 'Specialized data framework connecting SQL databases, Notion, PDFs, and APIs to LLMs via hybrid vector indexing.', installCmd: 'pip install llama-index', docsUrl: 'https://docs.llamaindex.ai' },
  { name: 'ChromaDB', category: 'AI', subCategory: 'Vector Databases', isTop10: true, rank: 8, image: 'https://avatars.githubusercontent.com/u/54333248?s=200&v=4', description: 'Developer-friendly open-source vector embedding database with HNSW indexing for fast semantic similarity search.', installCmd: 'pip install chromadb', docsUrl: 'https://docs.trychroma.com' },
  { name: 'Ollama', category: 'AI', subCategory: 'Local LLM Runtime', isTop10: true, rank: 9, image: 'https://ollama.com/public/ollama.png', description: 'Local inference engine enabling developers to quantize and run Llama, Mistral, Qwen, and Gemma models offline.', installCmd: 'ollama run llama3.2', docsUrl: 'https://github.com/ollama/ollama' },
  { name: 'OpenCV', category: 'AI', subCategory: 'Computer Vision', isTop10: true, rank: 10, image: 'https://upload.wikimedia.org/wikipedia/commons/3/32/OpenCV_Logo_with_text_svg_version.svg', description: 'Real-time computer vision library with 2,500+ optimized algorithms for object tracking, filtering, and video analytics.', installCmd: 'pip install opencv-python', docsUrl: 'https://docs.opencv.org' },

  // ================= EXTRA AI ALL TOOLS (15 MORE) =================
  { name: 'Stable Diffusion / Diffusers', category: 'AI', subCategory: 'Image Generation', isTop10: false, rank: 11, image: 'https://huggingface.co/front/assets/huggingface_logo-noborder.svg', description: 'Latent diffusion pipelines for controllable text-to-image synthesis, ControlNet posing, and image inpainting.', installCmd: 'pip install diffusers', docsUrl: 'https://huggingface.co/docs/diffusers' },
  { name: 'OpenAI Whisper', category: 'AI', subCategory: 'Speech & Audio', isTop10: false, rank: 12, image: 'https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg', description: 'Multilingual automatic speech recognition transformer trained on 680,000 hours of audio for transcription.', installCmd: 'pip install openai-whisper', docsUrl: 'https://github.com/openai/whisper' },
  { name: 'CrewAI', category: 'AI', subCategory: 'Agent Orchestration', isTop10: false, rank: 13, image: 'https://avatars.githubusercontent.com/u/170677839?s=200&v=4', description: 'Role-playing autonomous agent framework where specialized Researcher, Coder, and Reviewer agents collaborate.', installCmd: 'pip install crewai', docsUrl: 'https://docs.crewai.com' },
  { name: 'Ultralytics YOLOv11', category: 'AI', subCategory: 'Computer Vision', isTop10: false, rank: 14, image: 'https://upload.wikimedia.org/wikipedia/commons/3/32/OpenCV_Logo_with_text_svg_version.svg', description: 'Ultra-fast single-stage vision architecture for real-time bounding-box detection, segmentation, and pose estimation.', installCmd: 'pip install ultralytics', docsUrl: 'https://docs.ultralytics.com' },
  { name: 'vLLM', category: 'AI', subCategory: 'Model Serving', isTop10: false, rank: 15, image: 'https://upload.wikimedia.org/wikipedia/commons/1/10/PyTorch_logo_icon.svg', description: 'High-throughput LLM serving engine powered by PagedAttention to maximize GPU memory efficiency.', installCmd: 'pip install vllm', docsUrl: 'https://docs.vllm.ai' },
  { name: 'Pinecone', category: 'AI', subCategory: 'Vector Databases', isTop10: false, rank: 16, image: 'https://avatars.githubusercontent.com/u/54333248?s=200&v=4', description: 'Managed serverless vector database engineered for billion-scale low-latency semantic search and metadata filtering.', installCmd: 'pip install pinecone', docsUrl: 'https://docs.pinecone.io' },
  { name: 'Qdrant', category: 'AI', subCategory: 'Vector Databases', isTop10: false, rank: 17, image: 'https://avatars.githubusercontent.com/u/54333248?s=200&v=4', description: 'Rust-powered vector similarity search engine with payload filtering, sparse+dense hybrid vectors, and quantization.', installCmd: 'pip install qdrant-client', docsUrl: 'https://qdrant.tech/documentation' },
  { name: 'Sentence-Transformers', category: 'AI', subCategory: 'Embeddings & NLP', isTop10: false, rank: 18, image: 'https://huggingface.co/front/assets/huggingface_logo-noborder.svg', description: 'State-of-the-art framework for generating dense sentence, paragraph, and image embeddings for RAG and clustering.', installCmd: 'pip install sentence-transformers', docsUrl: 'https://www.sbert.net' },
  { name: 'spaCy', category: 'AI', subCategory: 'Embeddings & NLP', isTop10: false, rank: 19, image: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg', description: 'Industrial-strength NLP pipeline for tokenization, dependency parsing, named entity recognition (NER), and rule matching.', installCmd: 'pip install spacy', docsUrl: 'https://spacy.io/usage' },
  { name: 'MediaPipe', category: 'AI', subCategory: 'Computer Vision', isTop10: false, rank: 20, image: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/Google_Gemini_logo.svg', description: 'Google’s cross-platform on-device ML pipelines for real-time hand landmark tracking, face mesh, and gesture recognition.', installCmd: 'pip install mediapipe', docsUrl: 'https://developers.google.com/mediapipe' },
  { name: 'ElevenLabs SDK', category: 'AI', subCategory: 'Speech & Audio', isTop10: false, rank: 21, image: 'https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg', description: 'Ultra-realistic neural text-to-speech, voice cloning, and low-latency conversational audio synthesis API.', installCmd: 'pip install elevenlabs', docsUrl: 'https://elevenlabs.io/docs' },
  { name: 'AutoGen (Microsoft)', category: 'AI', subCategory: 'Agent Orchestration', isTop10: false, rank: 22, image: 'https://avatars.githubusercontent.com/u/126733545?s=200&v=4', description: 'Event-driven multi-agent conversation framework supporting sandboxed Docker code execution and group chats.', installCmd: 'pip install pyautogen', docsUrl: 'https://microsoft.github.io/autogen' },
  { name: 'Gradio', category: 'AI', subCategory: 'AI App UI', isTop10: false, rank: 23, image: 'https://huggingface.co/front/assets/huggingface_logo-noborder.svg', description: 'Build interactive web demos for ML models, chatbots, and audio/image pipelines in just 5 lines of Python.', installCmd: 'pip install gradio', docsUrl: 'https://www.gradio.app/docs' },
  { name: 'Streamlit', category: 'AI', subCategory: 'AI App UI', isTop10: false, rank: 24, image: 'https://upload.wikimedia.org/wikipedia/commons/e/ed/Pandas_logo.svg', description: 'Turn Python data scripts and LLM copilots into shareable interactive dashboards without frontend boilerplate.', installCmd: 'pip install streamlit', docsUrl: 'https://docs.streamlit.io' },
  { name: 'Guardrails AI', category: 'AI', subCategory: 'AI Safety', isTop10: false, rank: 25, image: 'https://upload.wikimedia.org/wikipedia/commons/7/78/Anthropic_logo.svg', description: 'Validates LLM inputs and outputs against structural Pydantic schemas, PII filters, and hallucination checks.', installCmd: 'pip install guardrails-ai', docsUrl: 'https://www.guardrailsai.com/docs' },

  // ================= ML TOP 10 =================
  { name: 'Scikit-Learn', category: 'ML', subCategory: 'Classical ML', isTop10: true, rank: 1, image: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg', description: 'Foundational Python library providing unified fit/predict APIs for regression, classification, clustering, and PCA.', installCmd: 'pip install scikit-learn', docsUrl: 'https://scikit-learn.org/stable' },
  { name: 'TensorFlow & Keras', category: 'ML', subCategory: 'Deep Learning', isTop10: true, rank: 2, image: 'https://upload.wikimedia.org/wikipedia/commons/2/2d/Tensorflow_logo.svg', description: 'Production deep learning ecosystem featuring high-level Keras model building, TensorBoard, and TFLite deployment.', installCmd: 'pip install tensorflow', docsUrl: 'https://www.tensorflow.org/api_docs' },
  { name: 'XGBoost', category: 'ML', subCategory: 'Gradient Boosting', isTop10: true, rank: 3, image: 'https://raw.githubusercontent.com/dmlc/web-data/master/xgboost/logo/xgboost-logo.png', description: 'Regularized, parallelized gradient boosted decision trees dominating tabular competitions and risk scoring.', installCmd: 'pip install xgboost', docsUrl: 'https://xgboost.readthedocs.io' },
  { name: 'Pandas', category: 'ML', subCategory: 'Data Wrangling', isTop10: true, rank: 4, image: 'https://upload.wikimedia.org/wikipedia/commons/e/ed/Pandas_logo.svg', description: 'Essential DataFrame manipulation library for cleaning missing values, time-series resampling, and feature engineering.', installCmd: 'pip install pandas', docsUrl: 'https://pandas.pydata.org/docs' },
  { name: 'NumPy', category: 'ML', subCategory: 'Numerical Computing', isTop10: true, rank: 5, image: 'https://upload.wikimedia.org/wikipedia/commons/3/31/NumPy_logo_2020.svg', description: 'High-performance N-dimensional array engine written in C providing vectorized linear algebra and broadcasting.', installCmd: 'pip install numpy', docsUrl: 'https://numpy.org/doc' },
  { name: 'LightGBM', category: 'ML', subCategory: 'Gradient Boosting', isTop10: true, rank: 6, image: 'https://lightgbm.readthedocs.io/en/latest/_images/LightGBM_logo_black_text.svg', description: 'Microsoft’s histogram-based leaf-wise gradient boosting framework engineered for fast training on large datasets.', installCmd: 'pip install lightgbm', docsUrl: 'https://lightgbm.readthedocs.io' },
  { name: 'MLflow', category: 'ML', subCategory: 'MLOps & Tracking', isTop10: true, rank: 7, image: 'https://mlflow.org/docs/latest/_static/MLflow-logo-final-black.png', description: 'Open-source MLOps platform for logging hyperparameters, tracking validation metrics, and versioning model artifacts.', installCmd: 'pip install mlflow', docsUrl: 'https://mlflow.org/docs' },
  { name: 'Optuna', category: 'ML', subCategory: 'Hyperparameter Tuning', isTop10: true, rank: 8, image: 'https://optuna.org/assets/img/optuna-logo.png', description: 'Bayesian hyperparameter optimization framework using Tree-structured Parzen Estimators (TPE) and trial pruning.', installCmd: 'pip install optuna', docsUrl: 'https://optuna.readthedocs.io' },
  { name: 'Matplotlib & Seaborn', category: 'ML', subCategory: 'Visualization', isTop10: true, rank: 9, image: 'https://upload.wikimedia.org/wikipedia/commons/8/84/Matplotlib_icon.svg', description: 'Statistical plotting libraries for inspecting feature distributions, correlation heatmaps, and ROC curves.', installCmd: 'pip install matplotlib seaborn', docsUrl: 'https://seaborn.pydata.org' },
  { name: 'Apache Spark MLlib', category: 'ML', subCategory: 'Big Data ML', isTop10: true, rank: 10, image: 'https://upload.wikimedia.org/wikipedia/commons/f/f3/Apache_Spark_logo.svg', description: 'Distributed machine learning engine executing scalable feature pipelines across multi-terabyte clusters.', installCmd: 'pip install pyspark', docsUrl: 'https://spark.apache.org/mllib' },

  // ================= EXTRA ML ALL TOOLS (15 MORE) =================
  { name: 'CatBoost', category: 'ML', subCategory: 'Gradient Boosting', isTop10: false, rank: 11, image: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg', description: 'Symmetric oblivious-tree gradient boosting library that handles categorical features natively without encoding.', installCmd: 'pip install catboost', docsUrl: 'https://catboost.ai/docs' },
  { name: 'SHAP', category: 'ML', subCategory: 'Explainable AI', isTop10: false, rank: 12, image: 'https://upload.wikimedia.org/wikipedia/commons/8/84/Matplotlib_icon.svg', description: 'Game-theoretic Shapley value library explaining positive and negative feature contributions per prediction.', installCmd: 'pip install shap', docsUrl: 'https://shap.readthedocs.io' },
  { name: 'Statsmodels', category: 'ML', subCategory: 'Statistical & Time-Series', isTop10: false, rank: 13, image: 'https://upload.wikimedia.org/wikipedia/commons/3/31/NumPy_logo_2020.svg', description: 'Statistical modeling toolkit for ARIMA/SARIMAX forecasting, p-value hypothesis testing, and OLS diagnostics.', installCmd: 'pip install statsmodels', docsUrl: 'https://www.statsmodels.org' },
  { name: 'ONNX Runtime', category: 'ML', subCategory: 'Model Serving', isTop10: false, rank: 14, image: 'https://upload.wikimedia.org/wikipedia/commons/2/2d/Tensorflow_logo.svg', description: 'Hardware-accelerated inference engine running PyTorch/Scikit-Learn models across C++, C#, and browsers.', installCmd: 'pip install onnxruntime', docsUrl: 'https://onnxruntime.ai/docs' },
  { name: 'DVC (Data Version Control)', category: 'ML', subCategory: 'MLOps & Tracking', isTop10: false, rank: 15, image: 'https://mlflow.org/docs/latest/_static/MLflow-logo-final-black.png', description: 'Git-like version control system for tracking massive datasets, cloud storage buckets, and reproducible DAG pipelines.', installCmd: 'pip install dvc', docsUrl: 'https://dvc.org/doc' },
  { name: 'Polars', category: 'ML', subCategory: 'Data Wrangling', isTop10: false, rank: 16, image: 'https://upload.wikimedia.org/wikipedia/commons/e/ed/Pandas_logo.svg', description: 'Blazingly fast multi-threaded DataFrame library written in Rust with lazy query optimization.', installCmd: 'pip install polars', docsUrl: 'https://docs.pola.rs' },
  { name: 'Imbalanced-Learn', category: 'ML', subCategory: 'Classical ML', isTop10: false, rank: 17, image: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg', description: 'Scikit-Learn companion offering SMOTE oversampling and undersampling algorithms for skewed fraud/medical data.', installCmd: 'pip install imbalanced-learn', docsUrl: 'https://imbalanced-learn.org' },
  { name: 'PyCaret', category: 'ML', subCategory: 'AutoML', isTop10: false, rank: 18, image: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg', description: 'Low-code AutoML wrapper that benchmarks 15+ classifiers or regressors in a single compare_models() call.', installCmd: 'pip install pycaret', docsUrl: 'https://pycaret.gitbook.io/docs' },
  { name: 'Prophet', category: 'ML', subCategory: 'Statistical & Time-Series', isTop10: false, rank: 19, image: 'https://upload.wikimedia.org/wikipedia/commons/8/84/Matplotlib_icon.svg', description: 'Additive time-series forecasting procedure handling daily/yearly seasonality and holiday effects automatically.', installCmd: 'pip install prophet', docsUrl: 'https://facebook.github.io/prophet' },
  { name: 'Weights & Biases (W&B)', category: 'ML', subCategory: 'MLOps & Tracking', isTop10: false, rank: 20, image: 'https://mlflow.org/docs/latest/_static/MLflow-logo-final-black.png', description: 'Cloud experiment tracking, hyperparameter sweeps, dataset lineage, and live GPU system telemetry.', installCmd: 'pip install wandb', docsUrl: 'https://docs.wandb.ai' },
  { name: 'Feature-engine', category: 'ML', subCategory: 'Data Wrangling', isTop10: false, rank: 21, image: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg', description: 'Scikit-Learn compatible transformers for outlier capping, WoE encoding, and datetime feature extraction.', installCmd: 'pip install feature-engine', docsUrl: 'https://feature-engine.trainindata.com' },
  { name: 'Plotly', category: 'ML', subCategory: 'Visualization', isTop10: false, rank: 22, image: 'https://upload.wikimedia.org/wikipedia/commons/8/84/Matplotlib_icon.svg', description: 'Interactive browser-based 2D/3D graphing library for exploring clustering embeddings and decision surfaces.', installCmd: 'pip install plotly', docsUrl: 'https://plotly.com/python' },
  { name: 'JAX', category: 'ML', subCategory: 'Deep Learning', isTop10: false, rank: 23, image: 'https://upload.wikimedia.org/wikipedia/commons/3/31/NumPy_logo_2020.svg', description: 'Google’s composable function transformations (grad, jit, vmap) for high-speed TPU/GPU scientific ML.', installCmd: 'pip install jax', docsUrl: 'https://jax.readthedocs.io' },
  { name: 'Evidently AI', category: 'ML', subCategory: 'MLOps & Tracking', isTop10: false, rank: 24, image: 'https://mlflow.org/docs/latest/_static/MLflow-logo-final-black.png', description: 'Monitors production ML models for data drift, target drift, and classification quality degradation.', installCmd: 'pip install evidently', docsUrl: 'https://docs.evidentlyai.com' },
  { name: 'SciPy', category: 'ML', subCategory: 'Numerical Computing', isTop10: false, rank: 25, image: 'https://upload.wikimedia.org/wikipedia/commons/3/31/NumPy_logo_2020.svg', description: 'Scientific computing algorithms for statistical distributions, sparse matrices, optimization, and signal processing.', installCmd: 'pip install scipy', docsUrl: 'https://docs.scipy.org/doc/scipy' }
];

const courses = [
  // 15 AI Courses
  { title: 'AI Full Course for Beginners', category: 'AI', level: 'Beginner', duration: '4h 15m', youtubeId: 'JMUxmLyrhSk', summary: 'Complete foundation in Intelligent Agents, Heuristic Search, Knowledge Representation, Logic, and Modern AI architectures.' },
  { title: 'Neural Networks from Scratch (3Blue1Brown)', category: 'AI', level: 'Beginner', duration: '1h 18m', youtubeId: 'aircAruvnKk', summary: 'Visual, geometric intuition behind perceptrons, weights, biases, activation functions, gradient descent, and backpropagation.' },
  { title: 'Transformers & Self-Attention Explained', category: 'AI', level: 'Intermediate', duration: '1h 05m', youtubeId: 'kCc8FmEb1nY', summary: 'Build a Generative Pretrained Transformer (GPT) from scratch in PyTorch with multi-head self-attention and positional embeddings.' },
  { title: 'Large Language Models (LLMs) Architecture', category: 'AI', level: 'Intermediate', duration: '1h 42m', youtubeId: 'zjkBMFhNj_g', summary: 'Deep dive into pretraining on internet-scale tokens, Supervised Fine-Tuning (SFT), RLHF alignment, and LLM security.' },
  { title: 'Prompt Engineering Masterclass', category: 'AI', level: 'Beginner', duration: '2h 10m', youtubeId: '_ZvnD73m40o', summary: 'Master Zero-Shot, Few-Shot, Chain-of-Thought, ReAct prompting, and deterministic JSON schema extraction.' },
  { title: 'LangChain & RAG Pipeline Crash Course', category: 'AI', level: 'Intermediate', duration: '2h 30m', youtubeId: 'tcqEUSNCn8I', summary: 'Connect custom PDFs and SQL databases to LLMs using chunking, embeddings, vector stores, and retrieval chains.' },
  { title: 'Vector Databases & Embeddings Tutorial', category: 'AI', level: 'Intermediate', duration: '55m', youtubeId: 'klTvEwg3oJ4', summary: 'Understand high-dimensional dense embeddings, cosine similarity, HNSW graphs, and semantic search indexing.' },
  { title: 'Computer Vision with OpenCV & Python', category: 'AI', level: 'Beginner', duration: '3h 00m', youtubeId: 'oXlwWbU8l2o', summary: 'Hands-on image transformations, Canny edge detection, contour analysis, Haar cascades, and real-time webcam tracking.' },
  { title: 'YOLOv8 / YOLOv11 Real-Time Object Detection', category: 'AI', level: 'Intermediate', duration: '1h 50m', youtubeId: 'hg4l2442s84', summary: 'Label custom image datasets, train YOLO architectures, and run real-time bounding-box inference on video feeds.' },
  { title: 'Natural Language Processing (NLP) with Hugging Face', category: 'AI', level: 'Intermediate', duration: '2h 20m', youtubeId: '00GKzGyWFEs', summary: 'Use subword tokenizers, BERT/RoBERTa pipelines, named entity recognition, and Hugging Face Trainer APIs.' },
  { title: 'Fine-Tuning LLMs with LoRA & QLoRA', category: 'AI', level: 'Advanced', duration: '1h 35m', youtubeId: 'eC6Hd1hFvos', summary: 'Adapt open-source LLMs to specialized domain datasets on consumer GPUs using 4-bit quantization and Low-Rank Adapters.' },
  { title: 'Reinforcement Learning & Q-Learning Course', category: 'AI', level: 'Advanced', duration: '2h 45m', youtubeId: 'ELE2RzxnPanel', summary: 'Master Markov Decision Processes (MDPs), Bellman equations, Q-tables, exploration vs. exploitation, and Deep Q-Networks.' },
  { title: 'Building Autonomous AI Agents', category: 'AI', level: 'Advanced', duration: '1h 40m', youtubeId: 'sal78ACtGTc', summary: 'Design tool-calling AI agents capable of web search, Python code execution, self-reflection, and multi-agent collaboration.' },
  { title: 'Speech Recognition & Audio AI with Whisper', category: 'AI', level: 'Intermediate', duration: '1h 12m', youtubeId: 'ABFqbY_rmEk', summary: 'Process mel-spectrograms, transcribe multilingual audio streams, and build voice-activated AI assistants.' },
  { title: 'AI Ethics, Safety & Guardrails', category: 'AI', level: 'Beginner', duration: '50m', youtubeId: 'Vg0L_24524c', summary: 'Implement prompt-injection defenses, PII redaction, bias audits, and human-in-the-loop governance.' },

  // 15 ML Courses
  { title: 'Machine Learning Full Course (Scikit-Learn)', category: 'ML', level: 'Beginner', duration: '3h 45m', youtubeId: 'i_LwzRVP7bg', summary: 'End-to-end supervised and unsupervised learning in Python covering preprocessing, model training, and evaluation metrics.' },
  { title: 'Python for Data Science: NumPy & Pandas', category: 'ML', level: 'Beginner', duration: '2h 50m', youtubeId: 'vmEHCJofslg', summary: 'Master vectorized array operations, DataFrame filtering, missing-value imputation, groupby aggregations, and merging.' },
  { title: 'Linear & Logistic Regression Deep Dive', category: 'ML', level: 'Beginner', duration: '1h 30m', youtubeId: '7ArmBVF2dCs', summary: 'Derive Mean Squared Error, gradient descent updates, sigmoid probability curves, and binary cross-entropy loss.' },
  { title: 'Decision Trees & Random Forests', category: 'ML', level: 'Beginner', duration: '1h 15m', youtubeId: 'J4Wdy0Wc_xQ', summary: 'Understand Gini impurity, information gain, tree pruning, bootstrap aggregation (bagging), and out-of-bag error.' },
  { title: 'XGBoost & Gradient Boosting Masterclass', category: 'ML', level: 'Intermediate', duration: '1h 48m', youtubeId: 'OtD8wVaFm6E', summary: 'Learn residual fitting, learning-rate shrinkage, L1/L2 leaf regularization, and winning tabular Kaggle strategies.' },
  { title: 'Support Vector Machines (SVM) & Kernels', category: 'ML', level: 'Intermediate', duration: '1h 05m', youtubeId: 'efR1C6CvhmE', summary: 'Visualize maximum-margin hyperplanes, support vectors, soft-margin C parameters, and the RBF kernel trick.' },
  { title: 'K-Means & Hierarchical Clustering', category: 'ML', level: 'Beginner', duration: '1h 10m', youtubeId: '4b5d3muPQmA', summary: 'Segment unlabeled customers using centroid initialization, the Elbow method, Silhouette scores, and dendrograms.' },
  { title: 'Principal Component Analysis (PCA)', category: 'ML', level: 'Intermediate', duration: '58m', youtubeId: 'FgakZw6K1QQ', summary: 'Compress high-dimensional correlated features into orthogonal eigenvectors while preserving maximum explained variance.' },
  { title: 'Feature Engineering & Data Preprocessing', category: 'ML', level: 'Intermediate', duration: '1h 55m', youtubeId: '6WDFfaYtN6s', summary: 'Build leak-free Scikit-Learn Pipelines with StandardScaler, OneHotEncoder, target encoding, and polynomial features.' },
  { title: 'Model Evaluation: ROC-AUC, Precision & Recall', category: 'ML', level: 'Beginner', duration: '52m', youtubeId: '4jRBRDbJemM', summary: 'Evaluate imbalanced classifiers accurately using confusion matrices, F1-score, Precision-Recall curves, and stratified K-fold.' },
  { title: 'Deep Learning with TensorFlow & Keras', category: 'ML', level: 'Intermediate', duration: '3h 15m', youtubeId: 'tPYj3fFJGjk', summary: 'Construct Dense, CNN, and RNN architectures using Keras Sequential/Functional APIs, dropout, and batch normalization.' },
  { title: 'Time Series Forecasting (ARIMA & Prophet)', category: 'ML', level: 'Advanced', duration: '2h 05m', youtubeId: 'e8Yw4alG16Q', summary: 'Decompose trend, seasonality, and stationarity to forecast financial, energy, and retail demand series.' },
  { title: 'Recommender Systems (Collaborative Filtering)', category: 'ML', level: 'Advanced', duration: '1h 35m', youtubeId: 'Fmtorg_dmAr', summary: 'Build user-item similarity matrices, SVD matrix factorization, and hybrid content-based recommendation engines.' },
  { title: 'Hyperparameter Tuning with Optuna & GridSearch', category: 'ML', level: 'Intermediate', duration: '1h 00m', youtubeId: 'P6kSc3qVph0', summary: 'Automate model optimization using Bayesian search spaces, pruning callbacks, and cross-validated scoring.' },
  { title: 'MLOps: Deploying ML Models with FastAPI & Docker', category: 'ML', level: 'Advanced', duration: '2h 12m', youtubeId: '0sOvCWFmrtA', summary: 'Serialize trained pipelines with Joblib/ONNX, wrap them in typed FastAPI endpoints, and containerize with Docker.' }
];

const projects = [
  // 15 AI Projects
  {
    title: '1. Rule-Based & Intent AI Chatbot',
    category: 'AI',
    difficulty: 'Beginner',
    description: 'Interactive pattern-matching conversational assistant with intent classification and fallback handling.',
    techStack: ['Python', 'Regex'],
    language: 'python',
    sourceCode: `import re\n\nintents = {\n    r"hello|hi|hey": "Hello! Welcome to AI/ML Hub. How can I assist your learning today?",\n    r"course|learn": "Explore our 30 curated AI & ML video courses in the Courses tab!",\n    r"rag|vector": "RAG combines vector similarity search with LLMs to answer questions from your own documents.",\n    r"bye|exit": "Goodbye! Keep building smart systems."\n}\n\ndef ai_chatbot(user_input):\n    text = user_input.lower().strip()\n    for pattern, response in intents.items():\n        if re.search(pattern, text):\n            return response\n    return "Interesting question! Try asking about courses, RAG, or vectors."\n\nfor msg in ["Hi there!", "How do I learn RAG?", "Bye"]:\n    print(f"User: {msg}\\nBot:  {ai_chatbot(msg)}\\n")`
  },
  {
    title: '2. Cosine Similarity Semantic Search Engine',
    category: 'AI',
    difficulty: 'Beginner',
    description: 'Core vector retrieval engine computing cosine similarity across document embeddings.',
    techStack: ['Python', 'NumPy'],
    language: 'python',
    sourceCode: `import numpy as np\n\ndocuments = [\n    "Neural networks learn hierarchical feature representations.",\n    "XGBoost excels at structured tabular classification tasks.",\n    "RAG retrieves external knowledge to ground LLM responses."\n]\n\n# Simulated 4D dense embeddings for each document\ndoc_vectors = np.array([\n    [0.9, 0.2, 0.1, 0.4],\n    [0.1, 0.9, 0.8, 0.2],\n    [0.8, 0.1, 0.2, 0.9]\n])\n\nquery_vec = np.array([0.85, 0.1, 0.15, 0.88])  # Query about RAG & LLMs\n\nscores = (doc_vectors @ query_vec) / (np.linalg.norm(doc_vectors, axis=1) * np.linalg.norm(query_vec))\nbest_idx = int(np.argmax(scores))\n\nprint("Similarity Scores:", np.round(scores, 4))\nprint("Top Retrieved Document:", documents[best_idx])`
  },
  {
    title: '3. Extractive Text Summarizer (TF Scoring)',
    category: 'AI',
    difficulty: 'Beginner',
    description: 'Ranks sentences by normalized word frequency to generate concise executive summaries.',
    techStack: ['Python', 'NLP'],
    language: 'python',
    sourceCode: `import re\nfrom collections import Counter\n\ntext = """Artificial intelligence is transforming modern software engineering. \nAutonomous agents can now plan tasks, call external APIs, and verify code. \nMany developers use Python and PyTorch to prototype neural architectures. \nAs models become more efficient, local inference on laptops is booming."""\n\nwords = re.findall(r'\\w+', text.lower())\nfreq = Counter(words)\nsentences = [s.strip() for s in text.split('.') if s.strip()]\n\nranked = sorted(sentences, key=lambda s: sum(freq[w] for w in re.findall(r'\\w+', s.lower())), reverse=True)\nprint("Top 2 Summary Sentences:")\nfor s in ranked[:2]:\n    print("-", s + ".")`
  },
  {
    title: '4. A* Pathfinding Grid Navigation Agent',
    category: 'AI',
    difficulty: 'Intermediate',
    description: 'Classic heuristic search agent finding the optimal collision-free path on a 2D grid.',
    techStack: ['Python', 'Heapq'],
    language: 'python',
    sourceCode: `import heapq\n\ndef astar(grid, start, goal):\n    rows, cols = len(grid), len(grid[0])\n    pq = [(0, 0, start, [start])]\n    visited = set()\n    while pq:\n        f, g, curr, path = heapq.heappop(pq)\n        if curr == goal:\n            return path\n        if curr in visited:\n            continue\n        visited.add(curr)\n        for dr, dc in [(0,1),(1,0),(0,-1),(-1,0)]:\n            nr, nc = curr[0]+dr, curr[1]+dc\n            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 0:\n                h = abs(nr - goal[0]) + abs(nc - goal[1])\n                heapq.heappush(pq, (g + 1 + h, g + 1, (nr, nc), path + [(nr, nc)]))\n    return None\n\ngrid = [[0,0,0,0],[1,1,0,1],[0,0,0,0],[0,1,1,0]]\nprint("Optimal A* Path:", astar(grid, (0,0), (3,3)))`
  },
  {
    title: '5. Tic-Tac-Toe Minimax Adversarial AI',
    category: 'AI',
    difficulty: 'Intermediate',
    description: 'Unbeatable game-playing AI using recursive Minimax lookahead evaluation.',
    techStack: ['Python', 'Game Theory'],
    language: 'python',
    sourceCode: `def check_winner(b):\n    wins = [(0,1,2),(3,4,5),(6,7,8),(0,3,6),(1,4,7),(2,5,8),(0,4,8),(2,4,6)]\n    for i,j,k in wins:\n        if b[i] == b[j] == b[k] and b[i] != ' ':\n            return b[i]\n    return 'Draw' if ' ' not in b else None\n\ndef minimax(b, is_max):\n    res = check_winner(b)\n    if res == 'O': return 1\n    if res == 'X': return -1\n    if res == 'Draw': return 0\n    best = -99 if is_max else 99\n    for idx in range(9):\n        if b[idx] == ' ':\n            b[idx] = 'O' if is_max else 'X'\n            score = minimax(b, not is_max)\n            b[idx] = ' '\n            best = max(best, score) if is_max else min(best, score)\n    return best\n\nboard = ['X','O','X', ' ','O',' ', ' ',' ',' ']\nprint("Best evaluation score for AI ('O'):", minimax(board, True))`
  },
  {
    title: '6. Single-Layer Perceptron Logic Gate Trainer',
    category: 'AI',
    difficulty: 'Beginner',
    description: 'Trains an artificial neuron from scratch to learn the logical AND gate.',
    techStack: ['Python', 'NumPy'],
    language: 'python',
    sourceCode: `import numpy as np\n\nX = np.array([[0,0],[0,1],[1,0],[1,1]])\ny = np.array([0, 0, 0, 1])  # AND gate\nw = np.zeros(2)\nb = 0.0\nlr = 0.1\n\nfor epoch in range(20):\n    for xi, target in zip(X, y):\n        pred = 1 if (np.dot(xi, w) + b) >= 0 else 0\n        err = target - pred\n        w += lr * err * xi\n        b += lr * err\n\nprint("Trained Weights:", w, "Bias:", b)\nfor xi in X:\n    print(f"{xi} -> {1 if (np.dot(xi, w) + b) >= 0 else 0}")`
  },
  {
    title: '7. Multi-Layer Neural Network (XOR Backprop)',
    category: 'AI',
    difficulty: 'Intermediate',
    description: '2-layer neural network trained with sigmoid activation and backpropagation to solve non-linear XOR.',
    techStack: ['Python', 'NumPy'],
    language: 'python',
    sourceCode: `import numpy as np\n\nnp.random.seed(42)\nsig = lambda x: 1 / (1 + np.exp(-x))\ndsig = lambda y: y * (1 - y)\n\nX = np.array([[0,0],[0,1],[1,0],[1,1]])\ny = np.array([[0],[1],[1],[0]])\n\nW1 = np.random.randn(2, 4)\nW2 = np.random.randn(4, 1)\n\nfor _ in range(5000):\n    h = sig(X @ W1)\n    out = sig(h @ W2)\n    err = y - out\n    d2 = err * dsig(out)\n    d1 = (d2 @ W2.T) * dsig(h)\n    W2 += 0.5 * (h.T @ d2)\n    W1 += 0.5 * (X.T @ d1)\n\nprint("XOR Predictions:\\n", np.round(out, 3))`
  },
  {
    title: '8. Self-Attention Head (Transformer Core)',
    category: 'AI',
    difficulty: 'Advanced',
    description: 'Implements Scaled Dot-Product Attention (Query, Key, Value) in pure NumPy.',
    techStack: ['Python', 'NumPy', 'Transformers'],
    language: 'python',
    sourceCode: `import numpy as np\n\ndef softmax(x):\n    e = np.exp(x - np.max(x, axis=-1, keepdims=True))\n    return e / np.sum(e, axis=-1, keepdims=True)\n\nnp.random.seed(7)\nseq_len, d_k = 3, 4\nQ = np.random.randn(seq_len, d_k)\nK = np.random.randn(seq_len, d_k)\nV = np.random.randn(seq_len, d_k)\n\nscores = (Q @ K.T) / np.sqrt(d_k)\nweights = softmax(scores)\ncontext = weights @ V\n\nprint("Attention Weights:\\n", np.round(weights, 3))\nprint("Contextualized Embeddings:\\n", np.round(context, 3))`
  },
  {
    title: '9. Q-Learning GridWorld Reinforcement Agent',
    category: 'AI',
    difficulty: 'Intermediate',
    description: 'Trains an RL agent via Bellman Q-table updates to reach a goal reward state.',
    techStack: ['Python', 'NumPy', 'RL'],
    language: 'python',
    sourceCode: `import numpy as np\n\nQ = np.zeros((5, 2))  # 5 states, actions: 0=Left, 1=Right\nlr, gamma = 0.8, 0.9\n\nfor episode in range(100):\n    state = 0\n    while state < 4:\n        action = 1 if np.random.rand() > 0.2 else 0\n        next_state = min(4, state + 1) if action == 1 else max(0, state - 1)\n        reward = 10 if next_state == 4 else -1\n        Q[state, action] += lr * (reward + gamma * np.max(Q[next_state]) - Q[state, action])\n        state = next_state\n\nprint("Learned Q-Table (Left vs Right):\\n", np.round(Q, 2))`
  },
  {
    title: '10. Naive Bayes Sentiment Classifier',
    category: 'AI',
    difficulty: 'Beginner',
    description: 'Classifies product reviews into positive or negative sentiment using Multinomial Naive Bayes.',
    techStack: ['Python', 'Scikit-Learn'],
    language: 'python',
    sourceCode: `from sklearn.feature_extraction.text import CountVectorizer\nfrom sklearn.naive_bayes import MultinomialNB\n\nreviews = ["Amazing camera and fast battery", "Terrible screen and slow", "Love this laptop", "Worst purchase ever"]\nlabels = [1, 0, 1, 0]\n\nvec = CountVectorizer()\nX = vec.fit_transform(reviews)\nclf = MultinomialNB().fit(X, labels)\n\ntest = vec.transform(["Fast laptop and amazing battery"])\nprint("Predicted Sentiment (1=Positive, 0=Negative):", clf.predict(test)[0])`
  },
  {
    title: '11. Document Chunker & RAG Context Builder',
    category: 'AI',
    difficulty: 'Intermediate',
    description: 'Splits long documents into overlapping chunks and formats grounded LLM prompts.',
    techStack: ['Python', 'RAG'],
    language: 'python',
    sourceCode: `def chunk_text(text, chunk_size=12, overlap=3):\n    words = text.split()\n    chunks = []\n    for i in range(0, len(words), chunk_size - overlap):\n        chunks.append(" ".join(words[i:i + chunk_size]))\n    return chunks\n\ndoc = "AI/ML Hub provides 30 courses and 30 runnable Python projects for students and developers worldwide."\nchunks = chunk_text(doc)\nfor idx, c in enumerate(chunks):\n    print(f"Chunk {idx+1}: {c}")`
  },
  {
    title: '12. AI Prompt Guardrail & PII Redactor',
    category: 'AI',
    difficulty: 'Intermediate',
    description: 'Sanitizes user prompts by masking emails and phone numbers before sending to external LLMs.',
    techStack: ['Python', 'AI Safety'],
    language: 'python',
    sourceCode: `import re\n\ndef redact_pii(prompt):\n    prompt = re.sub(r'[\\w.-]+@[\\w.-]+\\.\\w+', '[EMAIL_REDACTED]', prompt)\n    prompt = re.sub(r'\\b\\d{10}\\b', '[PHONE_REDACTED]', prompt)\n    return prompt\n\nraw = "Contact Rohini at rohini@example.com or 9876543210 for the AI demo."\nprint("Safe Prompt:", redact_pii(raw))`
  },
  {
    title: '13. Genetic Algorithm String Evolver',
    category: 'AI',
    difficulty: 'Intermediate',
    description: 'Evolutionary AI optimization using fitness selection, crossover, and mutation.',
    techStack: ['Python', 'Evolutionary AI'],
    language: 'python',
    sourceCode: `import random\n\ntarget = "AI HUB"\nchars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ "\npop = ["".join(random.choice(chars) for _ in target) for _ in range(60)]\n\nfor gen in range(1, 300):\n    pop.sort(key=lambda s: sum(a == b for a, b in zip(s, target)), reverse=True)\n    if pop[0] == target:\n        print(f"Evolved '{pop[0]}' in generation {gen}!")\n        break\n    parent = pop[0]\n    pop = ["".join(c if random.random() > 0.15 else random.choice(chars) for c in parent) for _ in range(60)]`
  },
  {
    title: '14. Subword Byte-Pair Tokenizer Demo',
    category: 'AI',
    difficulty: 'Advanced',
    description: 'Demonstrates how modern LLMs merge frequent character pairs into subword tokens.',
    techStack: ['Python', 'NLP'],
    language: 'python',
    sourceCode: `from collections import Counter\n\nvocab = {"l o w </w>": 5, "l o w e r </w>": 2, "n e w e s t </w>": 6}\npairs = Counter()\nfor word, freq in vocab.items():\n    symbols = word.split()\n    for i in range(len(symbols) - 1):\n        pairs[(symbols[i], symbols[i+1])] += freq\n\nbest_pair = pairs.most_common(1)[0]\nprint("Most Frequent Subword Pair to Merge:", best_pair)`
  },
  {
    title: '15. ReAct Tool-Calling AI Agent Loop',
    category: 'AI',
    difficulty: 'Advanced',
    description: 'Simulates an autonomous Thought -> Action -> Observation agent executing a calculator tool.',
    techStack: ['Python', 'AI Agents'],
    language: 'python',
    sourceCode: `def calculator_tool(expr):\n    return eval(expr, {"__builtins__": None}, {})\n\ndef react_agent(question):\n    print("Thought: I need to compute a math expression.")\n    expr = "42 * 19"\n    print(f"Action: calculator_tool('{expr}')")\n    obs = calculator_tool(expr)\n    print(f"Observation: {obs}")\n    return f"Final Answer: {obs}"\n\nprint(react_agent("What is 42 times 19?"))`
  },

  // 15 ML Projects
  {
    title: '1. House Price Prediction (Linear Regression)',
    category: 'ML',
    difficulty: 'Beginner',
    description: 'Predicts property prices from square footage and bedrooms using Scikit-Learn LinearRegression.',
    techStack: ['Python', 'Scikit-Learn', 'NumPy'],
    language: 'python',
    sourceCode: `import numpy as np\nfrom sklearn.linear_model import LinearRegression\n\n# Features: [Area in sq.ft, Bedrooms]\nX = np.array([[800, 1], [1200, 2], [1500, 3], [2000, 4], [2500, 4]])\ny = np.array([45, 70, 92, 125, 155])  # Price in Lakhs\n\nmodel = LinearRegression().fit(X, y)\npred = model.predict([[1800, 3]])[0]\nprint(f"Predicted Price for 1800 sq.ft (3 BHK): {pred:.2f} Lakhs")`
  },
  {
    title: '2. Iris Flower Species Classifier (Random Forest)',
    category: 'ML',
    difficulty: 'Beginner',
    description: 'Trains a Random Forest ensemble on the classic Iris dataset with train/test evaluation.',
    techStack: ['Python', 'Scikit-Learn'],
    language: 'python',
    sourceCode: `from sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.ensemble import RandomForestClassifier\n\niris = load_iris()\nX_train, X_test, y_train, y_test = train_test_split(iris.data, iris.target, test_size=0.2, random_state=42)\n\nclf = RandomForestClassifier(n_estimators=50, random_state=42).fit(X_train, y_train)\nprint(f"Random Forest Test Accuracy: {clf.score(X_test, y_test)*100:.2f}%")`
  },
  {
    title: '3. Customer Segmentation (K-Means Clustering)',
    category: 'ML',
    difficulty: 'Beginner',
    description: 'Groups retail shoppers into distinct behavioral clusters based on income and spending score.',
    techStack: ['Python', 'Scikit-Learn', 'NumPy'],
    language: 'python',
    sourceCode: `import numpy as np\nfrom sklearn.cluster import KMeans\n\n# [Annual Income ($k), Spending Score (1-100)]\ndata = np.array([[15, 39], [16, 81], [60, 50], [62, 52], [95, 88], [98, 15]])\nkmeans = KMeans(n_clusters=3, n_init=10, random_state=42).fit(data)\n\nfor pt, label in zip(data, kmeans.labels_):\n    print(f"Customer {pt} -> Cluster {label}")`
  },
  {
    title: '4. Breast Cancer Diagnosis (Logistic Regression + Scaler)',
    category: 'ML',
    difficulty: 'Intermediate',
    description: 'Leak-free Scikit-Learn Pipeline combining StandardScaler and LogisticRegression.',
    techStack: ['Python', 'Scikit-Learn', 'Pipeline'],
    language: 'python',
    sourceCode: `from sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.pipeline import make_pipeline\n\nX, y = load_breast_cancer(return_X_y=True)\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, random_state=42)\n\npipe = make_pipeline(StandardScaler(), LogisticRegression(max_iter=500))\npipe.fit(X_tr, y_tr)\nprint(f"Diagnostic Accuracy: {pipe.score(X_te, y_te)*100:.2f}%")`
  },
  {
    title: '5. Wine Quality Classifier (Support Vector Machine)',
    category: 'ML',
    difficulty: 'Intermediate',
    description: 'Uses an RBF-kernel SVM with feature scaling to classify chemical wine profiles.',
    techStack: ['Python', 'Scikit-Learn', 'SVM'],
    language: 'python',
    sourceCode: `from sklearn.datasets import load_wine\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.svm import SVC\nfrom sklearn.pipeline import make_pipeline\n\nX, y = load_wine(return_X_y=True)\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, random_state=42)\n\nmodel = make_pipeline(StandardScaler(), SVC(kernel='rbf', C=1.5)).fit(X_tr, y_tr)\nprint(f"SVM Wine Classification Accuracy: {model.score(X_te, y_te)*100:.2f}%")`
  },
  {
    title: '6. Dimensionality Reduction with PCA',
    category: 'ML',
    difficulty: 'Intermediate',
    description: 'Compresses 64-pixel handwritten digit images down to 10 principal components.',
    techStack: ['Python', 'Scikit-Learn', 'PCA'],
    language: 'python',
    sourceCode: `from sklearn.datasets import load_digits\nfrom sklearn.decomposition import PCA\n\ndigits = load_digits()\npca = PCA(n_components=10).fit(digits.data)\nreduced = pca.transform(digits.data)\n\nprint("Original Shape:", digits.data.shape)\nprint("Reduced Shape:", reduced.shape)\nprint(f"Total Variance Retained: {sum(pca.explained_variance_ratio_)*100:.2f}%")`
  },
  {
    title: '7. Anomaly & Fraud Detection (Isolation Forest)',
    category: 'ML',
    difficulty: 'Intermediate',
    description: 'Unsupervised outlier detection flagging abnormal transaction amounts.',
    techStack: ['Python', 'Scikit-Learn'],
    language: 'python',
    sourceCode: `import numpy as np\nfrom sklearn.ensemble import IsolationForest\n\ntransactions = np.array([[50], [55], [48], [62], [53], [49], [9500]])  # 9500 is fraud\niso = IsolationForest(contamination=0.15, random_state=42).fit(transactions)\npreds = iso.predict(transactions)  # -1 = Anomaly, 1 = Normal\n\nfor amt, p in zip(transactions.flatten(), preds):\n    print(f"Amount: \${amt} -> {'ALERT: Anomaly' if p == -1 else 'Normal'}")`
  },
  {
    title: '8. Gradient Boosting Regressor (Diabetes Progression)',
    category: 'ML',
    difficulty: 'Intermediate',
    description: 'Trains GradientBoostingRegressor and computes R-squared score on clinical features.',
    techStack: ['Python', 'Scikit-Learn'],
    language: 'python',
    sourceCode: `from sklearn.datasets import load_diabetes\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.ensemble import GradientBoostingRegressor\n\nX, y = load_diabetes(return_X_y=True)\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, random_state=42)\n\ngbr = GradientBoostingRegressor(n_estimators=100, learning_rate=0.05, random_state=42).fit(X_tr, y_tr)\nprint(f"Gradient Boosting R2 Score: {gbr.score(X_te, y_te):.3f}")`
  },
  {
    title: '9. K-Nearest Neighbors (k-NN) Classifier',
    category: 'ML',
    difficulty: 'Beginner',
    description: 'Distance-based instance classifier comparing k=3 vs k=7 neighbors.',
    techStack: ['Python', 'Scikit-Learn'],
    language: 'python',
    sourceCode: `from sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\n\nX, y = load_iris(return_X_y=True)\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.3, random_state=42)\n\nfor k in [3, 7]:\n    knn = KNeighborsClassifier(n_neighbors=k).fit(X_tr, y_tr)\n    print(f"k={k} Accuracy: {knn.score(X_te, y_te)*100:.2f}%")`
  },
  {
    title: '10. K-Fold Cross-Validation Evaluator',
    category: 'ML',
    difficulty: 'Beginner',
    description: 'Computes 5-fold cross-validated accuracy and standard deviation to prevent single-split luck.',
    techStack: ['Python', 'Scikit-Learn'],
    language: 'python',
    sourceCode: `from sklearn.datasets import load_wine\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.model_selection import cross_val_score\n\nX, y = load_wine(return_X_y=True)\nscores = cross_val_score(RandomForestClassifier(random_state=42), X, y, cv=5)\nprint("5-Fold Scores:", scores.round(3))\nprint(f"Mean Accuracy: {scores.mean()*100:.2f}% (+/- {scores.std()*100:.2f}%)")`
  },
  {
    title: '11. Ridge vs. Lasso Regularization Comparison',
    category: 'ML',
    difficulty: 'Intermediate',
    description: 'Demonstrates how L1 (Lasso) zeroes out noisy features while L2 (Ridge) shrinks coefficients.',
    techStack: ['Python', 'Scikit-Learn', 'NumPy'],
    language: 'python',
    sourceCode: `import numpy as np\nfrom sklearn.linear_model import Ridge, Lasso\n\nnp.random.seed(0)\nX = np.random.randn(50, 4)\ny = 3 * X[:, 0] - 2 * X[:, 1] + np.random.randn(50) * 0.2  # Only first 2 features matter\n\nridge = Ridge(alpha=1.0).fit(X, y)\nlasso = Lasso(alpha=0.3).fit(X, y)\n\nprint("Ridge Coefs:", np.round(ridge.coef_, 3))\nprint("Lasso Coefs:", np.round(lasso.coef_, 3))`
  },
  {
    title: '12. DBSCAN Density-Based Spatial Clustering',
    category: 'ML',
    difficulty: 'Intermediate',
    description: 'Discovers arbitrary-shaped clusters and automatically labels noise points as -1.',
    techStack: ['Python', 'Scikit-Learn', 'NumPy'],
    language: 'python',
    sourceCode: `import numpy as np\nfrom sklearn.cluster import DBSCAN\n\npts = np.array([[1,2], [1.2,2.1], [0.9,1.8], [8,8], [8.2,8.1], [25,30]])\nlabels = DBSCAN(eps=1.0, min_samples=2).fit_predict(pts)\nprint("DBSCAN Cluster Labels (-1 = Noise):", labels)`
  },
  {
    title: '13. Cosine Item-Based Movie Recommender',
    category: 'ML',
    difficulty: 'Intermediate',
    description: 'Recommends similar movies based on user rating vectors.',
    techStack: ['Python', 'Scikit-Learn', 'NumPy'],
    language: 'python',
    sourceCode: `import numpy as np\nfrom sklearn.metrics.pairwise import cosine_similarity\n\nmovies = ["Inception", "Interstellar", "The Notebook", "Titanic"]\n# Columns: [Sci-Fi, Action, Romance]\nfeatures = np.array([[1, 1, 0], [1, 0.8, 0.1], [0, 0, 1], [0, 0.2, 1]])\n\nsim = cosine_similarity(features)\ninception_scores = sim[0]\nrec_idx = np.argsort(inception_scores)[::-1][1]\nprint(f"Because you watched Inception -> Recommended: {movies[rec_idx]} (Score: {inception_scores[rec_idx]:.2f})")`
  },
  {
    title: '14. GridSearchCV Hyperparameter Optimizer',
    category: 'ML',
    difficulty: 'Advanced',
    description: 'Exhaustively searches optimal tree depth and estimator count using cross-validation.',
    techStack: ['Python', 'Scikit-Learn'],
    language: 'python',
    sourceCode: `from sklearn.datasets import load_iris\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.model_selection import GridSearchCV\n\nX, y = load_iris(return_X_y=True)\ngrid = GridSearchCV(RandomForestClassifier(random_state=42), {'max_depth': [2, 4, None], 'n_estimators': [20, 50]}, cv=3)\ngrid.fit(X, y)\n\nprint("Best Parameters:", grid.best_params_)\nprint(f"Best CV Score: {grid.best_score_*100:.2f}%")`
  },
  {
    title: '15. Multi-Layer Perceptron (MLPClassifier) Neural Net',
    category: 'ML',
    difficulty: 'Advanced',
    description: 'Trains a Scikit-Learn feed-forward neural network on handwritten digit recognition.',
    techStack: ['Python', 'Scikit-Learn'],
    language: 'python',
    sourceCode: `from sklearn.datasets import load_digits\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\n\nX, y = load_digits(return_X_y=True)\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, random_state=42)\n\nmlp = MLPClassifier(hidden_layer_sizes=(64, 32), max_iter=300, random_state=42).fit(X_tr, y_tr)\nprint(f"MLP Digit Recognition Accuracy: {mlp.score(X_te, y_te)*100:.2f}%")`
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for seeding enriched content...');

    await Promise.all([
      TopicContent.deleteMany({}),
      Tool.deleteMany({}),
      Course.deleteMany({}),
      Project.deleteMany({})
    ]);

    await TopicContent.insertMany(overviews);
    await Tool.insertMany(tools);
    await Course.insertMany(courses);
    await Project.insertMany(projects);

    console.log('Seeded Enriched Content: AI & ML Overviews, 30 Tools, 30 Courses (15 AI + 15 ML), and 30 Projects (15 AI + 15 ML)!');
    process.exit(0);
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
}

seedDatabase();