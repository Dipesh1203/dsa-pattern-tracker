// Auto-generated verbatim from AI_Engineering_Mastery_Tracker.xlsx
// Row counts: 91 Roadmap Tracker, 32 Free Resources, 36 Research Papers, 14 Projects.
import type {
  AiPaperItem,
  AiProjectItem,
  AiResourceItem,
  AiSubtopic,
} from './aiTypes';

export const aiPhases: string[] = [
  "0 Foundations",
  "1 Retrieval",
  "2 Agentic",
  "3 Evaluation & Trust",
  "4 Production",
  "5 Frontier & Proof",
  "6 Interview"
];

export const aiLevels: string[] = [
  "L0",
  "L1",
  "L2",
  "L3",
  "L4",
  "L5",
  "L6",
  "L7",
  "L8",
  "L9",
  "L10",
  "L11",
  "L12",
  "L13",
  "L14",
  "L15"
];

export const aiTopics: string[] = [
  "Python for AI engineering",
  "Async Python",
  "HTTP & API fundamentals",
  "Git, testing & debugging",
  "SQL and data formats",
  "Docker & Linux",
  "Backend essentials",
  "Linear algebra",
  "Calculus & optimization",
  "Probability & statistics",
  "Machine learning basics",
  "Classical ML",
  "History of AI",
  "Deep learning & NLP history",
  "Neural network fundamentals",
  "Backpropagation & training",
  "PyTorch essentials",
  "RNNs, LSTMs & sequence models",
  "CNNs",
  "Tokenization & text representation",
  "Language modeling",
  "Attention from first principles",
  "Transformer architecture",
  "LLM pretraining & scaling",
  "Sampling & generation",
  "Inference mechanics",
  "Model APIs & providers",
  "Messages, streaming & structured output",
  "Tool/function calling",
  "Reliability & orchestration",
  "Prompt fundamentals",
  "Reasoning & decomposition",
  "Prompt testing & optimization",
  "Embedding fundamentals",
  "Vector indexing & databases",
  "RAG architecture",
  "Document processing & chunking",
  "Retrieval strategies",
  "Reranking & advanced retrieval",
  "RAG evaluation",
  "RAG architectures",
  "Agents from first principles",
  "Tool use & function execution",
  "Planning & execution patterns",
  "Agent frameworks",
  "Multi-agent orchestration",
  "Model Context Protocol",
  "Computer-use agents",
  "Context window management",
  "Summarization & compaction",
  "Agent memory systems",
  "Data collection & context sources",
  "LLM evaluation design",
  "Evaluators & metrics",
  "Agent & tool-use evaluations",
  "Continuous evaluation",
  "Threat modeling for LLM apps",
  "Prompt injection & data leakage",
  "Guardrails & safe tool execution",
  "Privacy, fairness & governance",
  "AI system design fundamentals",
  "Model routing & cascading",
  "Latency, throughput & cost",
  "Scalable data & service architecture",
  "Tracing & observability",
  "Monitoring & incident response",
  "Experiment & prompt management",
  "CI/CD & deployment",
  "Cloud AI platforms",
  "Open-weight model hosting",
  "Inference optimization",
  "Vision & image models",
  "Audio & speech",
  "Video & real-time multimodal",
  "Multimodal RAG & agents",
  "When to fine-tune",
  "Supervised fine-tuning",
  "PEFT, LoRA & QLoRA",
  "Preference optimization & RLHF",
  "RL fine-tuning & writing evals",
  "Agent framework from scratch",
  "Devin-style software engineering agent",
  "Memory framework",
  "Production RAG application",
  "RL fine-tuning + evaluation project",
  "Multimodal assistant",
  "AI engineering fundamentals",
  "AI system design interviews",
  "Debugging & scenario interviews",
  "Portfolio, communication & career"
];

