const GITHUB_USERNAME = "Mokshitha1303";
const GITHUB_REPOS_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated&direction=desc`;

const PUBLICATION = {
  title:
    "Optimizing CNNs for Leaf Disease Detection: A Comparative Analysis of Algorithms, Activation Functions, and Performance Metrics",
  venue: "IEEE conference paper",
  publishedOn: "November 15, 2024",
  doi: "10.1109/SILCON63976.2024.10910754",
  authors:
    "Nitisha S., N. Mohith, R. Vinay, Monika Agarwal, Aparajita Sinha, and M. Mokshitha",
  summary:
    "This is my published paper on leaf disease detection using CNN-based modelling. It compares algorithms, activation functions, and evaluation metrics to understand the performance tradeoffs clearly.",
  link: "https://ieeexplore.ieee.org/document/10910754"
};

const CERTIFICATIONS = [
  {
    title: "Generative AI Essentials: Using LLMs to Work with Data",
    issuer: "IBM SkillsBuild",
    issuedLabel: "Mar 12, 2026",
    sortDate: "2026-03-12",
    priority: 0,
    details: "Credly badge on LLM workflows for working with data.",
    fileName: "GenerativeAIEssentialsUsingLLMstoWorkwithData_Badge20260312-33-n0cspn.pdf"
  },
  {
    title: "Retrieval-Augmented Generation for Enhanced AI Outputs",
    issuer: "IBM SkillsBuild",
    issuedLabel: "Mar 8, 2026",
    sortDate: "2026-03-08",
    priority: 0,
    details: "Credly badge focused on RAG pipelines and grounded AI outputs.",
    fileName: "Retrieval-AugmentedGenerationforEnhancedAIOutputs_Badge20260308-31-dor06t.pdf"
  },
  {
    title: "Introduction to Machine Learning",
    issuer: "NPTEL",
    issuedLabel: "Jul-Sep 2023",
    sortDate: "2023-10-09",
    priority: 1,
    details: "Elite NPTEL online certification.",
    fileName: "ENG21AM0076 NPTEL Certificate.pdf"
  },
  {
    title: "Complete Data Science BootCamp",
    issuer: "Udemy",
    issuedLabel: "Mar 31, 2026",
    sortDate: "2026-03-31",
    priority: 2,
    details: "Instructor: Raj Chhabria | 7.5 total hours",
    fileName: "Complete Data Science BootCamp.pdf"
  },
  {
    title: "Data Science: Python for Data Analysis Full Bootcamp",
    issuer: "Udemy",
    issuedLabel: "Mar 31, 2026",
    sortDate: "2026-03-31",
    priority: 2,
    details: "Instructor: Ahmed El Mohandes, SDE Arts | 6 total hours",
    fileName: "Data Science- Pyhton for Data Analysis Full Bootcamp.pdf"
  },
  {
    title: "Human Research - Data or Specimens Only Research",
    issuer: "CITI Program",
    issuedLabel: "Feb 4, 2026",
    sortDate: "2026-02-04",
    priority: 2,
    details: "Basic course completion under MIT affiliate requirements.",
    fileName: "citiCompletionCertificate_15326993_75172658.pdf"
  },
  {
    title: "Microsoft Access Complete Beginner to Advanced",
    issuer: "Udemy",
    issuedLabel: "Apr 8, 2025",
    sortDate: "2025-04-08",
    priority: 2,
    details: "Instructor: Kyle Pew, Office Newb | 13.5 total hours",
    fileName: "Microsoft Access Beginner to Advanced.pdf"
  },
  {
    title: "Excel - Microsoft Excel Course Beginner to Expert 2023",
    issuer: "Udemy",
    issuedLabel: "Nov 18, 2023",
    sortDate: "2023-11-18",
    priority: 2,
    details: "Instructor: Web Oral | 3.5 total hours",
    fileName: "Excel-Microsoft Excel Course Beginner to Expert 2023.pdf"
  },
  {
    title: "SQL Bootcamp 2024: Master SQL & PostgreSQL - Hands-On Course",
    issuer: "Udemy",
    issuedLabel: "Nov 18, 2023",
    sortDate: "2023-11-18",
    priority: 2,
    details: "Instructor: Temotec Learning Academy | 4 total hours",
    fileName: "UC-3a0a5174-64b4-4afa-af4f-f92621f8cd7a.pdf"
  },
  {
    title: "Web Design Course for Beginners to Intermediate",
    issuer: "Udemy",
    issuedLabel: "Nov 18, 2023",
    sortDate: "2023-11-18",
    priority: 2,
    details: "Instructor: Stephen Koel Soren | 6 total hours",
    fileName: "Web Design Course for Beginners to Intermediate.pdf"
  },
  {
    title: "JavaScript (Basic)",
    issuer: "HackerRank",
    issuedLabel: "Dec 29, 2022",
    sortDate: "2022-12-29",
    priority: 2,
    details: "Skill certification from HackerRank.",
    fileName: "HackerRank certificate Java(basic).pdf"
  },
  {
    title: "JavaScript For Beginners Complete Course",
    issuer: "Udemy",
    issuedLabel: "Dec 29, 2022",
    sortDate: "2022-12-29",
    priority: 2,
    details: "Instructor: PROPER DOT INSTITUTE | 2 total hours",
    fileName: "Javascript for Beginners.pdf"
  }
];

const EDUCATION_ITEMS = [
  {
    institution: "Arizona State University",
    degree: "Master of Science in Computer Science",
    gpa: "3.56",
    level: "Graduate",
    focus: "Computer Science",
    summary:
      "Graduate study focused on advanced computer science foundations, systems, and applied computing.",
    tags: ["Graduate", "Computer Science", "GPA 3.56"]
  },
  {
    institution: "Dayananda Sagar University",
    degree: "Bachelor of Technology in Computer Science Engineering",
    gpa: "3.33",
    level: "Undergraduate",
    focus: "Artificial Intelligence and Machine Learning",
    summary:
      "Undergraduate program in computer science engineering with specialization in artificial intelligence and machine learning.",
    tags: ["Undergraduate", "AI & ML", "GPA 3.33"]
  }
];

const WORK_EXPERIENCE_ITEMS = [
  {
    company: "Samatha Technologies PVT LTD",
    role: "Technical Analyst Intern",
    duration: "Mar 5, 2025 - Aug 5, 2025",
    durationLabel: "5 months",
    type: "Internship",
    summary:
      "Studied the company's end-to-end operational workflow across order intake, production tracking, billing, payment follow-up, procurement, inventory monitoring, and worker attendance systems. Contributed to process improvement by supporting a deep learning solution to reduce manual data entry, building Microsoft Access-based data management workflows with department-specific visibility, and automating work-time and wage calculation from gate-entry records.",
    highlights: [
      "Mapped how operational data moved from order entry to manufacturing, billing, payments, and procurement.",
      "Worked on a deep learning model aimed at reducing manual data entry and maintenance effort.",
      "Built Microsoft Access workflows and automated attendance-based wage calculation."
    ],
    tags: ["Deep Learning", "Microsoft Access", "Automation"]
  },
  {
    company: "Neela Software",
    role: "Web Developer Intern",
    duration: "Nov 1, 2024 - Feb 28, 2025",
    durationLabel: "4 months",
    type: "Internship",
    summary:
      "Supported website maintenance and issue resolution for client projects, including banking websites developed according to customer requirements. Strengthened practical knowledge of SQL, tables, DBMS, and RDBMS concepts while gaining hands-on exposure to how production websites are built, maintained, and supported.",
    highlights: [
      "Observed and supported website maintenance and issue-resolution workflows.",
      "Built practical understanding of SQL, tables, DBMS, and RDBMS concepts.",
      "Learned how customer-focused websites are structured, delivered, and maintained."
    ],
    tags: ["Web Development", "SQL", "RDBMS"]
  }
];

const EVENT_ITEMS = [
  {
    name: "Inter-Continental Innovo Quest",
    eventType: "Hackathon",
    role: "Student Organizer",
    duration: "Mar 1, 2024 - Mar 3, 2024",
    durationLabel: "3 days",
    location: "Dayananda Sagar University, Bangalore, India",
    summary:
      "Helped organize a 30-hour inter-continental hackathon hosted between Dayananda Sagar University, India and LeTourneau University, USA. Supported participants through setup guidance, tool troubleshooting, and presentation-stage assistance so the event could run smoothly from coding rounds to final demos.",
    highlights: [
      "Coordinated a cross-campus hackathon that connected student teams from India and the United States.",
      "Worked on the tech support team to resolve setup and tooling issues during coding sessions.",
      "Assisted participants during presentations and final demonstrations."
    ],
    tags: ["Hackathon", "Tech Support", "Coordination"],
    accent: "rgba(88, 131, 196, 0.18)"
  },
  {
    name: "Taranga",
    eventType: "Cultural Event",
    role: "Organizer",
    duration: "Apr 25, 2023 - Apr 26, 2023",
    durationLabel: "2 days",
    location: "Dayananda Sagar University, Bangalore, India",
    summary:
      "Supported the on-ground organization of Taranga, a two-day cultural showcase featuring dance performances, ramp walk segments, and fashion events. Managed attendee movement and access control to keep entry flow and venue operations organized throughout the program.",
    highlights: [
      "Managed crowd flow and entry lines during multiple cultural performances.",
      "Handled ticket verification and stamping for organized access control.",
      "Helped maintain smooth attendee movement across event areas."
    ],
    tags: ["Cultural Event", "Operations", "Access Control"],
    accent: "rgba(205, 104, 70, 0.18)"
  },
  {
    name: "IEEE CENTCON Research Conference",
    eventType: "Research Conference",
    role: "Student Volunteer",
    duration: "Dec 22, 2022 - Dec 24, 2022",
    durationLabel: "3 days",
    location: "Dayananda Sagar University, Bangalore, India",
    summary:
      "Supported IEEE CENTCON, a three-day research conference with paper presentations and jury review. Assisted with session setup, guest support, and presentation troubleshooting so speakers, reviewers, and attendees could move through the conference smoothly and on schedule.",
    highlights: [
      "Supported research paper presentation sessions and conference logistics.",
      "Resolved presentation and setup issues for speakers and participants.",
      "Guided attendees and teams to the right resources during the event."
    ],
    tags: ["IEEE", "Conference", "Tech Support"],
    accent: "rgba(126, 108, 255, 0.18)"
  },
  {
    name: "Hackathon",
    eventType: "Coding Event",
    role: "Volunteer",
    duration: "Nov 25, 2022",
    durationLabel: "1 day",
    location: "Dayananda Sagar University, Bangalore, India",
    summary:
      "Supported a coding event in which participants worked on assigned topics, developed application ideas, and prepared presentations around their proposed solutions. Worked on the tech support team to guide participants and resolve setup or tool issues throughout the event.",
    highlights: [
      "Assisted participants during coding and presentation preparation.",
      "Provided technical support for setup and tooling issues.",
      "Helped keep the event flow smooth for all participating teams."
    ],
    tags: ["Hackathon", "Volunteer", "Participant Support"],
    accent: "rgba(44, 201, 255, 0.16)"
  },
  {
    name: "Ideathon",
    eventType: "Innovation Event",
    role: "Participant",
    duration: "Jul 21, 2022",
    durationLabel: "1 day",
    location: "Dayananda Sagar University, Bangalore, India",
    summary:
      "Participated in an ideathon organized by the Department of Computer Science Engineering (AI&ML), where participants were assigned problem themes and asked to develop original solution ideas and present them clearly. The event focused on structured thinking, idea development, and communicating a concept effectively within a competitive academic setting.",
    highlights: [
      "Worked on assigned themes and developed an original solution idea for presentation.",
      "Structured the concept into a clear problem-solution narrative.",
      "Presented the idea in an academic innovation-event setting."
    ],
    tags: ["Ideathon", "Innovation", "Presentation"],
    accent: "rgba(242, 171, 73, 0.16)"
  }
];

const PROJECT_OVERRIDES = {
  "Agentic-NLQ-Copilot": {
    title: "Agentic NLQ Copilot",
    category: "GenAI Systems",
    featured: true,
    badge: "Featured",
    accent: "rgba(47, 118, 255, 0.22)",
    summary:
      "An NLQ-to-SQL copilot that converts business questions into executable SQL through schema-aware reasoning, validation, and guardrails.",
    story:
      "The system accepts a natural-language query, retrieves relevant schema context, generates SQL in multiple reasoning steps, and validates the output before execution. It is designed as an agentic pipeline rather than a single prompt response, so the focus is on safety, traceability, and reliable SQL generation.",
    highlights: [
      "Uses LangGraph orchestration for multi-step NLQ to SQL reasoning.",
      "Adds SQL safety checks and execution-aware validation.",
      "Supports benchmark-style evaluation for text-to-SQL performance."
    ],
    tech: ["LangGraph", "FastAPI", "Python", "SQL", "Benchmarking"],
    resources: {
      tools: ["LangGraph", "FastAPI", "Python", "SQL execution pipeline"],
      models: ["LLM-based text-to-SQL workflow"],
      datasets: ["Spider benchmark", "database schema metadata"]
    }
  },
  RAGOps: {
    title: "RAGOps on SciFact",
    category: "GenAI Systems",
    featured: false,
    badge: "RAG",
    accent: "rgba(71, 126, 214, 0.18)",
    summary:
      "A retrieval-augmented question answering system over SciFact that combines retrieval, reranking, grounded generation, and evaluation.",
    story:
      "The pipeline ingests the BEIR SciFact corpus, builds retrieval indexes, reranks candidate passages, and generates citation-grounded answers with fallback behavior when evidence is weak. It also includes API endpoints, offline evaluation, trace logging, and multiple LLM provider options for end-to-end RAG experimentation.",
    highlights: [
      "Uses hybrid retrieval with BM25 and dense embeddings.",
      "Reranks retrieved passages with a cross-encoder stage.",
      "Supports grounded generation, tracing, and evaluation metrics."
    ],
    tech: ["Python", "RAG", "SciFact", "Information retrieval", "Question answering"],
    resources: {
      tools: ["FastAPI", "Python", "BM25 retrieval", "Hugging Face datasets", "provider adapters"],
      models: ["Dense retriever", "Cross-encoder reranker", "LLM answer generator"],
      datasets: ["BEIR SciFact corpus", "SciFact queries", "SciFact qrels"]
    }
  },
  "Real-Time-Earthquake-Analytics": {
    title: "Real-Time Earthquake Analytics",
    category: "Analytics Platform",
    featured: true,
    badge: "Analytics",
    accent: "rgba(18, 162, 133, 0.24)",
    summary:
      "A real-time analytics workflow for earthquake events that ingests, validates, analyzes, and presents seismic activity data.",
    story:
      "The project pulls earthquake records from the USGS feed, stores and validates the data, applies anomaly detection and clustering logic, and surfaces the output through an analytics interface. It combines data engineering, quality checks, and data science into one continuous pipeline.",
    highlights: [
      "Automates ingestion from the USGS feed.",
      "Combines data quality checks with anomaly detection.",
      "Connects the backend pipeline to a user-facing analytics layer."
    ],
    tech: ["Python", "Streamlit", "USGS API", "Postgres", "Geospatial analytics"],
    resources: {
      tools: ["Python", "Streamlit", "Postgres", "USGS API"],
      models: ["Anomaly detection", "Clustering analysis"],
      datasets: ["USGS earthquake event feed"]
    }
  },
  "ChestXray14_Swin_base_classification": {
    title: "ChestXray14 Swin-Base Training Repo",
    category: "Healthcare AI",
    featured: true,
    badge: "Research",
    accent: "rgba(234, 105, 82, 0.22)",
    summary:
      "A training repository for multi-label thoracic disease classification on NIH ChestX-ray14 using a Swin-Base transformer.",
    story:
      "The repository trains and evaluates a Swin-Base vision transformer on chest X-ray images for multi-label disease prediction. It includes configuration files, checkpoints, official split handling, weighted loss setup, and training options for large-image experiments.",
    highlights: [
      "Uses weighted BCE loss, EMA weights, and resume-safe checkpoints.",
      "Handles official dataset splits for reproducible evaluation.",
      "Documents large-image and A100 training considerations."
    ],
    tech: ["PyTorch", "Swin Transformer", "Medical imaging", "ChestX-ray14"],
    resources: {
      tools: ["Python", "PyTorch", "training scripts", "checkpointing"],
      models: ["Swin-Base transformer"],
      datasets: ["NIH ChestX-ray14"]
    }
  },
  "Classification_ChestXray_14_Swin_Base": {
    title: "ChestX-ray14 Swin-Base Classification",
    category: "Healthcare AI",
    featured: false,
    badge: "Model",
    accent: "rgba(227, 88, 64, 0.2)",
    summary:
      "A chest X-ray disease classification project built around a Swin-Base transformer with a structured training and evaluation workflow.",
    story:
      "The model processes chest X-ray images at higher resolution and predicts multiple disease labels from a single scan. The repository focuses on training configuration, evaluation, checkpoint management, and transformer-based medical image classification.",
    highlights: [
      "Uses 512x512 image inputs for higher visual detail.",
      "Includes checkpointing and early stopping.",
      "Keeps configuration, scripts, and outputs organized."
    ],
    tech: ["Python", "PyTorch", "Transformers", "Medical imaging", "Swin-Base"],
    resources: {
      tools: ["Python", "PyTorch", "training and evaluation scripts"],
      models: ["Swin-Base transformer"],
      datasets: ["ChestX-ray14"]
    }
  },
  "Segmentation_pneumothorax_SwinBase": {
    title: "Pneumothorax Segmentation with Swin-UNet",
    category: "Healthcare AI",
    featured: true,
    badge: "Segmentation",
    accent: "rgba(187, 77, 105, 0.22)",
    summary:
      "A medical image segmentation project that uses a Swin-UNet pipeline to detect pneumothorax regions.",
    story:
      "The project performs pixel-level segmentation on pneumothorax images instead of image-level classification. It includes data preparation, training, testing, metric calculation, and result visualization for a transformer-based medical segmentation workflow.",
    highlights: [
      "Uses a Swin-UNet style architecture with a custom decoder.",
      "Covers preparation, training, testing, and visualization.",
      "Adds depth beyond image-level classification tasks."
    ],
    tech: ["PyTorch", "Swin-UNet", "Medical segmentation", "DICOM"],
    resources: {
      tools: ["Python", "PyTorch", "DICOM/image preprocessing", "visualization scripts"],
      models: ["Swin-UNet"],
      datasets: ["Pneumothorax image segmentation dataset"]
    }
  },
  "Parkinsons-Disease-Prediction": {
    title: "Parkinson's Disease Detection",
    category: "Healthcare AI",
    featured: false,
    badge: "CNN",
    accent: "rgba(246, 154, 74, 0.2)",
    summary:
      "A CNN-based classification project that uses spiral drawings to detect Parkinson's disease patterns.",
    story:
      "The workflow preprocesses spiral drawing images, trains a convolutional neural network, and predicts whether a drawing belongs to an affected or healthy case. The repository also tracks training behavior through loss and accuracy plots and evaluates the model with binary classification metrics.",
    highlights: [
      "Builds a CNN around spiral drawing classification.",
      "Uses Adam optimization and Binary Crossentropy loss.",
      "Evaluates with precision, recall, and binary accuracy."
    ],
    tech: ["Python", "CNN", "TensorFlow/Keras", "Medical AI"],
    resources: {
      tools: ["Python", "TensorFlow/Keras", "image preprocessing"],
      models: ["Convolutional neural network"],
      datasets: ["Spiral drawing image dataset"]
    }
  },
  "Punjabi-to-English-Translator": {
    title: "Punjabi to English Translator",
    category: "NLP",
    featured: false,
    badge: "Translation",
    accent: "rgba(121, 97, 255, 0.18)",
    summary:
      "A bilingual translation project for converting Punjabi to English and English to Punjabi.",
    story:
      "The project focuses on machine translation between Punjabi and English in both directions. It covers the basic translation pipeline of text preparation, language conversion, and notebook-based experimentation for bilingual NLP.",
    highlights: [
      "Supports Punjabi to English and English to Punjabi directions.",
      "Targets bilingual text conversion instead of classification.",
      "Explores notebook-based multilingual NLP experimentation."
    ],
    tech: ["NLP", "Machine translation", "Jupyter", "Language modeling"],
    resources: {
      tools: ["Python", "Jupyter Notebook", "text preprocessing"],
      models: ["Machine translation model"],
      datasets: ["Punjabi-English bilingual text pairs"]
    }
  },
  "Bert-Question_Answering_Model": {
    title: "BERT Question Answering Model",
    category: "NLP",
    featured: false,
    badge: "QA",
    accent: "rgba(140, 88, 225, 0.18)",
    summary:
      "A question answering project that extracts answer spans from a context passage using a transformer-based model.",
    story:
      "The system takes a question and a context passage, predicts the most relevant answer span, and returns the extracted response. According to the project README, it uses a RoBERTa-base model fine-tuned on SQuAD2 for extractive question answering.",
    highlights: [
      "Processes question and context as paired inputs.",
      "Predicts answer start and end positions inside the context.",
      "Can be used for chatbots, support tools, and knowledge-base search."
    ],
    tech: ["BERT", "RoBERTa", "NLP", "Question answering", "Transformers"],
    resources: {
      tools: ["Python", "Jupyter Notebook", "transformer inference"],
      models: ["RoBERTa-base fine-tuned on SQuAD2"],
      datasets: ["SQuAD2"]
    }
  },
  "Canny-Edge-Detection": {
    title: "Canny Edge Detection",
    category: "Vision Fundamentals",
    featured: false,
    badge: "CV Basics",
    accent: "rgba(54, 101, 175, 0.18)",
    summary:
      "An OpenCV project that applies the classic Canny edge detection pipeline to images.",
    story:
      "The workflow converts images to grayscale, applies Gaussian blur, and then extracts edges using the Canny algorithm. It is a compact computer vision project focused on preprocessing, threshold-based edge detection, and visual comparison of input and output.",
    highlights: [
      "Applies grayscale conversion and Gaussian blur before edge detection.",
      "Uses the classic two-threshold Canny process.",
      "Visualizes input and output for quick inspection."
    ],
    tech: ["OpenCV", "Python", "Computer vision", "Edge detection"],
    resources: {
      tools: ["Python", "OpenCV", "image preprocessing"],
      models: ["Canny edge detection algorithm"],
      datasets: ["Input test images"]
    }
  },
  "HOG-Histogram-of-Oriented-Gradients-": {
    title: "HOG Object Detection",
    category: "Vision Fundamentals",
    featured: false,
    badge: "CV Basics",
    accent: "rgba(36, 131, 145, 0.18)",
    summary:
      "An object detection project that uses HOG descriptors and an SVM detector to localize people in images.",
    story:
      "The pipeline extracts Histogram of Oriented Gradients features from images and applies an SVM-based detector to identify people. It demonstrates a classical computer vision approach to object detection based on handcrafted features rather than deep neural networks.",
    highlights: [
      "Uses HOG features for visual pattern extraction.",
      "Pairs the descriptors with an SVM detector.",
      "Visualizes bounding-box detections for interpretable output."
    ],
    tech: ["OpenCV", "HOG", "SVM", "Object detection"],
    resources: {
      tools: ["Python", "OpenCV", "Matplotlib"],
      models: ["HOG descriptor", "SVM detector"],
      datasets: ["Input pedestrian images"]
    }
  },
  SIFT: {
    title: "SIFT Feature Detection",
    category: "Vision Fundamentals",
    featured: false,
    badge: "CV Basics",
    accent: "rgba(16, 124, 90, 0.18)",
    summary:
      "A feature detection project that identifies SIFT keypoints and computes descriptors from input images.",
    story:
      "The project detects scale- and rotation-invariant keypoints and generates descriptors that can be used for matching and visual analysis. It focuses on the feature extraction stage of classical computer vision workflows.",
    highlights: [
      "Detects scale- and rotation-invariant keypoints.",
      "Computes descriptors for matching and analysis.",
      "Reports keypoint and descriptor information for inspection."
    ],
    tech: ["OpenCV", "SIFT", "Feature extraction", "Computer vision"],
    resources: {
      tools: ["Python", "OpenCV"],
      models: ["SIFT descriptor"],
      datasets: ["Input sample images"]
    }
  },
  "Credit-card-number-detection": {
    title: "Credit Card Number Detection",
    category: "Data Processing",
    featured: false,
    badge: "Regex",
    accent: "rgba(237, 172, 82, 0.22)",
    summary:
      "A Python automation project that scans generated files and detects credit card number patterns using regex.",
    story:
      "The workflow creates and extracts files, reads their contents, and searches for card-like number patterns with regular expressions. It is a data-processing and automation project centered on file handling, ZIP operations, and pattern matching.",
    highlights: [
      "Generates and scans multiple text files for card-like patterns.",
      "Combines file handling, ZIP extraction, and regex detection.",
      "Processes the files in a scripted end-to-end workflow."
    ],
    tech: ["Python", "Regex", "File handling", "ZIP processing"],
    resources: {
      tools: ["Python", "Regex", "ZIP/file utilities"],
      models: ["Pattern matching with regular expressions"],
      datasets: ["Generated text files"]
    }
  }
};

const FALLBACK_REPOS = [
  {
    name: "Agentic-NLQ-Copilot",
    html_url: "https://github.com/Mokshitha1303/Agentic-NLQ-Copilot",
    description: "Agentic NLQ Copilot with LangGraph orchestration and safe SQL generation.",
    language: "Python",
    stargazers_count: 0,
    updated_at: "2026-03-03T00:00:00Z",
    topics: ["langgraph", "fastapi", "sql", "nlq"]
  },
  {
    name: "RAGOps",
    html_url: "https://github.com/Mokshitha1303/RAGOps",
    description: "Retrieval-Augmented QA on SciFact.",
    language: "Python",
    stargazers_count: 0,
    updated_at: "2026-03-10T00:00:00Z",
    topics: ["rag", "qa", "scifact", "retrieval"]
  },
  {
    name: "Real-Time-Earthquake-Analytics",
    html_url: "https://github.com/Mokshitha1303/Real-Time-Earthquake-Analytics",
    description: "Earthquake analytics with automated USGS data ingestion and anomaly detection.",
    language: "Python",
    stargazers_count: 0,
    updated_at: "2026-02-26T00:00:00Z",
    topics: ["python", "data-science", "machine-learning", "real-time", "dashboard", "geospatial"]
  },
  {
    name: "ChestXray14_Swin_base_classification",
    html_url: "https://github.com/Mokshitha1303/ChestXray14_Swin_base_classification",
    description: "ChestX-ray14 Swin-Base training repository.",
    language: "Python",
    stargazers_count: 0,
    updated_at: "2026-02-08T00:00:00Z",
    topics: ["pytorch", "medical-imaging", "swin-transformer", "classification"]
  },
  {
    name: "Classification_ChestXray_14_Swin_Base",
    html_url: "https://github.com/Mokshitha1303/Classification_ChestXray_14_Swin_Base",
    description: "ChestXray-14 classification using Swin-Base Transformer.",
    language: "Python",
    stargazers_count: 0,
    updated_at: "2026-02-07T00:00:00Z",
    topics: ["pytorch", "swin-transformer", "chest-xray", "classification"]
  },
  {
    name: "Segmentation_pneumothorax_SwinBase",
    html_url: "https://github.com/Mokshitha1303/Segmentation_pneumothorax_SwinBase",
    description: "Segmentation on the pneumothorax dataset using a SwinBase backbone.",
    language: "Python",
    stargazers_count: 0,
    updated_at: "2025-12-08T00:00:00Z",
    topics: ["segmentation", "medical-imaging", "swin-unet", "pneumothorax"]
  },
  {
    name: "Bert-Question_Answering_Model",
    html_url: "https://github.com/Mokshitha1303/Bert-Question_Answering_Model",
    description: "A BERT question answering model.",
    language: "Jupyter Notebook",
    stargazers_count: 0,
    updated_at: "2025-12-06T00:00:00Z",
    topics: ["bert", "question-answering", "nlp", "transformers"]
  },
  {
    name: "Parkinsons-Disease-Prediction",
    html_url: "https://github.com/Mokshitha1303/Parkinsons-Disease-Prediction",
    description: "Deep learning model for Parkinson's disease prediction from spiral drawings.",
    language: "Jupyter Notebook",
    stargazers_count: 0,
    updated_at: "2025-01-24T00:00:00Z",
    topics: ["cnn", "healthcare", "image-classification"]
  },
  {
    name: "Punjabi-to-English-Translator",
    html_url: "https://github.com/Mokshitha1303/Punjabi-to-English-Translator",
    description: "Translation between Punjabi and English.",
    language: "Jupyter Notebook",
    stargazers_count: 0,
    updated_at: "2025-01-24T00:00:00Z",
    topics: ["translation", "nlp", "multilingual"]
  },
  {
    name: "Canny-Edge-Detection",
    html_url: "https://github.com/Mokshitha1303/Canny-Edge-Detection",
    description: "Canny edge detection using OpenCV.",
    language: "Jupyter Notebook",
    stargazers_count: 0,
    updated_at: "2024-12-10T00:00:00Z",
    topics: ["opencv", "computer-vision", "edge-detection"]
  },
  {
    name: "HOG-Histogram-of-Oriented-Gradients-",
    html_url: "https://github.com/Mokshitha1303/HOG-Histogram-of-Oriented-Gradients-",
    description: "Object detection using HOG descriptors and an SVM detector.",
    language: "Jupyter Notebook",
    stargazers_count: 0,
    updated_at: "2024-12-10T00:00:00Z",
    topics: ["opencv", "hog", "svm", "object-detection"]
  },
  {
    name: "SIFT",
    html_url: "https://github.com/Mokshitha1303/SIFT",
    description: "SIFT keypoint detection and descriptor computation.",
    language: "Jupyter Notebook",
    stargazers_count: 0,
    updated_at: "2024-12-10T00:00:00Z",
    topics: ["opencv", "sift", "feature-detection"]
  },
  {
    name: "Credit-card-number-detection",
    html_url: "https://github.com/Mokshitha1303/Credit-card-number-detection",
    description: "Regex-based credit card number detection with file handling and ZIP processing.",
    language: "Jupyter Notebook",
    stargazers_count: 0,
    updated_at: "2024-12-10T00:00:00Z",
    topics: ["regex", "python", "automation"]
  }
];

const FILTER_ORDER = [
  "All",
  "GenAI Systems",
  "Analytics Platform",
  "Healthcare AI",
  "NLP",
  "Vision Fundamentals",
  "Data Processing"
];

const state = {
  projects: [],
  activeFilter: "All",
  searchTerm: "",
  selectedProjectId: null,
  projectDetailOpen: false,
  currentView: null,
  dataSource: "Curated snapshot",
  lastTrigger: null
};

const overlay = document.querySelector("#overlay");
const workspacePanel = document.querySelector("#workspace-panel");
const workspaceShell = document.querySelector(".workspace-shell");
const workspaceClose = document.querySelector("#workspace-close");
const panelLabel = document.querySelector("#panel-label");
const panelTitle = document.querySelector("#workspace-title");
const panelDescription = document.querySelector("#panel-description");
const panelBody = document.querySelector("#panel-body");
const projectCardTemplate = document.querySelector("#project-card-template");

function toTitleCase(value) {
  const acronymMap = {
    api: "API",
    bert: "BERT",
    cnn: "CNN",
    cv: "CV",
    hog: "HOG",
    nlp: "NLP",
    nlq: "NLQ",
    qa: "QA",
    rag: "RAG",
    sift: "SIFT",
    sql: "SQL",
    svm: "SVM",
    usgs: "USGS"
  };

  return value
    .replace(/[-_]+/g, " ")
    .split(" ")
    .map((token) => {
      const normalized = token.toLowerCase();
      return acronymMap[normalized] || `${token.charAt(0).toUpperCase()}${token.slice(1).toLowerCase()}`;
    })
    .join(" ");
}

function formatUpdatedDate(isoDate) {
  const date = new Date(isoDate);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(date);
}

function createFallbackNarrative(repo) {
  return `This repository centers on ${repo.description || repo.name}. It shows the main implementation approach, code organization, and the technical workflow used in the project.`;
}

function createFallbackHighlights(repo) {
  const topicHighlights = (repo.topics || [])
    .slice(0, 3)
    .map((topic) => `Uses ${topic.replace(/-/g, " ")} as part of the implementation.`);

  return topicHighlights.length
    ? topicHighlights
    : [
        "Shows the core project structure and implementation workflow.",
        "Includes the main scripts, notebooks, or assets used in the repository.",
        "Can be explored further through the linked GitHub repository."
      ];
}

function normalizeRepo(repo) {
  const override = PROJECT_OVERRIDES[repo.name] || {};
  const tech = [];
  const seenTech = new Set();

  [...(override.tech || []), ...(repo.topics || []).map(toTitleCase)].forEach((item) => {
    const key = item.toLowerCase();
    if (!seenTech.has(key)) {
      seenTech.add(key);
      tech.push(item);
    }
  });

  return {
    id: repo.name,
    name: override.title || toTitleCase(repo.name),
    category: override.category || "Selected Work",
    featured: Boolean(override.featured),
    badge: override.badge || (repo.stargazers_count > 0 ? `${repo.stargazers_count} stars` : "Project"),
    accent: override.accent || "rgba(205, 104, 70, 0.16)",
    summary: override.summary || repo.description || "Project details are available in the repository.",
    story: override.story || createFallbackNarrative(repo),
    highlights: override.highlights || createFallbackHighlights(repo),
    tech: tech.length ? tech.slice(0, 6) : [repo.language || "Software"],
    resources: override.resources || {
      tools: tech.slice(0, 4),
      models: [],
      datasets: []
    },
    language: repo.language || "Project",
    updatedAt: repo.updated_at,
    updatedLabel: formatUpdatedDate(repo.updated_at),
    stars: repo.stargazers_count || 0,
    repoUrl: repo.html_url,
    searchText: [
      override.title,
      repo.name,
      repo.description,
      override.category,
      ...(repo.topics || []),
      ...(override.tech || [])
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase()
  };
}

function sortProjects(projects) {
  return [...projects].sort((left, right) => {
    if (left.featured !== right.featured) {
      return Number(right.featured) - Number(left.featured);
    }

    return new Date(right.updatedAt) - new Date(left.updatedAt);
  });
}

function mergeRepoSources(liveRepos) {
  const fallbackByName = new Map(FALLBACK_REPOS.map((repo) => [repo.name, repo]));
  const merged = [];
  const seen = new Set();

  liveRepos
    .filter((repo) => !repo.fork)
    .forEach((repo) => {
      const fallback = fallbackByName.get(repo.name) || {};
      merged.push({
        ...fallback,
        ...repo,
        topics: repo.topics && repo.topics.length ? repo.topics : fallback.topics || []
      });
      seen.add(repo.name);
    });

  FALLBACK_REPOS.forEach((repo) => {
    if (!seen.has(repo.name)) {
      merged.push(repo);
    }
  });

  return merged;
}

function setInitialProjects() {
  state.projects = sortProjects(FALLBACK_REPOS.map(normalizeRepo));
  state.selectedProjectId = state.projects[0]?.id || null;
}

async function enhanceWithLiveGitHub() {
  try {
    const response = await fetch(GITHUB_REPOS_URL, {
      headers: {
        Accept: "application/vnd.github+json"
      }
    });

    if (!response.ok) {
      throw new Error(`GitHub request failed with ${response.status}`);
    }

    const liveRepos = await response.json();
    if (!Array.isArray(liveRepos) || !liveRepos.length) {
      return;
    }

    state.projects = sortProjects(mergeRepoSources(liveRepos).map(normalizeRepo));

    if (!state.projects.some((project) => project.id === state.selectedProjectId)) {
      state.selectedProjectId = state.projects[0]?.id || null;
    }

    state.dataSource = "Live GitHub sync";

    if (state.currentView === "projects") {
      renderProjectsView();
    }
  } catch (error) {
    console.warn("Using fallback GitHub data.", error);
  }
}

function getFilterOptions() {
  const categorySet = new Set(state.projects.map((project) => project.category));
  const visibleDefaults = FILTER_ORDER.filter((filter) => filter === "All" || categorySet.has(filter));
  const extras = [...categorySet].filter((category) => !visibleDefaults.includes(category)).sort();
  return [...visibleDefaults, ...extras];
}

function getVisibleProjects() {
  return state.projects.filter((project) => {
    const matchesFilter = state.activeFilter === "All" || project.category === state.activeFilter;
    const matchesSearch = !state.searchTerm || project.searchText.includes(state.searchTerm);
    return matchesFilter && matchesSearch;
  });
}

function getSortedCertifications() {
  return [...CERTIFICATIONS].sort((left, right) => {
    if (left.priority !== right.priority) {
      return left.priority - right.priority;
    }

    const dateDelta = new Date(right.sortDate) - new Date(left.sortDate);
    if (dateDelta !== 0) {
      return dateDelta;
    }

    return left.title.localeCompare(right.title);
  });
}

function getCertificateHref(fileName) {
  return `certificates/${encodeURIComponent(fileName)}`;
}

function getCurrentRoute() {
  return window.location.hash.replace(/^#/, "");
}

function navigateTo(route) {
  window.location.hash = route;
}

function getCertificationBadge(certificate) {
  if (certificate.issuer === "IBM SkillsBuild") {
    return "IBM";
  }

  if (certificate.issuer === "NPTEL") {
    return "NPTEL";
  }

  if (certificate.issuer === "HackerRank") {
    return "Skill";
  }

  if (certificate.issuer === "CITI Program") {
    return "Research";
  }

  return "Course";
}

function getCertificationTags(certificate) {
  const tags = [certificate.issuer];

  if (certificate.issuer === "IBM SkillsBuild") {
    tags.push("Credly");
  } else if (certificate.issuer === "NPTEL") {
    tags.push("Elite");
  } else if (certificate.issuer === "CITI Program") {
    tags.push("Human Research");
  } else if (certificate.issuer === "HackerRank") {
    tags.push("Assessment");
  } else if (certificate.details.includes("hours")) {
    tags.push(certificate.details.split("|")[1].trim());
  }

  return tags.slice(0, 3);
}

function getCertificationAccent(certificate) {
  if (certificate.issuer === "IBM SkillsBuild") {
    return "rgba(88, 131, 196, 0.18)";
  }

  if (certificate.issuer === "NPTEL") {
    return "rgba(205, 104, 70, 0.18)";
  }

  if (certificate.issuer === "HackerRank") {
    return "rgba(92, 168, 96, 0.18)";
  }

  if (certificate.issuer === "CITI Program") {
    return "rgba(76, 119, 190, 0.14)";
  }

  return "rgba(205, 104, 70, 0.16)";
}

function renderPublicationView() {
  panelBody.innerHTML = `
    <article class="publication-card">
      <div class="publication-meta">
        <span>${PUBLICATION.venue}</span>
        <span>Published ${PUBLICATION.publishedOn}</span>
      </div>
      <h3>${PUBLICATION.title}</h3>
      <p class="publication-authors">${PUBLICATION.authors}</p>
      <p class="publication-summary">${PUBLICATION.summary}</p>
      <div class="tag-row">
        <span>IEEE</span>
        <span>CNN</span>
        <span>Leaf disease detection</span>
        <span>Comparative analysis</span>
      </div>
      <div class="publication-footer">
        <p><strong>DOI:</strong> ${PUBLICATION.doi}</p>
        <a class="primary-link" href="${PUBLICATION.link}" target="_blank" rel="noreferrer">View Publication</a>
      </div>
    </article>
  `;
}

function renderCertificationView() {
  const certifications = getSortedCertifications();

  panelBody.innerHTML = `
    <article class="certification-card">
      <div class="publication-meta">
        <span>${certifications.length} certificates</span>
        <span>IBM first</span>
        <span>NPTEL next</span>
      </div>
      <h3>Certification collection</h3>
      <p class="certification-intro">
        The list starts with my IBM certifications, then my NPTEL certification, and the remaining certificates follow
        in descending order based on the certificate dates.
      </p>
      <div class="certification-grid">
        ${certifications
          .map(
            (certificate) => `
              <article class="project-card certification-box" style="--card-accent: ${getCertificationAccent(certificate)};">
                <a class="project-select certification-select" href="${getCertificateHref(certificate.fileName)}" target="_blank" rel="noreferrer">
                  <div class="project-card-top">
                    <div>
                      <p class="project-category">${certificate.issuer}</p>
                      <h4 class="project-title certification-title">${certificate.title}</h4>
                    </div>
                    <span class="project-badge">${getCertificationBadge(certificate)}</span>
                  </div>

                  <p class="project-description certification-summary">${certificate.details}</p>

                  <div class="project-tags">
                    ${getCertificationTags(certificate).map((tag) => `<span>${tag}</span>`).join("")}
                  </div>

                  <div class="project-footer certification-footer">
                    <span>Issued ${certificate.issuedLabel}</span>
                    <span>Open Certificate</span>
                  </div>
                </a>
              </article>
            `
          )
          .join("")}
      </div>
    </article>
  `;
}

function renderEducationView() {
  panelBody.innerHTML = `
    <article class="certification-card">
      <div class="publication-meta">
        <span>Education</span>
        <span>Academic profile</span>
      </div>
      <h3>Education</h3>
      <p class="certification-intro">
        My academic background is organized here as two education cards: graduate study and undergraduate study.
      </p>
      <div class="education-grid">
        ${EDUCATION_ITEMS.map(
          (item) => `
            <article class="project-card education-box" style="--card-accent: rgba(88, 131, 196, 0.16);">
              <div class="project-select education-content">
                <div class="project-card-top">
                  <div>
                    <p class="project-category">${item.institution}</p>
                    <h4 class="project-title education-title">${item.degree}</h4>
                  </div>
                  <span class="project-badge">GPA ${item.gpa}</span>
                </div>

                <p class="project-description education-summary">${item.summary}</p>

                <div class="project-tags">
                  ${item.tags.map((tag) => `<span>${tag}</span>`).join("")}
                </div>

                <div class="project-footer education-footer">
                  <span>${item.level}</span>
                  <span>${item.focus}</span>
                </div>
              </div>
            </article>
          `
        ).join("")}
      </div>
    </article>
  `;
}

function renderExperienceView() {
  panelBody.innerHTML = `
    <article class="certification-card">
      <div class="publication-meta">
        <span>Work experience</span>
        <span>Professional profile</span>
      </div>
      <h3>Work Experience</h3>
      <p class="certification-intro">
        My internship experience is organized here with company details, responsibilities, and key contributions.
      </p>
      <div class="experience-grid">
        ${WORK_EXPERIENCE_ITEMS.map(
          (item) => `
            <article class="project-card experience-box" style="--card-accent: rgba(205, 104, 70, 0.16);">
              <div class="project-select experience-content">
                <div class="project-card-top">
                  <div>
                    <p class="project-category">${item.company}</p>
                    <h4 class="project-title experience-title">${item.role}</h4>
                    <p class="experience-length">${item.durationLabel}</p>
                  </div>
                  <span class="project-badge">${item.type}</span>
                </div>

                <p class="project-description experience-summary">${item.summary}</p>

                <ul class="experience-highlights">
                  ${item.highlights.map((highlight) => `<li>${highlight}</li>`).join("")}
                </ul>

                <div class="project-tags">
                  ${item.tags.map((tag) => `<span>${tag}</span>`).join("")}
                </div>

                <div class="project-footer experience-footer">
                  <span>${item.duration}</span>
                  <span>${item.company}</span>
                </div>
              </div>
            </article>
          `
        ).join("")}
      </div>
    </article>
  `;
}

function renderEventsView() {
  panelBody.innerHTML = `
    <article class="certification-card">
      <div class="publication-meta">
        <span>${EVENT_ITEMS.length} events</span>
        <span>Leadership and coordination</span>
      </div>
      <h3>Events</h3>
      <p class="certification-intro">
        This section brings together the hackathons, conferences, and campus events where I contributed through organizing,
        coordination, volunteer support, technical assistance, and participation.
      </p>
      <div class="events-grid">
        ${EVENT_ITEMS.map(
          (item) => `
            <article class="project-card event-box" style="--card-accent: ${item.accent};">
              <div class="project-select event-content">
                <div class="project-card-top">
                  <div>
                    <p class="project-category">${item.eventType}</p>
                    <h4 class="project-title event-title">${item.name}</h4>
                    <p class="event-length">${item.durationLabel}</p>
                  </div>
                  <span class="project-badge">${item.role}</span>
                </div>

                <p class="project-description event-summary">${item.summary}</p>

                <ul class="event-highlights">
                  ${item.highlights.map((highlight) => `<li>${highlight}</li>`).join("")}
                </ul>

                <div class="project-tags">
                  ${item.tags.map((tag) => `<span>${tag}</span>`).join("")}
                </div>

                <div class="project-footer event-footer">
                  <span>${item.duration}</span>
                  <span>${item.location}</span>
                </div>
              </div>
            </article>
          `
        ).join("")}
      </div>
    </article>
  `;
}

function applyWorkspaceTheme(theme) {
  workspaceShell.classList.remove("projects-theme", "project-detail-theme");
  if (theme) {
    workspaceShell.classList.add(theme);
  }
}

function renderProjectDetail(project) {
  if (!project) {
    return `
      <section class="project-detail-screen">
        <article class="project-detail">
          <h3>Select a project</h3>
          <p class="project-story">Choose a project card to open the full technical breakdown.</p>
        </article>
      </section>
    `;
  }

  const metaItems = [project.language, `Updated ${project.updatedLabel}`];
  if (project.stars > 0) {
    metaItems.splice(1, 0, `${project.stars} star${project.stars === 1 ? "" : "s"}`);
  }

  const resourceSection = (title, items) => {
    if (!items || !items.length) {
      return "";
    }

    return `
      <h4 class="detail-heading">${title}</h4>
      <div class="tag-row">
        ${items.map((item) => `<span>${item}</span>`).join("")}
      </div>
    `;
  };

  return `
    <section class="project-detail-screen">
      <div class="project-detail-topbar">
        <button class="workspace-close project-back" id="project-back" type="button">Back to Projects</button>
      </div>
      <article class="project-detail">
        <p class="project-category">${project.category}</p>
        <h3>${project.name}</h3>
        <div class="project-meta">
          ${metaItems.map((item) => `<span>${item}</span>`).join("")}
        </div>
        <h4 class="detail-heading">Project overview</h4>
        <p class="project-story">${project.summary}</p>
        <h4 class="detail-heading">What it does</h4>
        <p class="project-story">${project.story}</p>
        ${resourceSection("Tools and frameworks", project.resources?.tools)}
        ${resourceSection("Models or methods", project.resources?.models)}
        ${resourceSection("Datasets", project.resources?.datasets)}
        <h4 class="detail-heading">What stands out</h4>
        <ul class="project-highlights">
          ${project.highlights.map((item) => `<li>${item}</li>`).join("")}
        </ul>
        <h4 class="detail-heading">Core tags</h4>
        <div class="tag-row">
          ${project.tech.map((tag) => `<span>${tag}</span>`).join("")}
        </div>
        <div class="publication-footer">
          <p>Open the repository for the full code, notebook files, scripts, and project assets.</p>
          <a class="primary-link" href="${project.repoUrl}" target="_blank" rel="noreferrer">View Repository</a>
        </div>
      </article>
    </section>
  `;
}

function renderProjectsView() {
  const visibleProjects = getVisibleProjects();

  if (state.projectDetailOpen) {
    const activeProject = state.projects.find((project) => project.id === state.selectedProjectId) || null;
    applyWorkspaceTheme("project-detail-theme");
    panelBody.innerHTML = renderProjectDetail(activeProject);
    const backButton = panelBody.querySelector("#project-back");
    if (backButton) {
      backButton.addEventListener("click", () => {
        state.projectDetailOpen = false;
        navigateTo("projects");
      });
    }
    return;
  }

  applyWorkspaceTheme("projects-theme");
  panelBody.innerHTML = `
    <section class="projects-browser">
      <div class="controls">
        <label class="search-field">
          <span class="sr-only">Search projects</span>
          <input id="project-search" type="search" placeholder="Search by project, topic, or stack" value="${state.searchTerm}">
        </label>
        <div class="filters" id="project-filters" role="tablist" aria-label="Project categories"></div>
        <p class="results-line" id="results-line"></p>
      </div>
      <div class="project-grid" id="project-grid"></div>
    </section>
  `;

  const searchInput = panelBody.querySelector("#project-search");
  const filtersRoot = panelBody.querySelector("#project-filters");
  const resultsLine = panelBody.querySelector("#results-line");
  const grid = panelBody.querySelector("#project-grid");

  getFilterOptions().forEach((filter) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `filter-chip${state.activeFilter === filter ? " is-active" : ""}`;
    button.textContent = filter;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", String(state.activeFilter === filter));

    button.addEventListener("click", () => {
      state.activeFilter = filter;
      renderProjectsView();
    });

    filtersRoot.appendChild(button);
  });

  resultsLine.textContent = `${visibleProjects.length} project${visibleProjects.length === 1 ? "" : "s"} visible`;

  if (!visibleProjects.length) {
    grid.innerHTML = `<div class="empty-state">No projects match the current search or category.</div>`;
  } else {
    visibleProjects.forEach((project) => {
      const fragment = projectCardTemplate.content.cloneNode(true);
      const card = fragment.querySelector(".project-card");
      const button = fragment.querySelector(".project-select");

      card.style.setProperty("--card-accent", project.accent);
      card.classList.toggle("is-selected", project.id === state.selectedProjectId);
      fragment.querySelector(".project-category").textContent = project.category;
      fragment.querySelector(".project-title").textContent = project.name;
      fragment.querySelector(".project-badge").textContent = project.badge;
      fragment.querySelector(".project-description").textContent = project.summary;
      fragment.querySelector(".project-language").textContent = project.language;
      fragment.querySelector(".project-updated").textContent = `Updated ${project.updatedLabel}`;

      const tagsRoot = fragment.querySelector(".project-tags");
      project.tech.slice(0, 3).forEach((tag) => {
        const chip = document.createElement("span");
        chip.textContent = tag;
        tagsRoot.appendChild(chip);
      });

      button.addEventListener("click", () => {
        state.selectedProjectId = project.id;
        state.projectDetailOpen = true;
        navigateTo(`projects/${encodeURIComponent(project.id)}`);
      });

      grid.appendChild(fragment);
    });
  }

  searchInput.addEventListener("input", (event) => {
    state.searchTerm = event.target.value.trim().toLowerCase();
    renderProjectsView();
  });
}

function renderActiveView() {
  if (state.currentView === "publication") {
    applyWorkspaceTheme("");
    panelLabel.textContent = "Published paper";
    panelTitle.textContent = "Publication";
    panelDescription.textContent = "This panel contains my publication details and the direct paper link.";
    renderPublicationView();
    return;
  }

  if (state.currentView === "projects") {
    panelLabel.textContent = state.projectDetailOpen ? "" : "Project collection";
    panelTitle.textContent = state.projectDetailOpen ? "" : "Projects";
    panelDescription.textContent = state.projectDetailOpen
      ? ""
      : "Open any project card to view the complete project page in fullscreen.";
    renderProjectsView();
    return;
  }

  applyWorkspaceTheme("");

  if (state.currentView === "certification") {
    panelLabel.textContent = "Credentials";
    panelTitle.textContent = "Certification";
    panelDescription.textContent =
      "This section contains my certificate collection in the order I want it presented.";
    renderCertificationView();
    return;
  }

  if (state.currentView === "education") {
    panelLabel.textContent = "Academic profile";
    panelTitle.textContent = "Education";
    panelDescription.textContent = "This section is ready for my academic background and education details.";
    renderEducationView();
    return;
  }

  if (state.currentView === "experience") {
    panelLabel.textContent = "Professional profile";
    panelTitle.textContent = "Work Experience";
    panelDescription.textContent = "This section contains my work roles, responsibilities, and professional experience.";
    renderExperienceView();
    return;
  }

  if (state.currentView === "events") {
    panelLabel.textContent = "Leadership profile";
    panelTitle.textContent = "Events";
    panelDescription.textContent =
      "This section contains the events where I contributed through organizing, volunteering, coordination, technical support, and participation.";
    renderEventsView();
    return;
  }

  panelLabel.textContent = "Professional profile";
  panelTitle.textContent = "";
  panelDescription.textContent = "";
}

function openView(view, trigger = null) {
  state.currentView = view;
  if (view !== "projects") {
    state.projectDetailOpen = false;
  }
  state.lastTrigger = trigger || state.lastTrigger;
  renderActiveView();
  overlay.hidden = false;
  workspacePanel.classList.add("is-open");
  workspacePanel.setAttribute("aria-hidden", "false");
  document.body.classList.add("panel-open");
  workspaceClose.focus();
}

function closeView() {
  state.currentView = null;
  state.projectDetailOpen = false;
  panelBody.innerHTML = "";
  overlay.hidden = true;
  workspacePanel.classList.remove("is-open");
  workspacePanel.setAttribute("aria-hidden", "true");
  document.body.classList.remove("panel-open");
  applyWorkspaceTheme("");

  if (state.lastTrigger) {
    state.lastTrigger.focus();
    state.lastTrigger = null;
  }
}

function syncViewToRoute() {
  const route = getCurrentRoute();

  if (!route || route === "home") {
    closeView();
    return;
  }

  if (route.startsWith("projects/")) {
    const projectId = decodeURIComponent(route.slice("projects/".length));
    state.selectedProjectId = projectId;
    state.projectDetailOpen = true;
    openView("projects");
    return;
  }

  if (["publication", "projects", "certification", "education", "experience", "events"].includes(route)) {
    state.projectDetailOpen = false;
    openView(route);
    return;
  }

  closeView();
}

document.querySelectorAll(".portal-card").forEach((button) => {
  button.addEventListener("click", () => {
    state.lastTrigger = button;
    navigateTo(button.dataset.view);
  });
});

overlay.addEventListener("click", () => navigateTo("home"));
workspaceClose.addEventListener("click", () => navigateTo("home"));

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && state.currentView) {
    navigateTo("home");
  }
});

window.addEventListener("hashchange", syncViewToRoute);

setInitialProjects();
enhanceWithLiveGitHub();

window.requestAnimationFrame(() => {
  document.body.classList.add("is-ready");
});

syncViewToRoute();