export const aiSubtopics: AiSubtopic[] = [
  {
    "id": "ai-r-02",
    "workbookRow": 2,
    "phase": "0 Foundations",
    "level": "L0",
    "module": "Programming & Python",
    "topic": "Python for AI engineering",
    "subtopic": "Syntax, functions, classes, modules, exceptions, comprehensions",
    "outcome": "Write clean modular Python for AI services.",
    "resources": [
      {
        "label": "docs.python.org/3/tutorial",
        "url": "https://docs.python.org/3/tutorial/",
        "type": "Docs"
      },
      {
        "label": "youtube.com/@Coreyms",
        "url": "https://www.youtube.com/@Coreyms",
        "type": "Video"
      }
    ],
    "papers": [],
    "task": "Build a CLI utility with tests",
    "priority": "Core",
    "defaultEffortHours": 3,
    "prerequisiteIds": []
  },
  {
    "id": "ai-r-03",
    "workbookRow": 3,
    "phase": "0 Foundations",
    "level": "L0",
    "module": "Programming & Python",
    "topic": "Python for AI engineering",
    "subtopic": "Typing, dataclasses, Pydantic, iterators, generators, decorators, context managers",
    "outcome": "Use typed data contracts and reusable Python abstractions.",
    "resources": [
      {
        "label": "docs.python.org/3/library",
        "url": "https://docs.python.org/3/library/typing.html",
        "type": "Docs"
      },
      {
        "label": "docs.pydantic.dev/latest",
        "url": "https://docs.pydantic.dev/latest/",
        "type": "Docs"
      }
    ],
    "papers": [],
    "task": "Create validated request/response models",
    "priority": "Core",
    "defaultEffortHours": 3,
    "prerequisiteIds": [
      "ai-r-02"
    ]
  },
  {
    "id": "ai-r-04",
    "workbookRow": 4,
    "phase": "0 Foundations",
    "level": "L0",
    "module": "Async & APIs",
    "topic": "Async Python",
    "subtopic": "async/await, event loop, tasks, concurrency, cancellation, timeouts",
    "outcome": "Build non-blocking I/O services and understand concurrency limits.",
    "resources": [
      {
        "label": "docs.python.org/3/library",
        "url": "https://docs.python.org/3/library/asyncio.html",
        "type": "Docs"
      },
      {
        "label": "fastapi.tiangolo.com/async",
        "url": "https://fastapi.tiangolo.com/async/",
        "type": "Guide"
      }
    ],
    "papers": [],
    "task": "Concurrent API fan-out with timeout handling",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-03"
    ]
  },
  {
    "id": "ai-r-05",
    "workbookRow": 5,
    "phase": "0 Foundations",
    "level": "L0",
    "module": "Software engineering",
    "topic": "HTTP & API fundamentals",
    "subtopic": "HTTP methods, status codes, headers, REST, JSON, pagination, idempotency",
    "outcome": "Design predictable APIs for model-backed applications.",
    "resources": [
      {
        "label": "developer.mozilla.org/en-US/docs",
        "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP",
        "type": "Docs"
      },
      {
        "label": "fastapi.tiangolo.com/tutorial",
        "url": "https://fastapi.tiangolo.com/tutorial/",
        "type": "Docs"
      }
    ],
    "papers": [],
    "task": "Build a REST API with pagination and idempotency",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-02"
    ]
  },
  {
    "id": "ai-r-06",
    "workbookRow": 6,
    "phase": "0 Foundations",
    "level": "L0",
    "module": "Software engineering",
    "topic": "Git, testing & debugging",
    "subtopic": "Git branches, PRs, unit/integration tests, pytest, logging, debugging",
    "outcome": "Develop safely with automated tests and reproducible debugging.",
    "resources": [
      {
        "label": "docs.pytest.org",
        "url": "https://docs.pytest.org/",
        "type": "Docs"
      },
      {
        "label": "git-scm.com/book/en",
        "url": "https://git-scm.com/book/en/v2",
        "type": "Book"
      }
    ],
    "papers": [],
    "task": "Test a small Python service",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-02"
    ]
  },
  {
    "id": "ai-r-07",
    "workbookRow": 7,
    "phase": "0 Foundations",
    "level": "L0",
    "module": "Data & storage",
    "topic": "SQL and data formats",
    "subtopic": "SQL joins, indexes, transactions, migrations, JSON, JSONL, CSV, Parquet",
    "outcome": "Store and query application data and AI datasets correctly.",
    "resources": [
      {
        "label": "sqlbolt.com",
        "url": "https://sqlbolt.com/",
        "type": "Course"
      },
      {
        "label": "postgresql.org/docs",
        "url": "https://www.postgresql.org/docs/",
        "type": "Docs"
      },
      {
        "label": "parquet.apache.org/docs",
        "url": "https://parquet.apache.org/docs/",
        "type": "Docs"
      }
    ],
    "papers": [],
    "task": "Design schema for an AI document app",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-02"
    ]
  },
  {
    "id": "ai-r-08",
    "workbookRow": 8,
    "phase": "0 Foundations",
    "level": "L0",
    "module": "Deployment basics",
    "topic": "Docker & Linux",
    "subtopic": "Linux CLI, processes, environment variables, Docker images, containers, volumes",
    "outcome": "Package an application reproducibly.",
    "resources": [
      {
        "label": "docs.docker.com/get-started",
        "url": "https://docs.docker.com/get-started/",
        "type": "Docs"
      },
      {
        "label": "missing.csail.mit.edu",
        "url": "https://missing.csail.mit.edu/",
        "type": "Course"
      }
    ],
    "papers": [],
    "task": "Dockerize a FastAPI app",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-05",
      "ai-r-06"
    ]
  },
  {
    "id": "ai-r-09",
    "workbookRow": 9,
    "phase": "0 Foundations",
    "level": "L0",
    "module": "Backend reliability",
    "topic": "Backend essentials",
    "subtopic": "Auth, secrets, caching, queues, retries, rate limits, background jobs",
    "outcome": "Build reliable services around model calls.",
    "resources": [
      {
        "label": "fastapi.tiangolo.com",
        "url": "https://fastapi.tiangolo.com/",
        "type": "Guide"
      },
      {
        "label": "redis.io/docs/latest",
        "url": "https://redis.io/docs/latest/",
        "type": "Docs"
      },
      {
        "label": "docs.celeryq.dev",
        "url": "https://docs.celeryq.dev/",
        "type": "Docs"
      }
    ],
    "papers": [],
    "task": "Add auth, Redis cache and background worker",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-05",
      "ai-r-07",
      "ai-r-08"
    ]
  },
  {
    "id": "ai-r-10",
    "workbookRow": 10,
    "phase": "0 Foundations",
    "level": "L0",
    "module": "Math foundations",
    "topic": "Linear algebra",
    "subtopic": "Vectors, matrices, dot products, matrix multiplication, norms, eigen concepts",
    "outcome": "Understand embeddings, attention and neural network operations.",
    "resources": [
      {
        "label": "3blue1brown.com/topics/linear-algebra",
        "url": "https://www.3blue1brown.com/topics/linear-algebra",
        "type": "Guide"
      },
      {
        "label": "cs229.stanford.edu",
        "url": "https://cs229.stanford.edu/",
        "type": "Course"
      }
    ],
    "papers": [],
    "task": "Implement cosine similarity with NumPy",
    "priority": "Core",
    "defaultEffortHours": 3,
    "prerequisiteIds": [
      "ai-r-02"
    ]
  },
  {
    "id": "ai-r-11",
    "workbookRow": 11,
    "phase": "0 Foundations",
    "level": "L0",
    "module": "Math foundations",
    "topic": "Calculus & optimization",
    "subtopic": "Derivatives, chain rule, partial derivatives, gradients, gradient descent",
    "outcome": "Understand backpropagation and model training.",
    "resources": [
      {
        "label": "3blue1brown.com/topics/calculus",
        "url": "https://www.3blue1brown.com/topics/calculus",
        "type": "Guide"
      },
      {
        "label": "d2l.ai",
        "url": "https://d2l.ai/",
        "type": "Book"
      }
    ],
    "papers": [],
    "task": "Implement gradient descent for linear regression",
    "priority": "Core",
    "defaultEffortHours": 3,
    "prerequisiteIds": [
      "ai-r-10"
    ]
  },
  {
    "id": "ai-r-12",
    "workbookRow": 12,
    "phase": "0 Foundations",
    "level": "L0",
    "module": "Math foundations",
    "topic": "Probability & statistics",
    "subtopic": "Conditional probability, Bayes, distributions, expectation, variance, sampling",
    "outcome": "Reason about uncertainty, metrics and evaluation.",
    "resources": [
      {
        "label": "seeing-theory.brown.edu",
        "url": "https://seeing-theory.brown.edu/",
        "type": "Guide"
      },
      {
        "label": "khanacademy.org/math/statistics-probability",
        "url": "https://www.khanacademy.org/math/statistics-probability",
        "type": "Course"
      }
    ],
    "papers": [],
    "task": "Simulate sampling and confidence intervals",
    "priority": "Core",
    "defaultEffortHours": 3,
    "prerequisiteIds": [
      "ai-r-10"
    ]
  },
  {
    "id": "ai-r-13",
    "workbookRow": 13,
    "phase": "0 Foundations",
    "level": "L0",
    "module": "ML foundations",
    "topic": "Machine learning basics",
    "subtopic": "Supervised/unsupervised learning, train/validation/test, leakage, bias-variance",
    "outcome": "Understand the ML lifecycle and avoid invalid experiments.",
    "resources": [
      {
        "label": "developers.google.com/machine-learning/crash-co...",
        "url": "https://developers.google.com/machine-learning/crash-course",
        "type": "Course"
      },
      {
        "label": "scikit-learn.org/stable/user_guide.html",
        "url": "https://scikit-learn.org/stable/user_guide.html",
        "type": "Docs"
      }
    ],
    "papers": [],
    "task": "Train and evaluate a baseline classifier",
    "priority": "Core",
    "defaultEffortHours": 3,
    "prerequisiteIds": [
      "ai-r-10",
      "ai-r-12"
    ]
  },
  {
    "id": "ai-r-14",
    "workbookRow": 14,
    "phase": "0 Foundations",
    "level": "L0",
    "module": "ML foundations",
    "topic": "Classical ML",
    "subtopic": "Regression, classification, trees, ensembles, clustering, feature engineering",
    "outcome": "Know when a classical model is sufficient.",
    "resources": [
      {
        "label": "scikit-learn.org/stable/tutorial",
        "url": "https://scikit-learn.org/stable/tutorial/index.html",
        "type": "Docs"
      },
      {
        "label": "statlearning.com",
        "url": "https://www.statlearning.com/",
        "type": "Book"
      }
    ],
    "papers": [],
    "task": "Compare logistic regression, random forest and XGBoost",
    "priority": "Core",
    "defaultEffortHours": 3,
    "prerequisiteIds": [
      "ai-r-13"
    ]
  },
  {
    "id": "ai-r-15",
    "workbookRow": 15,
    "phase": "0 Foundations",
    "level": "L1",
    "module": "AI history & concepts",
    "topic": "History of AI",
    "subtopic": "Symbolic AI, expert systems, AI winters, statistical ML, deep learning, foundation models",
    "outcome": "Explain how the field evolved into modern generative AI.",
    "resources": [
      {
        "label": "ibm.com/think/topics",
        "url": "https://www.ibm.com/think/topics/history-of-artificial-intelligence",
        "type": "Guide"
      },
      {
        "label": "deeplearningbook.org",
        "url": "https://www.deeplearningbook.org/",
        "type": "Book"
      }
    ],
    "papers": [],
    "task": "Create a concise AI timeline",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": []
  },
  {
    "id": "ai-r-16",
    "workbookRow": 16,
    "phase": "0 Foundations",
    "level": "L1",
    "module": "AI history & concepts",
    "topic": "Deep learning & NLP history",
    "subtopic": "Perceptrons, multilayer networks, backpropagation, word embeddings, sequence models",
    "outcome": "Connect neural network advances to modern NLP.",
    "resources": [
      {
        "label": "deeplearningbook.org",
        "url": "https://www.deeplearningbook.org/",
        "type": "Book"
      },
      {
        "label": "web.stanford.edu/class/cs224n",
        "url": "https://web.stanford.edu/class/cs224n/",
        "type": "Course"
      }
    ],
    "papers": [
      {
        "citation": "Rumelhart et al. (1986), Learning representations by back-propagating errors",
        "url": "https://www.nature.com/articles/323533a0"
      }
    ],
    "task": "Explain backpropagation and word embeddings",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-15",
      "ai-r-11"
    ]
  },
  {
    "id": "ai-r-17",
    "workbookRow": 17,
    "phase": "0 Foundations",
    "level": "L1",
    "module": "Neural networks",
    "topic": "Neural network fundamentals",
    "subtopic": "Neuron, layers, weights, biases, activations, loss functions, initialization",
    "outcome": "Explain and implement a small neural network.",
    "resources": [
      {
        "label": "youtube.com/@AndrejKarpathy",
        "url": "https://www.youtube.com/@AndrejKarpathy",
        "type": "Video"
      },
      {
        "label": "pytorch.org/tutorials/beginner",
        "url": "https://pytorch.org/tutorials/beginner/basics/intro.html",
        "type": "Docs"
      }
    ],
    "papers": [
      {
        "citation": "Goodfellow et al., Deep Learning",
        "url": "https://www.deeplearningbook.org/"
      }
    ],
    "task": "Implement an MLP from scratch with NumPy",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-10",
      "ai-r-11"
    ]
  },
  {
    "id": "ai-r-18",
    "workbookRow": 18,
    "phase": "0 Foundations",
    "level": "L1",
    "module": "Neural networks",
    "topic": "Backpropagation & training",
    "subtopic": "Computational graphs, chain rule, backprop, SGD, momentum, Adam, regularization",
    "outcome": "Train networks and diagnose convergence issues.",
    "resources": [
      {
        "label": "pytorch.org/tutorials/beginner",
        "url": "https://pytorch.org/tutorials/beginner/basics/optimization_tutorial.html",
        "type": "Docs"
      },
      {
        "label": "d2l.ai",
        "url": "https://d2l.ai/",
        "type": "Book"
      }
    ],
    "papers": [
      {
        "citation": "Kingma & Ba, Adam",
        "url": "https://arxiv.org/abs/1412.6980"
      }
    ],
    "task": "Train an MLP and plot loss curves",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-17"
    ]
  },
  {
    "id": "ai-r-19",
    "workbookRow": 19,
    "phase": "0 Foundations",
    "level": "L1",
    "module": "PyTorch",
    "topic": "PyTorch essentials",
    "subtopic": "Tensors, broadcasting, autograd, nn.Module, Dataset, DataLoader, optimizers",
    "outcome": "Build training loops using PyTorch.",
    "resources": [
      {
        "label": "pytorch.org/tutorials",
        "url": "https://pytorch.org/tutorials/",
        "type": "Docs"
      },
      {
        "label": "huggingface.co/learn",
        "url": "https://huggingface.co/learn",
        "type": "Course"
      }
    ],
    "papers": [
      {
        "citation": "Paszke et al., PyTorch",
        "url": "https://arxiv.org/abs/1912.01703"
      }
    ],
    "task": "Train an image or tabular classifier",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-03",
      "ai-r-18"
    ]
  },
  {
    "id": "ai-r-20",
    "workbookRow": 20,
    "phase": "0 Foundations",
    "level": "L1",
    "module": "Deep learning architectures",
    "topic": "RNNs, LSTMs & sequence models",
    "subtopic": "Sequence modeling, hidden states, vanishing gradients, BPTT, LSTM, GRU, seq2seq",
    "outcome": "Understand why attention replaced many recurrent NLP architectures.",
    "resources": [
      {
        "label": "web.stanford.edu/class/cs224n",
        "url": "https://web.stanford.edu/class/cs224n/",
        "type": "Course"
      },
      {
        "label": "d2l.ai",
        "url": "https://d2l.ai/",
        "type": "Book"
      }
    ],
    "papers": [
      {
        "citation": "Hochreiter & Schmidhuber, LSTM",
        "url": "https://www.bioinf.jku.at/publications/older/2604.pdf"
      }
    ],
    "task": "Implement a small character-level RNN",
    "priority": "Optional depth",
    "defaultEffortHours": 4,
    "prerequisiteIds": [
      "ai-r-19"
    ]
  },
  {
    "id": "ai-r-21",
    "workbookRow": 21,
    "phase": "0 Foundations",
    "level": "L1",
    "module": "Deep learning architectures",
    "topic": "CNNs",
    "subtopic": "Convolution, kernels, padding, stride, pooling, feature maps, residual blocks",
    "outcome": "Understand image feature extraction and vision backbones.",
    "resources": [
      {
        "label": "cs231n.github.io",
        "url": "https://cs231n.github.io/",
        "type": "Course"
      },
      {
        "label": "pytorch.org/tutorials",
        "url": "https://pytorch.org/tutorials/",
        "type": "Docs"
      }
    ],
    "papers": [
      {
        "citation": "He et al., Deep Residual Learning",
        "url": "https://arxiv.org/abs/1512.03385"
      }
    ],
    "task": "Train a small CNN",
    "priority": "Optional depth",
    "defaultEffortHours": 4,
    "prerequisiteIds": [
      "ai-r-19"
    ]
  },
  {
    "id": "ai-r-22",
    "workbookRow": 22,
    "phase": "0 Foundations",
    "level": "L1",
    "module": "NLP foundations",
    "topic": "Tokenization & text representation",
    "subtopic": "Normalization, subwords, BPE, WordPiece, SentencePiece, token IDs, vocabularies",
    "outcome": "Explain how text becomes model input.",
    "resources": [
      {
        "label": "huggingface.co/learn/nlp-course",
        "url": "https://huggingface.co/learn/nlp-course/chapter6/1",
        "type": "Course"
      },
      {
        "label": "github.com/google/sentencepiece",
        "url": "https://github.com/google/sentencepiece",
        "type": "Repo"
      }
    ],
    "papers": [
      {
        "citation": "Sennrich et al., Neural Machine Translation of Rare Words",
        "url": "https://arxiv.org/abs/1508.07909"
      }
    ],
    "task": "Train/inspect a tokenizer and compare token counts",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-03"
    ]
  },
  {
    "id": "ai-r-23",
    "workbookRow": 23,
    "phase": "0 Foundations",
    "level": "L1",
    "module": "NLP foundations",
    "topic": "Language modeling",
    "subtopic": "N-grams, perplexity, next-token prediction, embeddings, positional information",
    "outcome": "Understand the objective behind autoregressive LLMs.",
    "resources": [
      {
        "label": "web.stanford.edu/class/cs224n",
        "url": "https://web.stanford.edu/class/cs224n/",
        "type": "Course"
      },
      {
        "label": "huggingface.co/learn/llm-course",
        "url": "https://huggingface.co/learn/llm-course",
        "type": "Course"
      }
    ],
    "papers": [
      {
        "citation": "Bengio et al., A Neural Probabilistic Language Model",
        "url": "https://www.jmlr.org/papers/v3/bengio03a.html"
      }
    ],
    "task": "Build a tiny character language model",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-12",
      "ai-r-22"
    ]
  },
  {
    "id": "ai-r-24",
    "workbookRow": 24,
    "phase": "0 Foundations",
    "level": "L1",
    "module": "Transformers",
    "topic": "Attention from first principles",
    "subtopic": "Queries, keys, values, scaled dot-product, masking, softmax, attention weights",
    "outcome": "Derive and code self-attention.",
    "resources": [
      {
        "label": "jalammar.github.io/illustrated-transformer",
        "url": "https://jalammar.github.io/illustrated-transformer/",
        "type": "Guide"
      },
      {
        "label": "youtube.com/@AndrejKarpathy",
        "url": "https://www.youtube.com/@AndrejKarpathy",
        "type": "Video"
      }
    ],
    "papers": [
      {
        "citation": "Vaswani et al., Attention Is All You Need",
        "url": "https://arxiv.org/abs/1706.03762"
      }
    ],
    "task": "Code single-head and multi-head attention",
    "priority": "Core",
    "defaultEffortHours": 3,
    "prerequisiteIds": [
      "ai-r-19",
      "ai-r-23"
    ]
  },
  {
    "id": "ai-r-25",
    "workbookRow": 25,
    "phase": "0 Foundations",
    "level": "L1",
    "module": "Transformers",
    "topic": "Transformer architecture",
    "subtopic": "Encoder/decoder, decoder-only, residuals, layer norm, FFN, positional encoding",
    "outcome": "Trace data through a transformer block.",
    "resources": [
      {
        "label": "jalammar.github.io/illustrated-transformer",
        "url": "https://jalammar.github.io/illustrated-transformer/",
        "type": "Guide"
      },
      {
        "label": "huggingface.co/learn/llm-course",
        "url": "https://huggingface.co/learn/llm-course",
        "type": "Course"
      }
    ],
    "papers": [
      {
        "citation": "Vaswani et al.",
        "url": "https://arxiv.org/abs/1706.03762"
      }
    ],
    "task": "Implement a minimal transformer block",
    "priority": "Core",
    "defaultEffortHours": 3,
    "prerequisiteIds": [
      "ai-r-24"
    ]
  },
  {
    "id": "ai-r-26",
    "workbookRow": 26,
    "phase": "0 Foundations",
    "level": "L1",
    "module": "Transformers",
    "topic": "LLM pretraining & scaling",
    "subtopic": "Pretraining data, objectives, compute, scaling laws, emergent behavior, data quality",
    "outcome": "Understand how foundation models are trained and their limitations.",
    "resources": [
      {
        "label": "huggingface.co/learn/llm-course",
        "url": "https://huggingface.co/learn/llm-course",
        "type": "Course"
      },
      {
        "label": "youtube.com/@AndrejKarpathy",
        "url": "https://www.youtube.com/@AndrejKarpathy",
        "type": "Video"
      }
    ],
    "papers": [
      {
        "citation": "Kaplan et al., Scaling Laws",
        "url": "https://arxiv.org/abs/2001.08361"
      },
      {
        "citation": "Hoffmann et al., Chinchilla",
        "url": "https://arxiv.org/abs/2203.15556"
      }
    ],
    "task": "Estimate token/compute requirements conceptually",
    "priority": "Core",
    "defaultEffortHours": 3,
    "prerequisiteIds": [
      "ai-r-25"
    ]
  },
  {
    "id": "ai-r-27",
    "workbookRow": 27,
    "phase": "0 Foundations",
    "level": "L1",
    "module": "LLM inference",
    "topic": "Sampling & generation",
    "subtopic": "Greedy, temperature, top-k, top-p, repetition penalty, stop sequences, logits",
    "outcome": "Control generation and understand decoding trade-offs.",
    "resources": [
      {
        "label": "huggingface.co/docs/transformers",
        "url": "https://huggingface.co/docs/transformers/generation_strategies",
        "type": "Docs"
      },
      {
        "label": "platform.openai.com/docs/guides",
        "url": "https://platform.openai.com/docs/guides/text-generation",
        "type": "Docs"
      }
    ],
    "papers": [
      {
        "citation": "Holtzman et al., The Curious Case of Neural Text Degeneration",
        "url": "https://arxiv.org/abs/1904.09751"
      }
    ],
    "task": "Compare decoding strategies on fixed prompts",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-25"
    ]
  },
  {
    "id": "ai-r-28",
    "workbookRow": 28,
    "phase": "0 Foundations",
    "level": "L1",
    "module": "LLM inference",
    "topic": "Inference mechanics",
    "subtopic": "Prefill/decode, context window, tokens/sec, TTFT, throughput, batching",
    "outcome": "Measure model serving performance.",
    "resources": [
      {
        "label": "huggingface.co/docs/transformers",
        "url": "https://huggingface.co/docs/transformers/main_classes/text_generation",
        "type": "Docs"
      },
      {
        "label": "docs.vllm.ai",
        "url": "https://docs.vllm.ai/",
        "type": "Docs"
      }
    ],
    "papers": [],
    "task": "Benchmark a local/open model",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-27"
    ]
  },
  {
    "id": "ai-r-29",
    "workbookRow": 29,
    "phase": "0 Foundations",
    "level": "L2",
    "module": "LLM APIs",
    "topic": "Model APIs & providers",
    "subtopic": "Hosted vs open-weight models, API keys, model selection, limits, provider abstraction",
    "outcome": "Choose models based on task, latency, quality and cost.",
    "resources": [
      {
        "label": "platform.openai.com/docs",
        "url": "https://platform.openai.com/docs",
        "type": "Docs"
      },
      {
        "label": "docs.anthropic.com",
        "url": "https://docs.anthropic.com/",
        "type": "Docs"
      },
      {
        "label": "ai.google.dev/gemini-api/docs",
        "url": "https://ai.google.dev/gemini-api/docs",
        "type": "Docs"
      }
    ],
    "papers": [],
    "task": "Create provider-agnostic model adapter",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-04",
      "ai-r-05"
    ]
  },
  {
    "id": "ai-r-30",
    "workbookRow": 30,
    "phase": "0 Foundations",
    "level": "L2",
    "module": "LLM APIs",
    "topic": "Messages, streaming & structured output",
    "subtopic": "System/user/assistant messages, streaming chunks, JSON schema, constrained output",
    "outcome": "Build robust model interfaces.",
    "resources": [
      {
        "label": "platform.openai.com/docs/guides",
        "url": "https://platform.openai.com/docs/guides/structured-outputs",
        "type": "Docs"
      },
      {
        "label": "docs.anthropic.com",
        "url": "https://docs.anthropic.com/",
        "type": "Docs"
      }
    ],
    "papers": [],
    "task": "Streaming API with Pydantic validation",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-29"
    ]
  },
  {
    "id": "ai-r-31",
    "workbookRow": 31,
    "phase": "0 Foundations",
    "level": "L2",
    "module": "LLM APIs",
    "topic": "Tool/function calling",
    "subtopic": "Tool schemas, tool choice, arguments, validation, execution loop, error handling",
    "outcome": "Connect models to deterministic application functions.",
    "resources": [
      {
        "label": "platform.openai.com/docs/guides",
        "url": "https://platform.openai.com/docs/guides/function-calling",
        "type": "Docs"
      },
      {
        "label": "ai.google.dev/gemini-api/docs",
        "url": "https://ai.google.dev/gemini-api/docs/function-calling",
        "type": "Docs"
      }
    ],
    "papers": [
      {
        "citation": "Schick et al., Toolformer",
        "url": "https://arxiv.org/abs/2302.04761"
      }
    ],
    "task": "Build a weather/search-style tool loop using mock tools",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-30"
    ]
  },
  {
    "id": "ai-r-32",
    "workbookRow": 32,
    "phase": "0 Foundations",
    "level": "L2",
    "module": "LLM APIs",
    "topic": "Reliability & orchestration",
    "subtopic": "Retries, exponential backoff, timeouts, fallbacks, concurrency, rate limits, token budgets",
    "outcome": "Make multi-call workflows resilient.",
    "resources": [
      {
        "label": "cookbook.openai.com",
        "url": "https://cookbook.openai.com/",
        "type": "Guide"
      },
      {
        "label": "platform.openai.com/docs/guides",
        "url": "https://platform.openai.com/docs/guides/rate-limits",
        "type": "Docs"
      }
    ],
    "papers": [],
    "task": "Build retry/fallback wrapper with tests",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-09",
      "ai-r-30"
    ]
  },
  {
    "id": "ai-r-33",
    "workbookRow": 33,
    "phase": "0 Foundations",
    "level": "L3",
    "module": "Prompt engineering",
    "topic": "Prompt fundamentals",
    "subtopic": "Instruction hierarchy, role/task/context/constraints, zero-shot, few-shot",
    "outcome": "Create clear, testable prompts.",
    "resources": [
      {
        "label": "promptingguide.ai",
        "url": "https://www.promptingguide.ai/",
        "type": "Guide"
      },
      {
        "label": "docs.anthropic.com/en/docs",
        "url": "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview",
        "type": "Docs"
      }
    ],
    "papers": [
      {
        "citation": "Brown et al., Language Models are Few-Shot Learners",
        "url": "https://arxiv.org/abs/2005.14165"
      }
    ],
    "task": "Prompt experiments with a small test set",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-29"
    ]
  },
  {
    "id": "ai-r-34",
    "workbookRow": 34,
    "phase": "0 Foundations",
    "level": "L3",
    "module": "Prompt engineering",
    "topic": "Reasoning & decomposition",
    "subtopic": "Task decomposition, ReAct-style reasoning/action, self-consistency, plan-then-execute",
    "outcome": "Select reasoning strategies without assuming they always help.",
    "resources": [
      {
        "label": "promptingguide.ai/techniques",
        "url": "https://www.promptingguide.ai/techniques",
        "type": "Guide"
      },
      {
        "label": "anthropic.com/engineering",
        "url": "https://www.anthropic.com/engineering",
        "type": "Guide"
      }
    ],
    "papers": [
      {
        "citation": "Wei et al., Chain-of-Thought",
        "url": "https://arxiv.org/abs/2201.11903"
      },
      {
        "citation": "Yao et al., ReAct",
        "url": "https://arxiv.org/abs/2210.03629"
      }
    ],
    "task": "Compare direct vs decomposed prompting",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-33"
    ]
  },
  {
    "id": "ai-r-35",
    "workbookRow": 35,
    "phase": "0 Foundations",
    "level": "L3",
    "module": "Prompt engineering",
    "topic": "Prompt testing & optimization",
    "subtopic": "Prompt versioning, variables, templates, adversarial cases, regression tests",
    "outcome": "Treat prompts as versioned software artifacts.",
    "resources": [
      {
        "label": "platform.openai.com/docs/guides",
        "url": "https://platform.openai.com/docs/guides/prompt-engineering",
        "type": "Docs"
      },
      {
        "label": "docs.promptfoo.dev",
        "url": "https://docs.promptfoo.dev/",
        "type": "Docs"
      }
    ],
    "papers": [],
    "task": "Create prompt test suite and optimize a real prompt",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-33",
      "ai-r-06"
    ]
  },
  {
    "id": "ai-r-36",
    "workbookRow": 36,
    "phase": "1 Retrieval",
    "level": "L4",
    "module": "Embeddings",
    "topic": "Embedding fundamentals",
    "subtopic": "Dense vectors, semantic similarity, cosine/dot product, normalization, dimensions",
    "outcome": "Explain semantic search and embedding trade-offs.",
    "resources": [
      {
        "label": "huggingface.co/blog/getting-started-with...",
        "url": "https://huggingface.co/blog/getting-started-with-embeddings",
        "type": "Guide"
      },
      {
        "label": "sbert.net",
        "url": "https://www.sbert.net/",
        "type": "Guide"
      }
    ],
    "papers": [
      {
        "citation": "Reimers & Gurevych, Sentence-BERT",
        "url": "https://arxiv.org/abs/1908.10084"
      }
    ],
    "task": "Generate embeddings and inspect nearest neighbors",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-10",
      "ai-r-22"
    ]
  },
  {
    "id": "ai-r-37",
    "workbookRow": 37,
    "phase": "1 Retrieval",
    "level": "L4",
    "module": "Vector databases",
    "topic": "Vector indexing & databases",
    "subtopic": "Exact vs ANN, HNSW, IVF, PQ, metadata filters, namespaces, CRUD",
    "outcome": "Choose and operate vector indexes.",
    "resources": [
      {
        "label": "qdrant.tech/documentation",
        "url": "https://qdrant.tech/documentation/",
        "type": "Docs"
      },
      {
        "label": "github.com/facebookresearch/faiss",
        "url": "https://github.com/facebookresearch/faiss/wiki",
        "type": "Repo"
      },
      {
        "label": "docs.trychroma.com",
        "url": "https://docs.trychroma.com/",
        "type": "Docs"
      }
    ],
    "papers": [
      {
        "citation": "Malkov & Yashunin, HNSW",
        "url": "https://arxiv.org/abs/1603.09320"
      }
    ],
    "task": "Benchmark FAISS/Qdrant/pgvector on a dataset",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-36",
      "ai-r-07"
    ]
  },
  {
    "id": "ai-r-38",
    "workbookRow": 38,
    "phase": "1 Retrieval",
    "level": "L4",
    "module": "RAG foundations",
    "topic": "RAG architecture",
    "subtopic": "Ingestion, parsing, chunking, embedding, indexing, retrieval, prompt assembly, generation",
    "outcome": "Build a basic grounded Q&A pipeline.",
    "resources": [
      {
        "label": "pinecone.io/learn/retrieval-augmented...",
        "url": "https://www.pinecone.io/learn/retrieval-augmented-generation/",
        "type": "Guide"
      },
      {
        "label": "docs.llamaindex.ai",
        "url": "https://docs.llamaindex.ai/",
        "type": "Docs"
      },
      {
        "label": "python.langchain.com/docs",
        "url": "https://python.langchain.com/docs/",
        "type": "Docs"
      }
    ],
    "papers": [
      {
        "citation": "Lewis et al., Retrieval-Augmented Generation",
        "url": "https://arxiv.org/abs/2005.11401"
      }
    ],
    "task": "Build document Q&A with citations",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-30",
      "ai-r-37"
    ]
  },
  {
    "id": "ai-r-39",
    "workbookRow": 39,
    "phase": "1 Retrieval",
    "level": "L4",
    "module": "RAG ingestion",
    "topic": "Document processing & chunking",
    "subtopic": "PDF/HTML/Docx parsing, OCR, layout, chunk size, overlap, semantic/parent-child chunking",
    "outcome": "Prepare high-quality retrievable corpora.",
    "resources": [
      {
        "label": "docs.unstructured.io",
        "url": "https://docs.unstructured.io/",
        "type": "Docs"
      },
      {
        "label": "docs.llamaindex.ai",
        "url": "https://docs.llamaindex.ai/",
        "type": "Docs"
      },
      {
        "label": "python.langchain.com/docs",
        "url": "https://python.langchain.com/docs/",
        "type": "Docs"
      }
    ],
    "papers": [
      {
        "citation": "Gao et al., Retrieval-Augmented Generation for LLMs: A Survey",
        "url": "https://arxiv.org/abs/2312.10997"
      }
    ],
    "task": "Compare chunking strategies on 20 questions",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-38"
    ]
  },
  {
    "id": "ai-r-40",
    "workbookRow": 40,
    "phase": "1 Retrieval",
    "level": "L4",
    "module": "RAG retrieval",
    "topic": "Retrieval strategies",
    "subtopic": "Dense, sparse/BM25, hybrid, query rewriting, multi-query, metadata filtering",
    "outcome": "Improve recall and relevance.",
    "resources": [
      {
        "label": "elastic.co/guide/en",
        "url": "https://www.elastic.co/guide/en/elasticsearch/reference/current/",
        "type": "Docs"
      },
      {
        "label": "qdrant.tech/documentation",
        "url": "https://qdrant.tech/documentation/",
        "type": "Docs"
      },
      {
        "label": "docs.llamaindex.ai",
        "url": "https://docs.llamaindex.ai/",
        "type": "Docs"
      }
    ],
    "papers": [
      {
        "citation": "Robertson & Zaragoza, BM25 overview",
        "url": "https://www.staff.city.ac.uk/~sbrp/ir/ir.html"
      }
    ],
    "task": "Build hybrid retrieval and compare recall",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-38"
    ]
  },
  {
    "id": "ai-r-41",
    "workbookRow": 41,
    "phase": "1 Retrieval",
    "level": "L4",
    "module": "RAG retrieval",
    "topic": "Reranking & advanced retrieval",
    "subtopic": "Cross-encoders, rerankers, contextual retrieval, HyDE, parent-child, late interaction",
    "outcome": "Improve ranking beyond raw vector similarity.",
    "resources": [
      {
        "label": "sbert.net/examples/applications",
        "url": "https://www.sbert.net/examples/applications/retrieve_rerank/README.html",
        "type": "Guide"
      },
      {
        "label": "docs.cohere.com/docs/rerank-overview",
        "url": "https://docs.cohere.com/docs/rerank-overview",
        "type": "Docs"
      }
    ],
    "papers": [
      {
        "citation": "Gao et al., HyDE",
        "url": "https://arxiv.org/abs/2212.10496"
      },
      {
        "citation": "Khattab & Zaharia, ColBERT",
        "url": "https://arxiv.org/abs/2004.12832"
      }
    ],
    "task": "Add reranking and measure MRR/nDCG",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-40"
    ]
  },
  {
    "id": "ai-r-42",
    "workbookRow": 42,
    "phase": "1 Retrieval",
    "level": "L4",
    "module": "RAG quality",
    "topic": "RAG evaluation",
    "subtopic": "Ground truth, recall@k, precision@k, MRR, nDCG, faithfulness, answer relevance",
    "outcome": "Measure retrieval and generation separately.",
    "resources": [
      {
        "label": "docs.ragas.io",
        "url": "https://docs.ragas.io/",
        "type": "Docs"
      },
      {
        "label": "docs.confident-ai.com",
        "url": "https://docs.confident-ai.com/",
        "type": "Docs"
      },
      {
        "label": "arize.com/docs/phoenix",
        "url": "https://arize.com/docs/phoenix",
        "type": "Docs"
      }
    ],
    "papers": [
      {
        "citation": "Es et al., RAGAS",
        "url": "https://arxiv.org/abs/2309.15217"
      }
    ],
    "task": "Create a 50-question RAG evaluation set",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-38",
      "ai-r-35"
    ]
  },
  {
    "id": "ai-r-43",
    "workbookRow": 43,
    "phase": "1 Retrieval",
    "level": "L4",
    "module": "Advanced RAG",
    "topic": "RAG architectures",
    "subtopic": "Corrective/adaptive RAG, self-RAG, graph RAG, agentic RAG, multi-hop retrieval",
    "outcome": "Choose architectures based on corpus and query complexity.",
    "resources": [
      {
        "label": "microsoft.github.io/graphrag",
        "url": "https://microsoft.github.io/graphrag/",
        "type": "Guide"
      },
      {
        "label": "docs.llamaindex.ai",
        "url": "https://docs.llamaindex.ai/",
        "type": "Docs"
      }
    ],
    "papers": [
      {
        "citation": "Asai et al., Self-RAG",
        "url": "https://arxiv.org/abs/2310.11511"
      },
      {
        "citation": "Edge et al., GraphRAG",
        "url": "https://arxiv.org/abs/2404.16130"
      }
    ],
    "task": "Prototype one advanced RAG approach",
    "priority": "Advanced",
    "defaultEffortHours": 5,
    "prerequisiteIds": [
      "ai-r-41",
      "ai-r-42"
    ]
  },
  {
    "id": "ai-r-44",
    "workbookRow": 44,
    "phase": "2 Agentic",
    "level": "L5",
    "module": "Agent fundamentals",
    "topic": "Agents from first principles",
    "subtopic": "Agent loop, state, observation, action, tool selection, stopping conditions, budgets",
    "outcome": "Build a transparent agent without a framework first.",
    "resources": [
      {
        "label": "anthropic.com/engineering/building-effe...",
        "url": "https://www.anthropic.com/engineering/building-effective-agents",
        "type": "Guide"
      },
      {
        "label": "promptingguide.ai",
        "url": "https://www.promptingguide.ai/",
        "type": "Guide"
      }
    ],
    "papers": [
      {
        "citation": "Yao et al., ReAct",
        "url": "https://arxiv.org/abs/2210.03629"
      }
    ],
    "task": "Build a simple tool-using agent loop",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-31",
      "ai-r-34"
    ]
  },
  {
    "id": "ai-r-45",
    "workbookRow": 45,
    "phase": "2 Agentic",
    "level": "L5",
    "module": "Agent tools",
    "topic": "Tool use & function execution",
    "subtopic": "Tool registry, schemas, validation, permissions, result handling, parallel tools",
    "outcome": "Make tool calls safe and observable.",
    "resources": [
      {
        "label": "platform.openai.com/docs/guides",
        "url": "https://platform.openai.com/docs/guides/function-calling",
        "type": "Docs"
      },
      {
        "label": "ai.google.dev/gemini-api/docs",
        "url": "https://ai.google.dev/gemini-api/docs/function-calling",
        "type": "Docs"
      }
    ],
    "papers": [
      {
        "citation": "Schick et al., Toolformer",
        "url": "https://arxiv.org/abs/2302.04761"
      }
    ],
    "task": "Build reusable tool registry",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-31",
      "ai-r-44"
    ]
  },
  {
    "id": "ai-r-46",
    "workbookRow": 46,
    "phase": "2 Agentic",
    "level": "L5",
    "module": "Agent planning",
    "topic": "Planning & execution patterns",
    "subtopic": "ReAct, plan-and-execute, reflection, routing, supervisor, workflow vs agent",
    "outcome": "Understand when deterministic workflows beat autonomous agents.",
    "resources": [
      {
        "label": "anthropic.com/engineering/building-effe...",
        "url": "https://www.anthropic.com/engineering/building-effective-agents",
        "type": "Guide"
      },
      {
        "label": "langchain-ai.github.io/langgraph",
        "url": "https://langchain-ai.github.io/langgraph/",
        "type": "Guide"
      }
    ],
    "papers": [
      {
        "citation": "Yao et al., ReAct",
        "url": "https://arxiv.org/abs/2210.03629"
      },
      {
        "citation": "Shinn et al., Reflexion",
        "url": "https://arxiv.org/abs/2303.11366"
      }
    ],
    "task": "Implement two patterns and compare reliability",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-44"
    ]
  },
  {
    "id": "ai-r-47",
    "workbookRow": 47,
    "phase": "2 Agentic",
    "level": "L5",
    "module": "Agent frameworks",
    "topic": "Agent frameworks",
    "subtopic": "LangGraph, OpenAI Agents SDK, Pydantic AI, LlamaIndex workflows, framework trade-offs",
    "outcome": "Select a framework based on state, control, deployment and observability.",
    "resources": [
      {
        "label": "langchain-ai.github.io/langgraph",
        "url": "https://langchain-ai.github.io/langgraph/",
        "type": "Guide"
      },
      {
        "label": "openai.github.io/openai-agents-python",
        "url": "https://openai.github.io/openai-agents-python/",
        "type": "Guide"
      },
      {
        "label": "ai.pydantic.dev",
        "url": "https://ai.pydantic.dev/",
        "type": "Guide"
      },
      {
        "label": "docs.llamaindex.ai",
        "url": "https://docs.llamaindex.ai/",
        "type": "Docs"
      }
    ],
    "papers": [],
    "task": "Build the same agent in one framework",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-45",
      "ai-r-46"
    ]
  },
  {
    "id": "ai-r-48",
    "workbookRow": 48,
    "phase": "2 Agentic",
    "level": "L5",
    "module": "Multi-agent systems",
    "topic": "Multi-agent orchestration",
    "subtopic": "Roles, handoffs, shared state, supervisor, debate, parallelization, coordination costs",
    "outcome": "Design multi-agent systems only where decomposition adds value.",
    "resources": [
      {
        "label": "langchain-ai.github.io/langgraph",
        "url": "https://langchain-ai.github.io/langgraph/",
        "type": "Guide"
      },
      {
        "label": "anthropic.com/engineering",
        "url": "https://www.anthropic.com/engineering",
        "type": "Guide"
      }
    ],
    "papers": [
      {
        "citation": "Wu et al., AutoGen",
        "url": "https://arxiv.org/abs/2308.08155"
      },
      {
        "citation": "Li et al., CAMEL",
        "url": "https://arxiv.org/abs/2303.17760"
      }
    ],
    "task": "Build research team with bounded roles",
    "priority": "Advanced",
    "defaultEffortHours": 5,
    "prerequisiteIds": [
      "ai-r-46"
    ]
  },
  {
    "id": "ai-r-49",
    "workbookRow": 49,
    "phase": "2 Agentic",
    "level": "L5",
    "module": "MCP",
    "topic": "Model Context Protocol",
    "subtopic": "Hosts, clients, servers, tools, resources, prompts, transports, auth, lifecycle",
    "outcome": "Connect AI clients to standardized external capabilities.",
    "resources": [
      {
        "label": "modelcontextprotocol.io/introduction",
        "url": "https://modelcontextprotocol.io/introduction",
        "type": "Docs"
      },
      {
        "label": "github.com/modelcontextprotocol",
        "url": "https://github.com/modelcontextprotocol",
        "type": "Repo"
      }
    ],
    "papers": [],
    "task": "Build and test an MCP server with 2 tools and 1 resource",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-45",
      "ai-r-05"
    ]
  },
  {
    "id": "ai-r-50",
    "workbookRow": 50,
    "phase": "2 Agentic",
    "level": "L5",
    "module": "Computer use & multimodal agents",
    "topic": "Computer-use agents",
    "subtopic": "Screenshots, action spaces, browser automation, coordinate grounding, sandboxing, approvals",
    "outcome": "Understand computer interaction and its safety constraints.",
    "resources": [
      {
        "label": "anthropic.com/engineering",
        "url": "https://www.anthropic.com/engineering",
        "type": "Guide"
      },
      {
        "label": "platform.openai.com/docs/guides",
        "url": "https://platform.openai.com/docs/guides/tools-computer-use",
        "type": "Docs"
      }
    ],
    "papers": [],
    "task": "Build a sandboxed browser task agent with human approval",
    "priority": "Advanced",
    "defaultEffortHours": 5,
    "prerequisiteIds": [
      "ai-r-45"
    ]
  },
  {
    "id": "ai-r-51",
    "workbookRow": 51,
    "phase": "2 Agentic",
    "level": "L6",
    "module": "Context engineering",
    "topic": "Context window management",
    "subtopic": "Context budgets, relevance selection, prompt assembly, context rot, position effects",
    "outcome": "Treat context as a constrained runtime resource.",
    "resources": [
      {
        "label": "anthropic.com/engineering/effective-con...",
        "url": "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents",
        "type": "Guide"
      },
      {
        "label": "llamaindex.ai/blog",
        "url": "https://www.llamaindex.ai/blog",
        "type": "Guide"
      }
    ],
    "papers": [
      {
        "citation": "Liu et al., Lost in the Middle",
        "url": "https://arxiv.org/abs/2307.03172"
      }
    ],
    "task": "Measure answer quality by context position/length",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-33",
      "ai-r-44"
    ]
  },
  {
    "id": "ai-r-52",
    "workbookRow": 52,
    "phase": "2 Agentic",
    "level": "L6",
    "module": "Context engineering",
    "topic": "Summarization & compaction",
    "subtopic": "Rolling summaries, structured state, compression, episodic summaries, checkpointing",
    "outcome": "Preserve task state across long sessions.",
    "resources": [
      {
        "label": "langchain-ai.github.io/langgraph/concepts",
        "url": "https://langchain-ai.github.io/langgraph/concepts/memory/",
        "type": "Guide"
      },
      {
        "label": "anthropic.com/engineering",
        "url": "https://www.anthropic.com/engineering",
        "type": "Guide"
      }
    ],
    "papers": [],
    "task": "Implement compaction for a long-running agent",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-51"
    ]
  },
  {
    "id": "ai-r-53",
    "workbookRow": 53,
    "phase": "2 Agentic",
    "level": "L6",
    "module": "Memory",
    "topic": "Agent memory systems",
    "subtopic": "Working, episodic, semantic, procedural memory; storage, retrieval, decay, updates",
    "outcome": "Design memory with explicit write/read policies.",
    "resources": [
      {
        "label": "langchain-ai.github.io/langgraph/concepts",
        "url": "https://langchain-ai.github.io/langgraph/concepts/memory/",
        "type": "Guide"
      },
      {
        "label": "docs.mem0.ai",
        "url": "https://docs.mem0.ai/",
        "type": "Docs"
      }
    ],
    "papers": [
      {
        "citation": "Park et al., Generative Agents",
        "url": "https://arxiv.org/abs/2304.03442"
      },
      {
        "citation": "Packer et al., MemGPT",
        "url": "https://arxiv.org/abs/2310.08560"
      }
    ],
    "task": "Build a user memory service with consent and deletion",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-38",
      "ai-r-51"
    ]
  },
  {
    "id": "ai-r-54",
    "workbookRow": 54,
    "phase": "2 Agentic",
    "level": "L6",
    "module": "Context engineering",
    "topic": "Data collection & context sources",
    "subtopic": "Web search, database retrieval, files, APIs, user profile, provenance, freshness",
    "outcome": "Assemble trusted context and track source provenance.",
    "resources": [
      {
        "label": "docs.llamaindex.ai",
        "url": "https://docs.llamaindex.ai/",
        "type": "Docs"
      },
      {
        "label": "python.langchain.com/docs",
        "url": "https://python.langchain.com/docs/",
        "type": "Docs"
      }
    ],
    "papers": [],
    "task": "Build source-aware context assembly",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-38",
      "ai-r-51"
    ]
  },
  {
    "id": "ai-r-55",
    "workbookRow": 55,
    "phase": "3 Evaluation & Trust",
    "level": "L7",
    "module": "Evaluation foundations",
    "topic": "LLM evaluation design",
    "subtopic": "Task definition, datasets, gold labels, baselines, offline/online evaluation, sampling",
    "outcome": "Design evaluations that reflect user outcomes.",
    "resources": [
      {
        "label": "platform.openai.com/docs/guides",
        "url": "https://platform.openai.com/docs/guides/evals",
        "type": "Docs"
      },
      {
        "label": "docs.ragas.io",
        "url": "https://docs.ragas.io/",
        "type": "Docs"
      },
      {
        "label": "docs.promptfoo.dev",
        "url": "https://docs.promptfoo.dev/",
        "type": "Docs"
      }
    ],
    "papers": [
      {
        "citation": "Zheng et al., MT-Bench / LLM-as-a-Judge",
        "url": "https://arxiv.org/abs/2306.05685"
      }
    ],
    "task": "Build an eval dataset and baseline",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-35",
      "ai-r-42"
    ]
  },
  {
    "id": "ai-r-56",
    "workbookRow": 56,
    "phase": "3 Evaluation & Trust",
    "level": "L7",
    "module": "Evaluation methods",
    "topic": "Evaluators & metrics",
    "subtopic": "Exact match, semantic similarity, rubric grading, LLM-as-judge, human review, inter-rater agreement",
    "outcome": "Select metrics and understand judge bias.",
    "resources": [
      {
        "label": "docs.confident-ai.com",
        "url": "https://docs.confident-ai.com/",
        "type": "Docs"
      },
      {
        "label": "arize.com/docs/phoenix",
        "url": "https://arize.com/docs/phoenix",
        "type": "Docs"
      }
    ],
    "papers": [
      {
        "citation": "Zheng et al., Judging LLM-as-a-Judge",
        "url": "https://arxiv.org/abs/2306.05685"
      }
    ],
    "task": "Compare judge outputs with human labels",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-55"
    ]
  },
  {
    "id": "ai-r-57",
    "workbookRow": 57,
    "phase": "3 Evaluation & Trust",
    "level": "L7",
    "module": "Agent evaluation",
    "topic": "Agent & tool-use evaluations",
    "subtopic": "Task success, trajectory scoring, tool correctness, partial credit, simulation, replay",
    "outcome": "Evaluate multi-step behavior, not only final text.",
    "resources": [
      {
        "label": "docs.langchain.com/langsmith/evaluation",
        "url": "https://docs.langchain.com/langsmith/evaluation",
        "type": "Docs"
      },
      {
        "label": "docs.promptfoo.dev",
        "url": "https://docs.promptfoo.dev/",
        "type": "Docs"
      }
    ],
    "papers": [
      {
        "citation": "Liu et al., AgentBench",
        "url": "https://arxiv.org/abs/2308.03688"
      }
    ],
    "task": "Create tool-use trajectory test suite",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-44",
      "ai-r-55"
    ]
  },
  {
    "id": "ai-r-58",
    "workbookRow": 58,
    "phase": "3 Evaluation & Trust",
    "level": "L7",
    "module": "Regression testing",
    "topic": "Continuous evaluation",
    "subtopic": "Golden sets, regression tests, prompt/model versioning, CI gates, canary tests",
    "outcome": "Prevent quality regressions across changes.",
    "resources": [
      {
        "label": "docs.promptfoo.dev",
        "url": "https://docs.promptfoo.dev/",
        "type": "Docs"
      },
      {
        "label": "docs.langchain.com/langsmith",
        "url": "https://docs.langchain.com/langsmith",
        "type": "Docs"
      }
    ],
    "papers": [],
    "task": "Run evals in GitHub Actions on every prompt change",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-55",
      "ai-r-06"
    ]
  },
  {
    "id": "ai-r-59",
    "workbookRow": 59,
    "phase": "3 Evaluation & Trust",
    "level": "L8",
    "module": "AI security",
    "topic": "Threat modeling for LLM apps",
    "subtopic": "Assets, trust boundaries, attacker goals, threat models, OWASP LLM Top 10",
    "outcome": "Identify application-specific risks.",
    "resources": [
      {
        "label": "genai.owasp.org",
        "url": "https://genai.owasp.org/",
        "type": "Guide"
      },
      {
        "label": "learn.microsoft.com/en-us/azure",
        "url": "https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/safety-system-message",
        "type": "Guide"
      }
    ],
    "papers": [],
    "task": "Threat model your RAG and agent application",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-38",
      "ai-r-44"
    ]
  },
  {
    "id": "ai-r-60",
    "workbookRow": 60,
    "phase": "3 Evaluation & Trust",
    "level": "L8",
    "module": "AI security",
    "topic": "Prompt injection & data leakage",
    "subtopic": "Direct/indirect injection, tool injection, exfiltration, secrets, cross-tenant leakage",
    "outcome": "Defend retrieval and agent workflows against malicious inputs.",
    "resources": [
      {
        "label": "genai.owasp.org",
        "url": "https://genai.owasp.org/",
        "type": "Guide"
      },
      {
        "label": "anthropic.com/engineering",
        "url": "https://www.anthropic.com/engineering",
        "type": "Guide"
      }
    ],
    "papers": [
      {
        "citation": "Greshake et al., Indirect Prompt Injection",
        "url": "https://arxiv.org/abs/2302.12173"
      }
    ],
    "task": "Red-team a RAG app with malicious documents",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-59"
    ]
  },
  {
    "id": "ai-r-61",
    "workbookRow": 61,
    "phase": "3 Evaluation & Trust",
    "level": "L8",
    "module": "AI security",
    "topic": "Guardrails & safe tool execution",
    "subtopic": "Input/output validation, allowlists, sandboxing, least privilege, human approval",
    "outcome": "Constrain model actions with deterministic controls.",
    "resources": [
      {
        "label": "platform.openai.com/docs/guides",
        "url": "https://platform.openai.com/docs/guides/guardrails",
        "type": "Docs"
      },
      {
        "label": "docs.nvidia.com/nemo/guardrails",
        "url": "https://docs.nvidia.com/nemo/guardrails/",
        "type": "Docs"
      }
    ],
    "papers": [],
    "task": "Add permissioned tools and approval gates",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-59",
      "ai-r-45"
    ]
  },
  {
    "id": "ai-r-62",
    "workbookRow": 62,
    "phase": "3 Evaluation & Trust",
    "level": "L8",
    "module": "Responsible AI",
    "topic": "Privacy, fairness & governance",
    "subtopic": "PII, consent, retention, bias, copyright, auditability, transparency",
    "outcome": "Build privacy-aware and accountable AI systems.",
    "resources": [
      {
        "label": "nist.gov/itl/ai-risk-management-fr...",
        "url": "https://www.nist.gov/itl/ai-risk-management-framework",
        "type": "Guide"
      },
      {
        "label": "oecd.org/ai",
        "url": "https://www.oecd.org/ai/",
        "type": "Guide"
      }
    ],
    "papers": [],
    "task": "Create data retention and risk register",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-59"
    ]
  },
  {
    "id": "ai-r-63",
    "workbookRow": 63,
    "phase": "4 Production",
    "level": "L9",
    "module": "AI system design",
    "topic": "AI system design fundamentals",
    "subtopic": "Requirements, quality/latency/cost/reliability trade-offs, SLOs, architecture diagrams",
    "outcome": "Defend end-to-end architecture decisions.",
    "resources": [
      {
        "label": "fullstackdeeplearning.com",
        "url": "https://fullstackdeeplearning.com/",
        "type": "Course"
      },
      {
        "label": "huyenchip.com/books",
        "url": "https://huyenchip.com/books/",
        "type": "Book"
      }
    ],
    "papers": [],
    "task": "Write architecture decision record for RAG system",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-09",
      "ai-r-38",
      "ai-r-55"
    ]
  },
  {
    "id": "ai-r-64",
    "workbookRow": 64,
    "phase": "4 Production",
    "level": "L9",
    "module": "AI system design",
    "topic": "Model routing & cascading",
    "subtopic": "Model selection, router, fallback, cascade, quality tiers, provider outage",
    "outcome": "Route requests based on complexity, budget and latency.",
    "resources": [
      {
        "label": "docs.litellm.ai",
        "url": "https://docs.litellm.ai/",
        "type": "Docs"
      },
      {
        "label": "openrouter.ai/docs",
        "url": "https://openrouter.ai/docs",
        "type": "Docs"
      }
    ],
    "papers": [],
    "task": "Implement cheap-to-expensive model cascade",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-29",
      "ai-r-63"
    ]
  },
  {
    "id": "ai-r-65",
    "workbookRow": 65,
    "phase": "4 Production",
    "level": "L9",
    "module": "AI system design",
    "topic": "Latency, throughput & cost",
    "subtopic": "TTFT, tokens/sec, concurrency, batching, caching, token accounting, budgets",
    "outcome": "Optimize the serving path using measurements.",
    "resources": [
      {
        "label": "docs.vllm.ai",
        "url": "https://docs.vllm.ai/",
        "type": "Docs"
      },
      {
        "label": "docs.litellm.ai",
        "url": "https://docs.litellm.ai/",
        "type": "Docs"
      }
    ],
    "papers": [],
    "task": "Load-test and produce cost/latency report",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-28",
      "ai-r-63"
    ]
  },
  {
    "id": "ai-r-66",
    "workbookRow": 66,
    "phase": "4 Production",
    "level": "L9",
    "module": "AI system design",
    "topic": "Scalable data & service architecture",
    "subtopic": "Queues, async workers, caching, DB design, vector store, object storage, multi-tenancy",
    "outcome": "Design for traffic, isolation and failure recovery.",
    "resources": [
      {
        "label": "fastapi.tiangolo.com",
        "url": "https://fastapi.tiangolo.com/",
        "type": "Guide"
      },
      {
        "label": "redis.io/docs/latest",
        "url": "https://redis.io/docs/latest/",
        "type": "Docs"
      },
      {
        "label": "postgresql.org/docs",
        "url": "https://www.postgresql.org/docs/",
        "type": "Docs"
      }
    ],
    "papers": [],
    "task": "Design a multi-tenant AI SaaS architecture",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-09",
      "ai-r-37",
      "ai-r-63"
    ]
  },
  {
    "id": "ai-r-67",
    "workbookRow": 67,
    "phase": "4 Production",
    "level": "L10",
    "module": "LLMOps",
    "topic": "Tracing & observability",
    "subtopic": "Traces, spans, prompt inputs/outputs, token usage, latency, tool calls, correlation IDs",
    "outcome": "Debug complex AI workflows end to end.",
    "resources": [
      {
        "label": "docs.smith.langchain.com",
        "url": "https://docs.smith.langchain.com/",
        "type": "Docs"
      },
      {
        "label": "arize.com/docs/phoenix",
        "url": "https://arize.com/docs/phoenix",
        "type": "Docs"
      },
      {
        "label": "opentelemetry.io/docs",
        "url": "https://opentelemetry.io/docs/",
        "type": "Docs"
      }
    ],
    "papers": [],
    "task": "Instrument RAG/agent with traces and dashboards",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-38",
      "ai-r-44",
      "ai-r-55"
    ]
  },
  {
    "id": "ai-r-68",
    "workbookRow": 68,
    "phase": "4 Production",
    "level": "L10",
    "module": "LLMOps",
    "topic": "Monitoring & incident response",
    "subtopic": "Quality drift, cost spikes, rate limits, errors, alerts, feedback loops, incident playbooks",
    "outcome": "Operate AI applications after deployment.",
    "resources": [
      {
        "label": "opentelemetry.io/docs",
        "url": "https://opentelemetry.io/docs/",
        "type": "Docs"
      },
      {
        "label": "docs.smith.langchain.com",
        "url": "https://docs.smith.langchain.com/",
        "type": "Docs"
      }
    ],
    "papers": [],
    "task": "Create dashboards and incident runbook",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-67"
    ]
  },
  {
    "id": "ai-r-69",
    "workbookRow": 69,
    "phase": "4 Production",
    "level": "L10",
    "module": "LLMOps",
    "topic": "Experiment & prompt management",
    "subtopic": "Experiment tracking, datasets, prompt registry, model registry, reproducibility",
    "outcome": "Compare versions and reproduce results.",
    "resources": [
      {
        "label": "mlflow.org/docs/latest",
        "url": "https://mlflow.org/docs/latest/",
        "type": "Docs"
      },
      {
        "label": "docs.langchain.com/langsmith",
        "url": "https://docs.langchain.com/langsmith",
        "type": "Docs"
      }
    ],
    "papers": [],
    "task": "Track prompt/model experiments",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-58",
      "ai-r-67"
    ]
  },
  {
    "id": "ai-r-70",
    "workbookRow": 70,
    "phase": "4 Production",
    "level": "L10",
    "module": "LLMOps",
    "topic": "CI/CD & deployment",
    "subtopic": "Docker, CI pipelines, secrets, migrations, staging, canary, rollback",
    "outcome": "Ship tested AI services reliably.",
    "resources": [
      {
        "label": "docs.docker.com",
        "url": "https://docs.docker.com/",
        "type": "Docs"
      },
      {
        "label": "docs.github.com/actions",
        "url": "https://docs.github.com/actions",
        "type": "Repo"
      },
      {
        "label": "vercel.com/docs",
        "url": "https://vercel.com/docs",
        "type": "Docs"
      }
    ],
    "papers": [],
    "task": "Deploy a tested AI service with rollback",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-08",
      "ai-r-58",
      "ai-r-67"
    ]
  },
  {
    "id": "ai-r-71",
    "workbookRow": 71,
    "phase": "4 Production",
    "level": "L11",
    "module": "Managed platforms",
    "topic": "Cloud AI platforms",
    "subtopic": "AWS Bedrock, Vertex AI, Azure AI, managed model APIs, IAM, private networking",
    "outcome": "Understand managed platform capabilities and trade-offs.",
    "resources": [
      {
        "label": "docs.aws.amazon.com/bedrock",
        "url": "https://docs.aws.amazon.com/bedrock/",
        "type": "Docs"
      },
      {
        "label": "cloud.google.com/vertex-ai/docs",
        "url": "https://cloud.google.com/vertex-ai/docs",
        "type": "Docs"
      },
      {
        "label": "learn.microsoft.com/azure/ai-services",
        "url": "https://learn.microsoft.com/azure/ai-services/",
        "type": "Guide"
      }
    ],
    "papers": [],
    "task": "Deploy one app using a managed model platform",
    "priority": "Optional depth",
    "defaultEffortHours": 4,
    "prerequisiteIds": [
      "ai-r-70"
    ]
  },
  {
    "id": "ai-r-72",
    "workbookRow": 72,
    "phase": "4 Production",
    "level": "L11",
    "module": "Model serving",
    "topic": "Open-weight model hosting",
    "subtopic": "Hugging Face endpoints, vLLM, TGI, Ollama, GPU selection, autoscaling",
    "outcome": "Serve open models and understand infrastructure trade-offs.",
    "resources": [
      {
        "label": "docs.vllm.ai",
        "url": "https://docs.vllm.ai/",
        "type": "Docs"
      },
      {
        "label": "huggingface.co/docs/text-generation-infe...",
        "url": "https://huggingface.co/docs/text-generation-inference",
        "type": "Docs"
      },
      {
        "label": "ollama.com",
        "url": "https://ollama.com/",
        "type": "Guide"
      }
    ],
    "papers": [
      {
        "citation": "Kwon et al., vLLM / PagedAttention",
        "url": "https://arxiv.org/abs/2309.06180"
      }
    ],
    "task": "Serve a small open model locally or in cloud",
    "priority": "Advanced",
    "defaultEffortHours": 5,
    "prerequisiteIds": [
      "ai-r-28",
      "ai-r-70"
    ]
  },
  {
    "id": "ai-r-73",
    "workbookRow": 73,
    "phase": "4 Production",
    "level": "L11",
    "module": "Model serving",
    "topic": "Inference optimization",
    "subtopic": "KV cache, continuous batching, quantization, speculative decoding, tensor parallelism",
    "outcome": "Understand performance techniques for LLM inference.",
    "resources": [
      {
        "label": "docs.vllm.ai",
        "url": "https://docs.vllm.ai/",
        "type": "Docs"
      },
      {
        "label": "huggingface.co/docs/transformers",
        "url": "https://huggingface.co/docs/transformers/quantization",
        "type": "Docs"
      }
    ],
    "papers": [
      {
        "citation": "Kwon et al., PagedAttention",
        "url": "https://arxiv.org/abs/2309.06180"
      },
      {
        "citation": "Dettmers et al., LLM.int8",
        "url": "https://arxiv.org/abs/2208.07339"
      }
    ],
    "task": "Benchmark quantized vs baseline model",
    "priority": "Advanced",
    "defaultEffortHours": 5,
    "prerequisiteIds": [
      "ai-r-28",
      "ai-r-72"
    ]
  },
  {
    "id": "ai-r-74",
    "workbookRow": 74,
    "phase": "5 Frontier & Proof",
    "level": "L12",
    "module": "Multimodal AI",
    "topic": "Vision & image models",
    "subtopic": "Image tokens, vision encoders, patch embeddings, OCR, VLMs, image question answering",
    "outcome": "Build systems that interpret images and documents.",
    "resources": [
      {
        "label": "huggingface.co/learn/computer-vision-course",
        "url": "https://huggingface.co/learn/computer-vision-course",
        "type": "Course"
      },
      {
        "label": "huggingface.co/learn",
        "url": "https://huggingface.co/learn",
        "type": "Course"
      }
    ],
    "papers": [
      {
        "citation": "Dosovitskiy et al., ViT",
        "url": "https://arxiv.org/abs/2010.11929"
      },
      {
        "citation": "Radford et al., CLIP",
        "url": "https://arxiv.org/abs/2103.00020"
      }
    ],
    "task": "Build image Q&A or visual document extraction",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-19",
      "ai-r-36"
    ]
  },
  {
    "id": "ai-r-75",
    "workbookRow": 75,
    "phase": "5 Frontier & Proof",
    "level": "L12",
    "module": "Multimodal AI",
    "topic": "Audio & speech",
    "subtopic": "Waveforms, sampling, ASR, TTS, speech-to-speech, diarization, streaming audio",
    "outcome": "Understand real-time voice pipelines.",
    "resources": [
      {
        "label": "huggingface.co/learn/audio-course",
        "url": "https://huggingface.co/learn/audio-course",
        "type": "Course"
      },
      {
        "label": "platform.openai.com/docs/guides",
        "url": "https://platform.openai.com/docs/guides/audio",
        "type": "Docs"
      }
    ],
    "papers": [
      {
        "citation": "Radford et al., Whisper",
        "url": "https://arxiv.org/abs/2212.04356"
      }
    ],
    "task": "Build transcription + summarization pipeline",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-19"
    ]
  },
  {
    "id": "ai-r-76",
    "workbookRow": 76,
    "phase": "5 Frontier & Proof",
    "level": "L12",
    "module": "Multimodal AI",
    "topic": "Video & real-time multimodal",
    "subtopic": "Frames, temporal sampling, audio-video alignment, real-time streams, summarization",
    "outcome": "Build video understanding workflows.",
    "resources": [
      {
        "label": "ai.google.dev/gemini-api/docs",
        "url": "https://ai.google.dev/gemini-api/docs/video",
        "type": "Docs"
      },
      {
        "label": "huggingface.co/learn",
        "url": "https://huggingface.co/learn",
        "type": "Course"
      }
    ],
    "papers": [],
    "task": "Summarize a short video with timestamped evidence",
    "priority": "Advanced",
    "defaultEffortHours": 5,
    "prerequisiteIds": [
      "ai-r-74",
      "ai-r-75"
    ]
  },
  {
    "id": "ai-r-77",
    "workbookRow": 77,
    "phase": "5 Frontier & Proof",
    "level": "L12",
    "module": "Multimodal AI",
    "topic": "Multimodal RAG & agents",
    "subtopic": "Image/document embeddings, cross-modal retrieval, audio/video indexing, tool integration",
    "outcome": "Retrieve and reason over mixed media.",
    "resources": [
      {
        "label": "docs.llamaindex.ai",
        "url": "https://docs.llamaindex.ai/",
        "type": "Docs"
      },
      {
        "label": "huggingface.co/learn",
        "url": "https://huggingface.co/learn",
        "type": "Course"
      }
    ],
    "papers": [],
    "task": "Build multimodal knowledge assistant",
    "priority": "Advanced",
    "defaultEffortHours": 5,
    "prerequisiteIds": [
      "ai-r-38",
      "ai-r-74"
    ]
  },
  {
    "id": "ai-r-78",
    "workbookRow": 78,
    "phase": "5 Frontier & Proof",
    "level": "L13",
    "module": "Fine-tuning",
    "topic": "When to fine-tune",
    "subtopic": "Prompting vs RAG vs fine-tuning, task fit, data requirements, cost-benefit baseline",
    "outcome": "Make evidence-based decisions before training.",
    "resources": [
      {
        "label": "huggingface.co/learn/llm-course",
        "url": "https://huggingface.co/learn/llm-course",
        "type": "Course"
      },
      {
        "label": "huggingface.co/docs/trl",
        "url": "https://huggingface.co/docs/trl",
        "type": "Docs"
      }
    ],
    "papers": [],
    "task": "Decision memo comparing prompt/RAG/fine-tune",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-38",
      "ai-r-55"
    ]
  },
  {
    "id": "ai-r-79",
    "workbookRow": 79,
    "phase": "5 Frontier & Proof",
    "level": "L13",
    "module": "Fine-tuning",
    "topic": "Supervised fine-tuning",
    "subtopic": "Instruction datasets, chat templates, formatting, data cleaning, train/validation split",
    "outcome": "Prepare datasets and run supervised tuning.",
    "resources": [
      {
        "label": "huggingface.co/docs/trl",
        "url": "https://huggingface.co/docs/trl/sft_trainer",
        "type": "Docs"
      },
      {
        "label": "huggingface.co/learn",
        "url": "https://huggingface.co/learn",
        "type": "Course"
      }
    ],
    "papers": [
      {
        "citation": "Ouyang et al., InstructGPT",
        "url": "https://arxiv.org/abs/2203.02155"
      }
    ],
    "task": "Fine-tune a small model on a narrow task",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-19",
      "ai-r-78"
    ]
  },
  {
    "id": "ai-r-80",
    "workbookRow": 80,
    "phase": "5 Frontier & Proof",
    "level": "L13",
    "module": "Fine-tuning",
    "topic": "PEFT, LoRA & QLoRA",
    "subtopic": "Adapters, rank, alpha, target modules, quantization, memory estimates",
    "outcome": "Fine-tune models with limited compute.",
    "resources": [
      {
        "label": "huggingface.co/docs/peft",
        "url": "https://huggingface.co/docs/peft",
        "type": "Docs"
      },
      {
        "label": "huggingface.co/docs/bitsandbytes",
        "url": "https://huggingface.co/docs/bitsandbytes",
        "type": "Docs"
      }
    ],
    "papers": [
      {
        "citation": "Hu et al., LoRA",
        "url": "https://arxiv.org/abs/2106.09685"
      },
      {
        "citation": "Dettmers et al., QLoRA",
        "url": "https://arxiv.org/abs/2305.14314"
      }
    ],
    "task": "Train LoRA adapter and compare baseline",
    "priority": "Core",
    "defaultEffortHours": 2,
    "prerequisiteIds": [
      "ai-r-79"
    ]
  },
  {
    "id": "ai-r-81",
    "workbookRow": 81,
    "phase": "5 Frontier & Proof",
    "level": "L13",
    "module": "Fine-tuning",
    "topic": "Preference optimization & RLHF",
    "subtopic": "Preference pairs, reward models, PPO, DPO, GRPO concepts, reward hacking",
    "outcome": "Understand alignment and post-training objectives.",
    "resources": [
      {
        "label": "huggingface.co/docs/trl",
        "url": "https://huggingface.co/docs/trl",
        "type": "Docs"
      },
      {
        "label": "huggingface.co/learn/deep-rl-course",
        "url": "https://huggingface.co/learn/deep-rl-course",
        "type": "Course"
      }
    ],
    "papers": [
      {
        "citation": "Rafailov et al., DPO",
        "url": "https://arxiv.org/abs/2305.18290"
      },
      {
        "citation": "Ouyang et al., InstructGPT",
        "url": "https://arxiv.org/abs/2203.02155"
      }
    ],
    "task": "Run a small DPO experiment or reproduce a tutorial",
    "priority": "Advanced",
    "defaultEffortHours": 5,
    "prerequisiteIds": [
      "ai-r-79",
      "ai-r-80"
    ]
  },
  {
    "id": "ai-r-82",
    "workbookRow": 82,
    "phase": "5 Frontier & Proof",
    "level": "L13",
    "module": "Fine-tuning",
    "topic": "RL fine-tuning & writing evals",
    "subtopic": "RL objective, reward design, policy optimization, verifiable rewards, eval before/after",
    "outcome": "Measure whether post-training improves target behavior.",
    "resources": [
      {
        "label": "huggingface.co/docs/trl",
        "url": "https://huggingface.co/docs/trl",
        "type": "Docs"
      },
      {
        "label": "huggingface.co/learn/deep-rl-course",
        "url": "https://huggingface.co/learn/deep-rl-course",
        "type": "Course"
      }
    ],
    "papers": [
      {
        "citation": "Schulman et al., PPO",
        "url": "https://arxiv.org/abs/1707.06347"
      },
      {
        "citation": "Rafailov et al., DPO",
        "url": "https://arxiv.org/abs/2305.18290"
      }
    ],
    "task": "Train/tune and publish eval report",
    "priority": "Advanced",
    "defaultEffortHours": 5,
    "prerequisiteIds": [
      "ai-r-81",
      "ai-r-55"
    ]
  },
  {
    "id": "ai-r-83",
    "workbookRow": 83,
    "phase": "5 Frontier & Proof",
    "level": "L14",
    "module": "Portfolio projects",
    "topic": "Agent framework from scratch",
    "subtopic": "State machine, tools, retries, memory, tracing, budget and safety controls",
    "outcome": "Demonstrate agent internals, not just framework usage.",
    "resources": [
      {
        "label": "langchain-ai.github.io/langgraph",
        "url": "https://langchain-ai.github.io/langgraph/",
        "type": "Guide"
      },
      {
        "label": "anthropic.com/engineering/building-effe...",
        "url": "https://www.anthropic.com/engineering/building-effective-agents",
        "type": "Guide"
      }
    ],
    "papers": [
      {
        "citation": "Yao et al., ReAct",
        "url": "https://arxiv.org/abs/2210.03629"
      }
    ],
    "task": "Ship reusable agent framework with tests",
    "priority": "Core",
    "defaultEffortHours": 12,
    "prerequisiteIds": [
      "ai-r-45",
      "ai-r-53",
      "ai-r-67"
    ]
  },
  {
    "id": "ai-r-84",
    "workbookRow": 84,
    "phase": "5 Frontier & Proof",
    "level": "L14",
    "module": "Portfolio projects",
    "topic": "Devin-style software engineering agent",
    "subtopic": "Repo exploration, issue planning, code edits, test execution, sandbox, review and approval",
    "outcome": "Demonstrate bounded coding-agent workflow safely.",
    "resources": [
      {
        "label": "anthropic.com/engineering",
        "url": "https://www.anthropic.com/engineering",
        "type": "Guide"
      },
      {
        "label": "openai.com/index/introducing-codex",
        "url": "https://openai.com/index/introducing-codex/",
        "type": "Guide"
      }
    ],
    "papers": [],
    "task": "Build sandboxed issue-to-PR coding assistant",
    "priority": "Advanced",
    "defaultEffortHours": 16,
    "prerequisiteIds": [
      "ai-r-45",
      "ai-r-61",
      "ai-r-70"
    ]
  },
  {
    "id": "ai-r-85",
    "workbookRow": 85,
    "phase": "5 Frontier & Proof",
    "level": "L14",
    "module": "Portfolio projects",
    "topic": "Memory framework",
    "subtopic": "Memory schema, retrieval, user controls, summarization, provenance, retention/deletion",
    "outcome": "Build auditable long-term memory components.",
    "resources": [
      {
        "label": "docs.mem0.ai",
        "url": "https://docs.mem0.ai/",
        "type": "Docs"
      },
      {
        "label": "langchain-ai.github.io/langgraph/concepts",
        "url": "https://langchain-ai.github.io/langgraph/concepts/memory/",
        "type": "Guide"
      }
    ],
    "papers": [
      {
        "citation": "Park et al., Generative Agents",
        "url": "https://arxiv.org/abs/2304.03442"
      },
      {
        "citation": "Packer et al., MemGPT",
        "url": "https://arxiv.org/abs/2310.08560"
      }
    ],
    "task": "Publish reusable memory package + benchmark",
    "priority": "Core",
    "defaultEffortHours": 12,
    "prerequisiteIds": [
      "ai-r-52",
      "ai-r-53"
    ]
  },
  {
    "id": "ai-r-86",
    "workbookRow": 86,
    "phase": "5 Frontier & Proof",
    "level": "L14",
    "module": "Portfolio projects",
    "topic": "Production RAG application",
    "subtopic": "Ingestion, hybrid retrieval, reranking, citations, evals, auth, tracing, deployment",
    "outcome": "Ship a measurable end-to-end RAG product.",
    "resources": [
      {
        "label": "docs.ragas.io",
        "url": "https://docs.ragas.io/",
        "type": "Docs"
      },
      {
        "label": "docs.llamaindex.ai",
        "url": "https://docs.llamaindex.ai/",
        "type": "Docs"
      },
      {
        "label": "fullstackdeeplearning.com",
        "url": "https://fullstackdeeplearning.com/",
        "type": "Course"
      }
    ],
    "papers": [
      {
        "citation": "Lewis et al.",
        "url": "https://arxiv.org/abs/2005.11401"
      },
      {
        "citation": "Gao et al.",
        "url": "https://arxiv.org/abs/2312.10997"
      }
    ],
    "task": "Deploy public document assistant with eval report",
    "priority": "Core",
    "defaultEffortHours": 12,
    "prerequisiteIds": [
      "ai-r-41",
      "ai-r-42",
      "ai-r-67",
      "ai-r-70"
    ]
  },
  {
    "id": "ai-r-87",
    "workbookRow": 87,
    "phase": "5 Frontier & Proof",
    "level": "L14",
    "module": "Portfolio projects",
    "topic": "RL fine-tuning + evaluation project",
    "subtopic": "Baseline, curated data, tuning, held-out evaluation, ablations, model card",
    "outcome": "Prove improvement with reproducible evidence.",
    "resources": [
      {
        "label": "huggingface.co/docs/trl",
        "url": "https://huggingface.co/docs/trl",
        "type": "Docs"
      },
      {
        "label": "huggingface.co/docs/peft",
        "url": "https://huggingface.co/docs/peft",
        "type": "Docs"
      }
    ],
    "papers": [
      {
        "citation": "Hu et al.",
        "url": "https://arxiv.org/abs/2106.09685"
      },
      {
        "citation": "Rafailov et al.",
        "url": "https://arxiv.org/abs/2305.18290"
      }
    ],
    "task": "Publish experiment card and before/after results",
    "priority": "Advanced",
    "defaultEffortHours": 16,
    "prerequisiteIds": [
      "ai-r-80",
      "ai-r-82"
    ]
  },
  {
    "id": "ai-r-88",
    "workbookRow": 88,
    "phase": "5 Frontier & Proof",
    "level": "L14",
    "module": "Portfolio projects",
    "topic": "Multimodal assistant",
    "subtopic": "Image/audio/video input, retrieval, tool use, evaluation, latency and safety",
    "outcome": "Demonstrate cross-modal product engineering.",
    "resources": [
      {
        "label": "huggingface.co/learn",
        "url": "https://huggingface.co/learn",
        "type": "Course"
      },
      {
        "label": "ai.google.dev/gemini-api/docs",
        "url": "https://ai.google.dev/gemini-api/docs",
        "type": "Docs"
      }
    ],
    "papers": [
      {
        "citation": "Radford et al., CLIP",
        "url": "https://arxiv.org/abs/2103.00020"
      },
      {
        "citation": "Whisper",
        "url": "https://arxiv.org/abs/2212.04356"
      }
    ],
    "task": "Ship multimodal assistant with demo",
    "priority": "Advanced",
    "defaultEffortHours": 16,
    "prerequisiteIds": [
      "ai-r-74",
      "ai-r-75",
      "ai-r-38"
    ]
  },
  {
    "id": "ai-r-89",
    "workbookRow": 89,
    "phase": "6 Interview",
    "level": "L15",
    "module": "Interview preparation",
    "topic": "AI engineering fundamentals",
    "subtopic": "LLM internals, embeddings, RAG, agents, prompting, fine-tuning, evals",
    "outcome": "Explain concepts and trade-offs clearly.",
    "resources": [
      {
        "label": "web.stanford.edu/class/cs224n",
        "url": "https://web.stanford.edu/class/cs224n/",
        "type": "Course"
      },
      {
        "label": "huggingface.co/learn",
        "url": "https://huggingface.co/learn",
        "type": "Course"
      }
    ],
    "papers": [],
    "task": "Create concise concept notes and flashcards",
    "priority": "Core",
    "defaultEffortHours": 4,
    "prerequisiteIds": [
      "ai-r-38",
      "ai-r-44",
      "ai-r-55",
      "ai-r-78"
    ]
  },
  {
    "id": "ai-r-90",
    "workbookRow": 90,
    "phase": "6 Interview",
    "level": "L15",
    "module": "Interview preparation",
    "topic": "AI system design interviews",
    "subtopic": "Design RAG/agent platform, scale, cost, latency, privacy, reliability, observability",
    "outcome": "Defend architecture under constraints.",
    "resources": [
      {
        "label": "fullstackdeeplearning.com",
        "url": "https://fullstackdeeplearning.com/",
        "type": "Course"
      },
      {
        "label": "huyenchip.com/books",
        "url": "https://huyenchip.com/books/",
        "type": "Book"
      }
    ],
    "papers": [],
    "task": "Practice 5 timed system design cases",
    "priority": "Core",
    "defaultEffortHours": 4,
    "prerequisiteIds": [
      "ai-r-63",
      "ai-r-66",
      "ai-r-67"
    ]
  },
  {
    "id": "ai-r-91",
    "workbookRow": 91,
    "phase": "6 Interview",
    "level": "L15",
    "module": "Interview preparation",
    "topic": "Debugging & scenario interviews",
    "subtopic": "Hallucinations, poor retrieval, latency spikes, tool loops, prompt injection, drift",
    "outcome": "Diagnose failures systematically.",
    "resources": [
      {
        "label": "anthropic.com/engineering",
        "url": "https://www.anthropic.com/engineering",
        "type": "Guide"
      },
      {
        "label": "docs.ragas.io",
        "url": "https://docs.ragas.io/",
        "type": "Docs"
      },
      {
        "label": "genai.owasp.org",
        "url": "https://genai.owasp.org/",
        "type": "Guide"
      }
    ],
    "papers": [],
    "task": "Write incident diagnosis playbooks",
    "priority": "Core",
    "defaultEffortHours": 4,
    "prerequisiteIds": [
      "ai-r-60",
      "ai-r-68"
    ]
  },
  {
    "id": "ai-r-92",
    "workbookRow": 92,
    "phase": "6 Interview",
    "level": "L15",
    "module": "Interview preparation",
    "topic": "Portfolio, communication & career",
    "subtopic": "Project narratives, metrics, architecture walkthroughs, trade-offs, resume, mock interviews",
    "outcome": "Present evidence of engineering ability.",
    "resources": [
      {
        "label": "techinterviewhandbook.org",
        "url": "https://www.techinterviewhandbook.org/",
        "type": "Guide"
      },
      {
        "label": "github.com",
        "url": "https://github.com/",
        "type": "Repo"
      }
    ],
    "papers": [],
    "task": "Prepare 3 project deep dives and mock interview",
    "priority": "Core",
    "defaultEffortHours": 4,
    "prerequisiteIds": [
      "ai-r-86",
      "ai-r-89",
      "ai-r-90"
    ]
  }
];

export const aiFreeResources: AiResourceItem[] = [
  {
    "id": "ai-res-02",
    "workbookRow": 2,
    "provider": "CampusX",
    "resource": "16-level AI Engineering roadmap",
    "url": "https://ai-engineer-roadmap-2026.vercel.app/",
    "bestFor": "Roadmap overview; 16 levels / 286 sessions",
    "use": "Primary structure",
    "type": "Roadmap",
    "topicTags": [
      "Foundations"
    ]
  },
  {
    "id": "ai-res-03",
    "workbookRow": 3,
    "provider": "CampusX",
    "resource": "100-day AI Engineering sprint",
    "url": "https://ai-engineer-roadmap-2026.vercel.app/100-days/",
    "bestFor": "Accelerated core path",
    "use": "Alternative pace",
    "type": "Roadmap",
    "topicTags": [
      "Foundations"
    ]
  },
  {
    "id": "ai-res-04",
    "workbookRow": 4,
    "provider": "Python",
    "resource": "Official Python tutorial",
    "url": "https://docs.python.org/3/tutorial/",
    "bestFor": "Python language foundations",
    "use": "Core",
    "type": "Docs",
    "topicTags": [
      "Foundations"
    ]
  },
  {
    "id": "ai-res-05",
    "workbookRow": 5,
    "provider": "PyTorch",
    "resource": "Official tutorials",
    "url": "https://pytorch.org/tutorials/",
    "bestFor": "Tensors, autograd, training loops",
    "use": "Core",
    "type": "Docs",
    "topicTags": [
      "Deep Learning"
    ]
  },
  {
    "id": "ai-res-06",
    "workbookRow": 6,
    "provider": "Hugging Face",
    "resource": "Free learning hub",
    "url": "https://huggingface.co/learn",
    "bestFor": "LLM, agents, deep RL, CV, audio, diffusion",
    "use": "Core",
    "type": "Course",
    "topicTags": [
      "NLP & LLMs",
      "Agents & MCP"
    ]
  },
  {
    "id": "ai-res-07",
    "workbookRow": 7,
    "provider": "Hugging Face",
    "resource": "LLM course",
    "url": "https://huggingface.co/learn/llm-course",
    "bestFor": "Transformers and ecosystem",
    "use": "Core",
    "type": "Course",
    "topicTags": [
      "NLP & LLMs"
    ]
  },
  {
    "id": "ai-res-08",
    "workbookRow": 8,
    "provider": "Stanford",
    "resource": "CS224N NLP with Deep Learning",
    "url": "https://web.stanford.edu/class/cs224n/",
    "bestFor": "NLP, neural networks, transformers, LLMs",
    "use": "Core",
    "type": "Course",
    "topicTags": [
      "Deep Learning",
      "NLP & LLMs"
    ]
  },
  {
    "id": "ai-res-09",
    "workbookRow": 9,
    "provider": "Stanford",
    "resource": "CS231n Convolutional Neural Networks",
    "url": "https://cs231n.github.io/",
    "bestFor": "CNNs and computer vision",
    "use": "Optional",
    "type": "Course",
    "topicTags": [
      "Deep Learning"
    ]
  },
  {
    "id": "ai-res-10",
    "workbookRow": 10,
    "provider": "Deep Learning",
    "resource": "Deep Learning textbook (free)",
    "url": "https://www.deeplearningbook.org/",
    "bestFor": "Math and deep learning theory",
    "use": "Reference",
    "type": "Book",
    "topicTags": [
      "Deep Learning"
    ]
  },
  {
    "id": "ai-res-11",
    "workbookRow": 11,
    "provider": "D2L",
    "resource": "Dive into Deep Learning",
    "url": "https://d2l.ai/",
    "bestFor": "Interactive deep learning textbook",
    "use": "Core",
    "type": "Book",
    "topicTags": [
      "Deep Learning"
    ]
  },
  {
    "id": "ai-res-12",
    "workbookRow": 12,
    "provider": "Karpathy",
    "resource": "Neural Networks: Zero to Hero",
    "url": "https://karpathy.ai/zero-to-hero.html",
    "bestFor": "Build neural nets from scratch",
    "use": "Core",
    "type": "Course",
    "topicTags": [
      "Deep Learning"
    ]
  },
  {
    "id": "ai-res-13",
    "workbookRow": 13,
    "provider": "Full Stack Deep Learning",
    "resource": "Course",
    "url": "https://fullstackdeeplearning.com/",
    "bestFor": "End-to-end ML/AI product engineering",
    "use": "Core",
    "type": "Course",
    "topicTags": [
      "Deep Learning",
      "Observability & Ops"
    ]
  },
  {
    "id": "ai-res-14",
    "workbookRow": 14,
    "provider": "Prompting Guide",
    "resource": "Prompt Engineering Guide",
    "url": "https://www.promptingguide.ai/",
    "bestFor": "Prompting techniques and papers",
    "use": "Reference",
    "type": "Guide",
    "topicTags": [
      "NLP & LLMs"
    ]
  },
  {
    "id": "ai-res-15",
    "workbookRow": 15,
    "provider": "Anthropic",
    "resource": "Engineering articles",
    "url": "https://www.anthropic.com/engineering",
    "bestFor": "Agents, context engineering, evals",
    "use": "Reference",
    "type": "Guide",
    "topicTags": [
      "Agents & MCP",
      "Evaluation & Security"
    ]
  },
  {
    "id": "ai-res-16",
    "workbookRow": 16,
    "provider": "LangChain",
    "resource": "LangChain / LangGraph docs",
    "url": "https://docs.langchain.com/",
    "bestFor": "Orchestration and agents",
    "use": "Tool docs",
    "type": "Docs",
    "topicTags": [
      "Agents & MCP"
    ]
  },
  {
    "id": "ai-res-17",
    "workbookRow": 17,
    "provider": "LlamaIndex",
    "resource": "Documentation",
    "url": "https://docs.llamaindex.ai/",
    "bestFor": "RAG and data agents",
    "use": "Tool docs",
    "type": "Docs",
    "topicTags": [
      "RAG & Retrieval",
      "Agents & MCP"
    ]
  },
  {
    "id": "ai-res-18",
    "workbookRow": 18,
    "provider": "Qdrant",
    "resource": "Documentation",
    "url": "https://qdrant.tech/documentation/",
    "bestFor": "Vector search and filters",
    "use": "Tool docs",
    "type": "Docs",
    "topicTags": [
      "RAG & Retrieval"
    ]
  },
  {
    "id": "ai-res-19",
    "workbookRow": 19,
    "provider": "Ragas",
    "resource": "Documentation",
    "url": "https://docs.ragas.io/",
    "bestFor": "RAG evaluation",
    "use": "Tool docs",
    "type": "Docs",
    "topicTags": [
      "RAG & Retrieval",
      "Evaluation & Security"
    ]
  },
  {
    "id": "ai-res-20",
    "workbookRow": 20,
    "provider": "Promptfoo",
    "resource": "Documentation",
    "url": "https://www.promptfoo.dev/docs/",
    "bestFor": "Prompt testing and red teaming",
    "use": "Tool docs",
    "type": "Docs",
    "topicTags": [
      "NLP & LLMs",
      "Evaluation & Security"
    ]
  },
  {
    "id": "ai-res-21",
    "workbookRow": 21,
    "provider": "Phoenix",
    "resource": "Arize Phoenix docs",
    "url": "https://arize.com/docs/phoenix",
    "bestFor": "Tracing and evaluation",
    "use": "Tool docs",
    "type": "Docs",
    "topicTags": [
      "Evaluation & Security",
      "Observability & Ops"
    ]
  },
  {
    "id": "ai-res-22",
    "workbookRow": 22,
    "provider": "MCP",
    "resource": "Model Context Protocol docs",
    "url": "https://modelcontextprotocol.io/",
    "bestFor": "MCP architecture and server building",
    "use": "Core",
    "type": "Docs",
    "topicTags": [
      "Agents & MCP"
    ]
  },
  {
    "id": "ai-res-23",
    "workbookRow": 23,
    "provider": "OWASP",
    "resource": "OWASP GenAI Security Project",
    "url": "https://genai.owasp.org/",
    "bestFor": "LLM threat taxonomy",
    "use": "Core",
    "type": "Guide",
    "topicTags": [
      "NLP & LLMs",
      "Evaluation & Security"
    ]
  },
  {
    "id": "ai-res-24",
    "workbookRow": 24,
    "provider": "NIST",
    "resource": "AI Risk Management Framework",
    "url": "https://www.nist.gov/itl/ai-risk-management-framework",
    "bestFor": "Governance and risk",
    "use": "Reference",
    "type": "Guide",
    "topicTags": [
      "Evaluation & Security"
    ]
  },
  {
    "id": "ai-res-25",
    "workbookRow": 25,
    "provider": "TRL",
    "resource": "Hugging Face TRL",
    "url": "https://huggingface.co/docs/trl",
    "bestFor": "SFT, DPO, RLHF",
    "use": "Tool docs",
    "type": "Docs",
    "topicTags": [
      "Fine-tuning & Serving"
    ]
  },
  {
    "id": "ai-res-26",
    "workbookRow": 26,
    "provider": "PEFT",
    "resource": "Hugging Face PEFT",
    "url": "https://huggingface.co/docs/peft",
    "bestFor": "LoRA and adapter tuning",
    "use": "Tool docs",
    "type": "Docs",
    "topicTags": [
      "Fine-tuning & Serving"
    ]
  },
  {
    "id": "ai-res-27",
    "workbookRow": 27,
    "provider": "vLLM",
    "resource": "Documentation",
    "url": "https://docs.vllm.ai/",
    "bestFor": "Serving and inference optimization",
    "use": "Tool docs",
    "type": "Docs",
    "topicTags": [
      "NLP & LLMs",
      "Fine-tuning & Serving"
    ]
  },
  {
    "id": "ai-res-28",
    "workbookRow": 28,
    "provider": "OpenTelemetry",
    "resource": "Documentation",
    "url": "https://opentelemetry.io/docs/",
    "bestFor": "Observability fundamentals",
    "use": "Tool docs",
    "type": "Docs",
    "topicTags": [
      "Observability & Ops"
    ]
  },
  {
    "id": "ai-res-29",
    "workbookRow": 29,
    "provider": "FastAPI",
    "resource": "Tutorial",
    "url": "https://fastapi.tiangolo.com/tutorial/",
    "bestFor": "Python API engineering",
    "use": "Tool docs",
    "type": "Docs",
    "topicTags": [
      "Foundations"
    ]
  },
  {
    "id": "ai-res-30",
    "workbookRow": 30,
    "provider": "Docker",
    "resource": "Get started",
    "url": "https://docs.docker.com/get-started/",
    "bestFor": "Containerization",
    "use": "Tool docs",
    "type": "Docs",
    "topicTags": [
      "Foundations"
    ]
  },
  {
    "id": "ai-res-31",
    "workbookRow": 31,
    "provider": "Chip Huyen",
    "resource": "AI Engineering book resources",
    "url": "https://github.com/chiphuyen/aie-book",
    "bestFor": "AI application engineering concepts",
    "use": "Reference",
    "type": "Repo",
    "topicTags": [
      "NLP & LLMs"
    ]
  },
  {
    "id": "ai-res-32",
    "workbookRow": 32,
    "provider": "Andrej Karpathy",
    "resource": "YouTube channel",
    "url": "https://www.youtube.com/@AndrejKarpathy",
    "bestFor": "Neural nets and LLM internals",
    "use": "Video",
    "type": "Video",
    "topicTags": [
      "Deep Learning",
      "NLP & LLMs"
    ]
  },
  {
    "id": "ai-res-33",
    "workbookRow": 33,
    "provider": "Coursera",
    "resource": "Free-to-audit courses (availability varies)",
    "url": "https://www.coursera.org/",
    "bestFor": "Supplementary structured learning",
    "use": "Check audit availability",
    "type": "Course",
    "topicTags": [
      "General"
    ]
  }
];

export const aiResearchPapers: AiPaperItem[] = [
  {
    "id": "ai-pap-02",
    "workbookRow": 2,
    "authorsYear": "Rumelhart et al. (1986)",
    "title": "Learning representations by back-propagating errors",
    "url": "https://www.nature.com/articles/323533a0",
    "whyRead": "Backpropagation",
    "levels": [
      "L1"
    ],
    "topics": [
      "Deep learning & NLP history"
    ]
  },
  {
    "id": "ai-pap-03",
    "workbookRow": 3,
    "authorsYear": "Hochreiter & Schmidhuber (1997)",
    "title": "Long Short-Term Memory",
    "url": "https://www.bioinf.jku.at/publications/older/2604.pdf",
    "whyRead": "LSTM",
    "levels": [
      "L1"
    ],
    "topics": [
      "RNNs, LSTMs & sequence models"
    ]
  },
  {
    "id": "ai-pap-04",
    "workbookRow": 4,
    "authorsYear": "Vaswani et al. (2017)",
    "title": "Attention Is All You Need",
    "url": "https://arxiv.org/abs/1706.03762",
    "whyRead": "Transformers",
    "levels": [
      "L1"
    ],
    "topics": [
      "Attention from first principles",
      "Transformer architecture"
    ]
  },
  {
    "id": "ai-pap-05",
    "workbookRow": 5,
    "authorsYear": "Devlin et al. (2018)",
    "title": "BERT: Pre-training of Deep Bidirectional Transformers",
    "url": "https://arxiv.org/abs/1810.04805",
    "whyRead": "Encoder models",
    "levels": [],
    "topics": [
      "Encoder models"
    ]
  },
  {
    "id": "ai-pap-06",
    "workbookRow": 6,
    "authorsYear": "Radford et al. (2019)",
    "title": "Language Models are Unsupervised Multitask Learners",
    "url": "https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf",
    "whyRead": "GPT-style pretraining",
    "levels": [],
    "topics": [
      "GPT-style pretraining"
    ]
  },
  {
    "id": "ai-pap-07",
    "workbookRow": 7,
    "authorsYear": "Brown et al. (2020)",
    "title": "Language Models are Few-Shot Learners",
    "url": "https://arxiv.org/abs/2005.14165",
    "whyRead": "In-context learning",
    "levels": [
      "L3"
    ],
    "topics": [
      "Prompt fundamentals"
    ]
  },
  {
    "id": "ai-pap-08",
    "workbookRow": 8,
    "authorsYear": "Kaplan et al. (2020)",
    "title": "Scaling Laws for Neural Language Models",
    "url": "https://arxiv.org/abs/2001.08361",
    "whyRead": "Scaling",
    "levels": [
      "L1"
    ],
    "topics": [
      "LLM pretraining & scaling"
    ]
  },
  {
    "id": "ai-pap-09",
    "workbookRow": 9,
    "authorsYear": "Hoffmann et al. (2022)",
    "title": "Training Compute-Optimal Large Language Models (Chinchilla)",
    "url": "https://arxiv.org/abs/2203.15556",
    "whyRead": "Data/compute scaling",
    "levels": [
      "L1"
    ],
    "topics": [
      "LLM pretraining & scaling"
    ]
  },
  {
    "id": "ai-pap-10",
    "workbookRow": 10,
    "authorsYear": "Lewis et al. (2020)",
    "title": "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks",
    "url": "https://arxiv.org/abs/2005.11401",
    "whyRead": "RAG",
    "levels": [
      "L4",
      "L14"
    ],
    "topics": [
      "Production RAG application",
      "RAG architecture"
    ]
  },
  {
    "id": "ai-pap-11",
    "workbookRow": 11,
    "authorsYear": "Reimers & Gurevych (2019)",
    "title": "Sentence-BERT",
    "url": "https://arxiv.org/abs/1908.10084",
    "whyRead": "Embeddings",
    "levels": [
      "L4"
    ],
    "topics": [
      "Embedding fundamentals"
    ]
  },
  {
    "id": "ai-pap-12",
    "workbookRow": 12,
    "authorsYear": "Malkov & Yashunin (2016)",
    "title": "Efficient and Robust Approximate Nearest Neighbor Search Using HNSW",
    "url": "https://arxiv.org/abs/1603.09320",
    "whyRead": "Vector indexing",
    "levels": [
      "L4"
    ],
    "topics": [
      "Vector indexing & databases"
    ]
  },
  {
    "id": "ai-pap-13",
    "workbookRow": 13,
    "authorsYear": "Gao et al. (2023)",
    "title": "Retrieval-Augmented Generation for Large Language Models: A Survey",
    "url": "https://arxiv.org/abs/2312.10997",
    "whyRead": "RAG taxonomy",
    "levels": [
      "L4",
      "L14"
    ],
    "topics": [
      "Document processing & chunking",
      "Production RAG application"
    ]
  },
  {
    "id": "ai-pap-14",
    "workbookRow": 14,
    "authorsYear": "Gao et al. (2022)",
    "title": "Precise Zero-Shot Dense Retrieval without Relevance Labels (HyDE)",
    "url": "https://arxiv.org/abs/2212.10496",
    "whyRead": "Query expansion",
    "levels": [
      "L4"
    ],
    "topics": [
      "Reranking & advanced retrieval"
    ]
  },
  {
    "id": "ai-pap-15",
    "workbookRow": 15,
    "authorsYear": "Khattab & Zaharia (2020)",
    "title": "ColBERT: Efficient and Effective Passage Search",
    "url": "https://arxiv.org/abs/2004.12832",
    "whyRead": "Late interaction",
    "levels": [
      "L4"
    ],
    "topics": [
      "Reranking & advanced retrieval"
    ]
  },
  {
    "id": "ai-pap-16",
    "workbookRow": 16,
    "authorsYear": "Asai et al. (2023)",
    "title": "Self-RAG: Learning to Retrieve, Generate, and Critique through Self-Reflection",
    "url": "https://arxiv.org/abs/2310.11511",
    "whyRead": "Adaptive RAG",
    "levels": [
      "L4"
    ],
    "topics": [
      "RAG architectures"
    ]
  },
  {
    "id": "ai-pap-17",
    "workbookRow": 17,
    "authorsYear": "Edge et al. (2024)",
    "title": "From Local to Global: A Graph RAG Approach to Query-Focused Summarization",
    "url": "https://arxiv.org/abs/2404.16130",
    "whyRead": "GraphRAG",
    "levels": [
      "L4"
    ],
    "topics": [
      "RAG architectures"
    ]
  },
  {
    "id": "ai-pap-18",
    "workbookRow": 18,
    "authorsYear": "Yao et al. (2022)",
    "title": "ReAct: Synergizing Reasoning and Acting in Language Models",
    "url": "https://arxiv.org/abs/2210.03629",
    "whyRead": "Agents",
    "levels": [
      "L3",
      "L5",
      "L14"
    ],
    "topics": [
      "Agent framework from scratch",
      "Agents from first principles",
      "Planning & execution patterns",
      "Reasoning & decomposition"
    ]
  },
  {
    "id": "ai-pap-19",
    "workbookRow": 19,
    "authorsYear": "Schick et al. (2023)",
    "title": "Toolformer: Language Models Can Teach Themselves to Use Tools",
    "url": "https://arxiv.org/abs/2302.04761",
    "whyRead": "Tool use",
    "levels": [
      "L2",
      "L5"
    ],
    "topics": [
      "Tool use & function execution",
      "Tool/function calling"
    ]
  },
  {
    "id": "ai-pap-20",
    "workbookRow": 20,
    "authorsYear": "Shinn et al. (2023)",
    "title": "Reflexion: Language Agents with Verbal Reinforcement Learning",
    "url": "https://arxiv.org/abs/2303.11366",
    "whyRead": "Agent reflection",
    "levels": [
      "L5"
    ],
    "topics": [
      "Planning & execution patterns"
    ]
  },
  {
    "id": "ai-pap-21",
    "workbookRow": 21,
    "authorsYear": "Liu et al. (2023)",
    "title": "Lost in the Middle: How Language Models Use Long Contexts",
    "url": "https://arxiv.org/abs/2307.03172",
    "whyRead": "Context engineering",
    "levels": [
      "L6"
    ],
    "topics": [
      "Context window management"
    ]
  },
  {
    "id": "ai-pap-22",
    "workbookRow": 22,
    "authorsYear": "Park et al. (2023)",
    "title": "Generative Agents: Interactive Simulacra of Human Behavior",
    "url": "https://arxiv.org/abs/2304.03442",
    "whyRead": "Memory",
    "levels": [
      "L6",
      "L14"
    ],
    "topics": [
      "Agent memory systems",
      "Memory framework"
    ]
  },
  {
    "id": "ai-pap-23",
    "workbookRow": 23,
    "authorsYear": "Packer et al. (2023)",
    "title": "MemGPT: Towards LLMs as Operating Systems",
    "url": "https://arxiv.org/abs/2310.08560",
    "whyRead": "Memory",
    "levels": [
      "L6",
      "L14"
    ],
    "topics": [
      "Agent memory systems",
      "Memory framework"
    ]
  },
  {
    "id": "ai-pap-24",
    "workbookRow": 24,
    "authorsYear": "Zheng et al. (2023)",
    "title": "Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena",
    "url": "https://arxiv.org/abs/2306.05685",
    "whyRead": "LLM evaluation",
    "levels": [
      "L7"
    ],
    "topics": [
      "Evaluators & metrics",
      "LLM evaluation design"
    ]
  },
  {
    "id": "ai-pap-25",
    "workbookRow": 25,
    "authorsYear": "Liu et al. (2023)",
    "title": "AgentBench: Evaluating LLMs as Agents",
    "url": "https://arxiv.org/abs/2308.03688",
    "whyRead": "Agent evaluation",
    "levels": [
      "L7"
    ],
    "topics": [
      "Agent & tool-use evaluations"
    ]
  },
  {
    "id": "ai-pap-26",
    "workbookRow": 26,
    "authorsYear": "Greshake et al. (2023)",
    "title": "More than you've asked for: A Comprehensive Analysis of Novel Prompt Injection Threats",
    "url": "https://arxiv.org/abs/2302.12173",
    "whyRead": "Security",
    "levels": [
      "L8"
    ],
    "topics": [
      "Prompt injection & data leakage"
    ]
  },
  {
    "id": "ai-pap-27",
    "workbookRow": 27,
    "authorsYear": "Dosovitskiy et al. (2020)",
    "title": "An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale",
    "url": "https://arxiv.org/abs/2010.11929",
    "whyRead": "Vision transformers",
    "levels": [
      "L12"
    ],
    "topics": [
      "Vision & image models"
    ]
  },
  {
    "id": "ai-pap-28",
    "workbookRow": 28,
    "authorsYear": "Radford et al. (2021)",
    "title": "Learning Transferable Visual Models From Natural Language Supervision (CLIP)",
    "url": "https://arxiv.org/abs/2103.00020",
    "whyRead": "Vision-language",
    "levels": [
      "L12",
      "L14"
    ],
    "topics": [
      "Multimodal assistant",
      "Vision & image models"
    ]
  },
  {
    "id": "ai-pap-29",
    "workbookRow": 29,
    "authorsYear": "Radford et al. (2022)",
    "title": "Robust Speech Recognition via Large-Scale Weak Supervision (Whisper)",
    "url": "https://arxiv.org/abs/2212.04356",
    "whyRead": "Speech",
    "levels": [
      "L12",
      "L14"
    ],
    "topics": [
      "Audio & speech",
      "Multimodal assistant"
    ]
  },
  {
    "id": "ai-pap-30",
    "workbookRow": 30,
    "authorsYear": "Hu et al. (2021)",
    "title": "LoRA: Low-Rank Adaptation of Large Language Models",
    "url": "https://arxiv.org/abs/2106.09685",
    "whyRead": "PEFT",
    "levels": [
      "L13",
      "L14"
    ],
    "topics": [
      "PEFT, LoRA & QLoRA",
      "RL fine-tuning + evaluation project"
    ]
  },
  {
    "id": "ai-pap-31",
    "workbookRow": 31,
    "authorsYear": "Dettmers et al. (2023)",
    "title": "QLoRA: Efficient Finetuning of Quantized LLMs",
    "url": "https://arxiv.org/abs/2305.14314",
    "whyRead": "Quantized fine-tuning",
    "levels": [
      "L13"
    ],
    "topics": [
      "PEFT, LoRA & QLoRA"
    ]
  },
  {
    "id": "ai-pap-32",
    "workbookRow": 32,
    "authorsYear": "Ouyang et al. (2022)",
    "title": "Training language models to follow instructions with human feedback",
    "url": "https://arxiv.org/abs/2203.02155",
    "whyRead": "RLHF",
    "levels": [
      "L13"
    ],
    "topics": [
      "Preference optimization & RLHF",
      "Supervised fine-tuning"
    ]
  },
  {
    "id": "ai-pap-33",
    "workbookRow": 33,
    "authorsYear": "Rafailov et al. (2023)",
    "title": "Direct Preference Optimization: Your Language Model is Secretly a Reward Model",
    "url": "https://arxiv.org/abs/2305.18290",
    "whyRead": "DPO",
    "levels": [
      "L13",
      "L14"
    ],
    "topics": [
      "Preference optimization & RLHF",
      "RL fine-tuning & writing evals",
      "RL fine-tuning + evaluation project"
    ]
  },
  {
    "id": "ai-pap-34",
    "workbookRow": 34,
    "authorsYear": "Schulman et al. (2017)",
    "title": "Proximal Policy Optimization Algorithms",
    "url": "https://arxiv.org/abs/1707.06347",
    "whyRead": "RL",
    "levels": [
      "L13"
    ],
    "topics": [
      "RL fine-tuning & writing evals"
    ]
  },
  {
    "id": "ai-pap-35",
    "workbookRow": 35,
    "authorsYear": "Kwon et al. (2023)",
    "title": "Efficient Memory Management for Large Language Model Serving with PagedAttention",
    "url": "https://arxiv.org/abs/2309.06180",
    "whyRead": "Inference",
    "levels": [
      "L11"
    ],
    "topics": [
      "Inference optimization",
      "Open-weight model hosting"
    ]
  },
  {
    "id": "ai-pap-36",
    "workbookRow": 36,
    "authorsYear": "Dettmers et al. (2022)",
    "title": "LLM.int8(): 8-bit Matrix Multiplication for Transformers at Scale",
    "url": "https://arxiv.org/abs/2208.07339",
    "whyRead": "Quantization",
    "levels": [
      "L11"
    ],
    "topics": [
      "Inference optimization"
    ]
  },
  {
    "id": "ai-pap-37",
    "workbookRow": 37,
    "authorsYear": "Paszke et al. (2019)",
    "title": "PyTorch: An Imperative Style, High-Performance Deep Learning Library",
    "url": "https://arxiv.org/abs/1912.01703",
    "whyRead": "PyTorch",
    "levels": [
      "L1"
    ],
    "topics": [
      "PyTorch essentials"
    ]
  }
];

export const aiProjects: AiProjectItem[] = [
  {
    "id": "ai-proj-p1",
    "workbookRow": 2,
    "code": "P1",
    "name": "Neural network from scratch",
    "scope": "NumPy MLP + backprop; compare with PyTorch; document loss and metrics",
    "roadmapLevels": "L1",
    "priority": "Core"
  },
  {
    "id": "ai-proj-p2",
    "workbookRow": 3,
    "code": "P2",
    "name": "Transformer mini-implementation",
    "scope": "Tokenizer + self-attention + transformer block + next-token toy model",
    "roadmapLevels": "L1",
    "priority": "Core"
  },
  {
    "id": "ai-proj-p3",
    "workbookRow": 4,
    "code": "P3",
    "name": "LLM API product",
    "scope": "Streaming chat API, structured outputs, tool calling, retries, auth and rate limits",
    "roadmapLevels": "L2-L3",
    "priority": "Core"
  },
  {
    "id": "ai-proj-p4",
    "workbookRow": 5,
    "code": "P4",
    "name": "Hybrid search engine",
    "scope": "BM25 + dense embeddings + metadata filters + reranking + retrieval metrics",
    "roadmapLevels": "L4",
    "priority": "Core"
  },
  {
    "id": "ai-proj-p5",
    "workbookRow": 6,
    "code": "P5",
    "name": "Production RAG assistant",
    "scope": "Document ingestion, citations, hybrid retrieval, eval suite, tracing, deployment",
    "roadmapLevels": "L4,L7,L10",
    "priority": "Core"
  },
  {
    "id": "ai-proj-p6",
    "workbookRow": 7,
    "code": "P6",
    "name": "Agent framework from first principles",
    "scope": "Agent loop, tools, state, memory, budgets, retries, approvals and traces",
    "roadmapLevels": "L5-L6",
    "priority": "Core"
  },
  {
    "id": "ai-proj-p7",
    "workbookRow": 8,
    "code": "P7",
    "name": "MCP server",
    "scope": "Expose tools/resources/prompts; connect to a client; add auth and tests",
    "roadmapLevels": "L5",
    "priority": "Core"
  },
  {
    "id": "ai-proj-p8",
    "workbookRow": 9,
    "code": "P8",
    "name": "Memory framework",
    "scope": "Working/episodic/semantic memory, summarization, provenance, deletion controls",
    "roadmapLevels": "L6",
    "priority": "Core"
  },
  {
    "id": "ai-proj-p9",
    "workbookRow": 10,
    "code": "P9",
    "name": "Secure agentic RAG",
    "scope": "Indirect prompt injection tests, least-privilege tools, sandbox and red-team report",
    "roadmapLevels": "L8",
    "priority": "Core"
  },
  {
    "id": "ai-proj-p10",
    "workbookRow": 11,
    "code": "P10",
    "name": "LLMOps platform",
    "scope": "Prompt registry, eval CI, traces, dashboards, cost tracking, canary and rollback",
    "roadmapLevels": "L7-L10",
    "priority": "Core"
  },
  {
    "id": "ai-proj-p11",
    "workbookRow": 12,
    "code": "P11",
    "name": "Devin-style coding agent",
    "scope": "Issue → plan → code changes → sandbox tests → human review; no unrestricted execution",
    "roadmapLevels": "L5,L8,L10",
    "priority": "Advanced"
  },
  {
    "id": "ai-proj-p12",
    "workbookRow": 13,
    "code": "P12",
    "name": "LoRA/QLoRA fine-tuning study",
    "scope": "Curate data, tune small model, compare to prompted baseline, publish evals and costs",
    "roadmapLevels": "L13",
    "priority": "Advanced"
  },
  {
    "id": "ai-proj-p13",
    "workbookRow": 14,
    "code": "P13",
    "name": "Multimodal assistant",
    "scope": "Image/audio/video input, retrieval, tool use, grounded outputs and modality-specific evals",
    "roadmapLevels": "L12",
    "priority": "Advanced"
  },
  {
    "id": "ai-proj-p14",
    "workbookRow": 15,
    "code": "P14",
    "name": "End-to-end AI SaaS",
    "scope": "Multi-tenant product with auth, usage quotas, billing simulation, model routing and monitoring",
    "roadmapLevels": "L9-L11",
    "priority": "Advanced"
  }
];
