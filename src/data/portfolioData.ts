import { Project, ResearchPaper, Certificate, SkillCategory, Education, ExperienceItem } from '../types';

export const PERSONAL_INFO = {
  name: "Apoorva Pattnaik",
  title: "Computer Science Engineer | AI, ML & Edge Computing Specialist",
  tagline: "Building high-accuracy deep learning systems and real-time edge AI solutions for healthcare and computer vision.",
  bio: "Computer Science and Engineering student at Centurion University with a passion for Artificial Intelligence, Machine Learning, Deep Learning, Computer Vision, and UI/UX Design. Published IEEE researcher specialized in real-time edge AI inference on low-power devices like Raspberry Pi 5.",
  email: "pattnaik.apoorva21@gmail.com",
  phone: "+91-6372130186",
  location: "Odisha, India",
  linkedin: "https://www.linkedin.com/in/apoorva-pattnaik/",
  github: "https://github.com/Apoorva-Pattnaik",
  cgpa: "8.8 / 10",
  university: "Centurion University of Technology and Management",
  degree: "B. Tech in Computer Science and Engineering",
  year: "2023 - Present",
  cvPath: "docs/APOORVA_PATTNAIK_CV.pdf"
};

export const RESEARCH_PAPERS: ResearchPaper[] = [
  {
    id: "gi-disease-edge-ai-ieee-2026",
    title: "Portable Edge AI System for GI Disease Image Classification",
    conference: "IEEE Conference 2026",
    location: "Pune, India",
    year: "2026",
    status: "Published & Presented",
    abstract: "Developed an AI-powered gastrointestinal (GI) disease classification system using TensorFlow deployed on Raspberry Pi 5 for real-time edge inference. Implemented optimized convolutional neural network classification techniques to achieve high medical diagnostic accuracy on resource-constrained low-power edge devices without needing persistent cloud connectivity.",
    authors: ["Apoorva Pattnaik"],
    domain: "Medical Imaging & Edge AI",
    hardwareUsed: ["Raspberry Pi 5", "Edge TPU / Microcontroller"],
    techStack: ["Python", "TensorFlow", "OpenCV", "Deep Learning", "Keras"],
    keyInnovations: [
      "Real-time, low-latency GI disease classification at the point of care",
      "Model quantization and pruning for Raspberry Pi 5 hardware optimization",
      "Offline inference pipeline eliminating reliance on high-latency cloud servers",
      "High accuracy in feature extraction from complex gastrointestinal endoscopic imagery"
    ],
    paperLink: "https://github.com/Apoorva-Pattnaik"
  }
];

export const PROJECTS: Project[] = [
  {
    id: "portable-edge-ai-gi",
    title: "Portable Edge AI System for GI Disease Image Classification",
    subtitle: "Real-time medical image classification on low-power Raspberry Pi 5 hardware",
    category: "Edge AI",
    description: "AI-powered gastrointestinal disease classification system utilizing TensorFlow and Raspberry Pi 5 for real-time edge inference.",
    longDescription: "This project addresses the critical challenge of accessible medical diagnostic tools in resource-limited environments. By deploying optimized TensorFlow deep learning models onto a Raspberry Pi 5 single-board computer, the system performs real-time classification of gastrointestinal endoscopic images with high sensitivity and minimal latency. Presented at IEEE Conference 2026, Pune.",
    tags: ["Python", "TensorFlow", "Raspberry Pi 5", "Deep Learning", "Computer Vision", "Edge Computing"],
    hardware: ["Raspberry Pi 5"],
    conference: "IEEE Conference 2026, Pune",
    featured: true,
    keyFeatures: [
      "Edge-based real-time inference without cloud dependency",
      "Optimized CNN architecture for low-power ARM architecture",
      "High accuracy GI tract lesion and anomaly detection",
      "Compact hardware footprint suitable for mobile medical units"
    ],
    impact: "Enables point-of-care preliminary screening in remote clinics with limited internet bandwidth.",
    metrics: [
      { label: "Hardware Target", value: "Raspberry Pi 5" },
      { label: "Conference", value: "IEEE 2026" },
      { label: "Inference Type", value: "Real-Time Edge" }
    ],
    githubUrl: "https://github.com/Apoorva-Pattnaik"
  },
  {
    id: "road-segmentation-fcn",
    title: "Road Segmentation using FCN & Semantic Segmentation",
    subtitle: "Pixel-level road element classification for autonomous driving systems",
    category: "Computer Vision",
    description: "Built a semantic segmentation model for road detection and autonomous driving assistance using Fully Convolutional Networks.",
    longDescription: "Developed a computer vision system that performs dense pixel-wise classification of driving environments. Using OpenCV and Fully Convolutional Networks (FCN), the model accurately delineates drivable road areas, lane markers, and safety zones to assist autonomous navigation algorithms in complex urban driving conditions.",
    tags: ["Python", "OpenCV", "Semantic Segmentation", "FCN", "Deep Learning", "Autonomous Vehicles"],
    featured: true,
    keyFeatures: [
      "Pixel-level semantic classification of road features",
      "FCN architecture tailored for spatial feature preservation",
      "Robust performance across varying lighting and weather conditions",
      "OpenCV preprocessing pipeline for noise reduction and contrast tuning"
    ],
    impact: "Improves path planning precision for driver assistance and autonomous navigation systems.",
    metrics: [
      { label: "Architecture", value: "FCN" },
      { label: "Framework", value: "Python + OpenCV" },
      { label: "Domain", value: "Autonomous Systems" }
    ],
    githubUrl: "https://github.com/Apoorva-Pattnaik"
  },
  {
    id: "freshora-app",
    title: "Freshora: Track Freshness, Live Healthy",
    subtitle: "Mobile application for food expiry tracking and waste reduction",
    category: "Web & Mobile",
    description: "React Native food tracking application designed to curb domestic food wastage through intelligent expiration reminders.",
    longDescription: "Freshora is a mobile application built using React Native and Firebase that empowers users to monitor the shelf-life of packaged and unpackaged grocery items. Featuring an intuitive visual interface and automated push notification alerts, the app encourages sustainable consumption habits.",
    tags: ["React Native", "Firebase", "VS Code", "UI/UX Design", "JavaScript", "Mobile App"],
    featured: true,
    keyFeatures: [
      "Categorized tracking for packaged and unpackaged food items",
      "Smart reminder notifications before item expiration",
      "Firebase real-time backend synchronization",
      "Clean, user-centric interface with custom accessibility controls"
    ],
    impact: "Reduces household food waste and saves grocery expenses.",
    metrics: [
      { label: "Platform", value: "React Native Mobile" },
      { label: "Backend", value: "Firebase Cloud" },
      { label: "Focus", value: "Sustainability & UX" }
    ],
    githubUrl: "https://github.com/Apoorva-Pattnaik"
  },
  {
    id: "face-recognition-attendance",
    title: "Automated Face Recognition Attendance System",
    subtitle: "Real-time biometric attendance logging using OpenCV & Deep Learning",
    category: "AI & ML",
    description: "Enhanced facial recognition attendance system developed during CTTC training for automated classroom & workplace logging.",
    longDescription: "Integrated deep learning facial embeddings with OpenCV to construct an automated attendance tracking pipeline. The system detects multiple faces in a live video feed, extracts facial landmark vectors, matches them against an enrolled database, and logs attendance timestamps automatically.",
    tags: ["Python", "OpenCV", "Deep Learning", "Keras", "Face Recognition", "CTTC Capstone"],
    featured: false,
    keyFeatures: [
      "Real-time face detection and feature alignment",
      "Deep learning embedding vector matching",
      "Automated timestamp logging into database",
      "Handling variations in facial expression and lighting"
    ],
    impact: "Eliminates manual roll-call overhead and reduces attendance proxy tampering.",
    metrics: [
      { label: "Organization", value: "CTTC MSME" },
      { label: "Library", value: "OpenCV + Keras" }
    ],
    githubUrl: "https://github.com/Apoorva-Pattnaik"
  },
  {
    id: "e-vehicle-platform",
    title: "Electric Vehicle E-Commerce Platform",
    subtitle: "Modern responsive web portal for electric vehicle discovery and purchasing",
    category: "Web & Mobile",
    description: "Group project built during Teachnook Web Development training featuring interactive EV showcase, specs comparison, and clean UI.",
    longDescription: "Designed and developed a customer-facing e-vehicle showcase platform. Built using semantic HTML, CSS3, and JavaScript, the web portal highlights vehicle specifications, battery ranges, pricing tiers, and interactive test-drive booking forms.",
    tags: ["HTML5", "CSS3", "JavaScript", "UI/UX Concepts", "Web Development", "Teachnook"],
    featured: false,
    keyFeatures: [
      "Responsive grid showcase of electric vehicle models",
      "Interactive battery range and price comparison filters",
      "Customer booking interface for test drives",
      "Modern minimalist visual aesthetic"
    ],
    impact: "Demonstrates practical full-stack web development and user interface design fundamentals.",
    metrics: [
      { label: "Training Partner", value: "Teachnook & IIT Roorkee" },
      { label: "Tech Stack", value: "HTML, CSS, JS" }
    ]
  }
];

export const CERTIFICATES: Certificate[] = [
  {
    id: "nptel-computer-networks",
    title: "Elite NPTEL Online Certification — Computer Networks & Internet Protocol",
    issuer: "IIT Kharagpur / SWAYAM (MoE, Govt. of India)",
    date: "Jan - Apr 2026",
    rollNo: "NPTEL26CS35S551900056",
    score: "63% (Online Assignments: 22.81/25, Exam: 40.63/75)",
    category: "NPTEL",
    pdfPath: "certificates/nptel-computer-networks.pdf",
    highlightText: "Awarded Elite Certification status across 10,927 certified candidates nationwide with 4 academic credits.",
    subjects: [
      "OSI & TCP/IP Protocol Stack",
      "Routing Algorithms & IP Addressing",
      "Transport Layer (TCP/UDP Flow & Congestion Control)",
      "Network Security & Wireless Protocols"
    ]
  },
  {
    id: "cttc-ai-ml",
    title: "Artificial Intelligence and Machine Learning Specialization",
    issuer: "Central Tool Room & Training Centre (CTTC), Bhubaneswar (Ministry of MSME, Govt. of India)",
    date: "May 15, 2025 - June 14, 2025",
    credentialId: "BBST932505002339",
    serialNo: "4442137",
    category: "Govt & MSME",
    pdfPath: "certificates/cttc-ai-ml.jpeg",
    highlightText: "Completed comprehensive hands-on program covering 9 specialized subjects in AI, NLP, Deep Learning, and Computer Vision.",
    subjects: [
      "Introduction to AI & ML",
      "Python Basic Programming & Packages for ML",
      "Supervised & Unsupervised Learning Techniques",
      "Natural Language Processing (NLP)",
      "Computer Vision & Deep Learning using Keras",
      "Face Recognition Attendance System Capstone"
    ]
  },
  {
    id: "tcs-ion-career-edge",
    title: "TCS iON Career Edge — Young Professional",
    issuer: "Tata Consultancy Services (TCS iON)",
    date: "Nov 26, 2024 - Jul 10, 2025",
    credentialId: "119854-27460636-1016",
    category: "Industry Leader",
    pdfPath: "certificates/tcs-ion-career-edge.pdf",
    highlightText: "Mastered professional workplace competencies, executive communication, soft skills, IT foundational skills, and AI overview.",
    subjects: [
      "Communication & Presentation Skills",
      "Soft Skills & Business Etiquette",
      "Resume Writing & Group Discussion Strategies",
      "IT Foundational Skills & Artificial Intelligence Overview",
      "Effective Email & Telephone Etiquette"
    ]
  },
  {
    id: "plasmid-data-analytics",
    title: "Data Analytics Internship Certification",
    issuer: "Plasmid (MSME Recognized)",
    date: "Dec 1, 2024 - Feb 1, 2025",
    credentialId: "1224CDA6006",
    category: "Internship",
    pdfPath: "certificates/plasmid-data-analytics.pdf",
    highlightText: "Delivered data analytics models, Power BI visualizations, and corporate insight reports with commendable performance.",
    subjects: [
      "Power BI Dashboard Engineering",
      "Data Visualization & Storytelling",
      "Statistical Insights & Data Reporting",
      "Business Intelligence Analysis"
    ]
  },
  {
    id: "teachnook-web-dev",
    title: "Web Development Training Certificate",
    issuer: "Teachnook in collaboration with Cognizance'24 IIT Roorkee",
    date: "Jun 1, 2024 - Jul 31, 2024",
    credentialId: "TNCC2404-04808",
    category: "Industry Leader",
    pdfPath: "certificates/teachnook-web-dev.pdf",
    highlightText: "Successfully mastered web development fundamentals and built a group project on an Electric Vehicle sales platform.",
    subjects: [
      "HTML5, CSS3, JavaScript ES6+",
      "UI/UX Design Concepts & Wireframing",
      "Responsive Layout Engineering",
      "Group Project Execution & E-Commerce Interface"
    ]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Artificial Intelligence & Deep Learning",
    description: "Designing neural networks, semantic segmentation models, and edge inference pipelines.",
    iconName: "BrainCircuit",
    skills: [
      { name: "TensorFlow & Keras", level: 90, tags: ["Deep Learning", "CNN", "Model Quantization"] },
      { name: "Python", level: 95, tags: ["Core Language", "AI/ML", "Automation"] },
      { name: "Computer Vision & OpenCV", level: 88, tags: ["Segmentation", "Feature Extraction", "Face Recognition"] },
      { name: "Fully Convolutional Networks (FCN)", level: 85, tags: ["Road Segmentation", "Pixel Classification"] },
      { name: "Natural Language Processing (NLP)", level: 80, tags: ["Text Analysis", "Pretrained Models"] },
      { name: "Machine Learning (Supervised/Unsupervised)", level: 90, tags: ["Scikit-Learn", "Regression", "Clustering"] }
    ]
  },
  {
    title: "Edge Hardware & Embedded Systems",
    description: "Deploying high-efficiency AI algorithms onto resource-constrained edge microcontrollers and single-board hardware.",
    iconName: "Cpu",
    skills: [
      { name: "Raspberry Pi 5", level: 90, tags: ["Edge AI", "ARM Compute", "Real-Time Inference"] },
      { name: "Edge Model Optimization", level: 85, tags: ["Quantization", "Pruning", "Low Latency"] },
      { name: "Hardware-Software Co-Design", level: 82, tags: ["Peripherals", "GPIO", "Embedded Linux"] }
    ]
  },
  {
    title: "Web & Mobile Development",
    description: "Crafting modern, accessible, and high-performance interfaces for web and mobile.",
    iconName: "Code2",
    skills: [
      { name: "HTML5 & CSS3", level: 92, tags: ["Semantic HTML", "Flexbox/Grid", "Custom Styling"] },
      { name: "JavaScript / TypeScript", level: 88, tags: ["ES6+", "Async Programming", "Type Safety"] },
      { name: "React Native & Firebase", level: 85, tags: ["Mobile Apps", "Real-time DB", "Freshora"] },
      { name: "Node.js & GitHub", level: 85, tags: ["Backend API", "Version Control", "CI/CD"] },
      { name: "UI/UX Design & Wireframing", level: 88, tags: ["User Flow", "Accessibility", "Figma/VS Code"] }
    ]
  },
  {
    title: "Data Analytics & Network Architecture",
    description: "Transforming raw data into actionable dashboards and understanding low-level network protocols.",
    iconName: "BarChart3",
    skills: [
      { name: "Power BI & Data Visualization", level: 88, tags: ["Plasmid Internship", "Data Reporting", "Dashboards"] },
      { name: "Data Analytics", level: 85, tags: ["Exploratory Analysis", "Business Intelligence"] },
      { name: "Computer Networks & Protocols", level: 85, tags: ["NPTEL Elite", "TCP/IP", "Sockets", "Routing"] }
    ]
  }
];

export const EDUCATION_LIST: Education[] = [
  {
    degree: "B. Tech in Computer Science and Engineering",
    institution: "Centurion University of Technology and Management (CUTM)",
    location: "Odisha, India",
    period: "2023 - Present",
    grade: "CGPA: 8.8 / 10",
    highlights: [
      "Published IEEE research paper on Edge AI for medical image classification",
      "Specializing in Artificial Intelligence, Deep Learning, and Computer Vision",
      "Consistently maintained high academic standing (8.8 CGPA)"
    ]
  },
  {
    degree: "12th Higher Secondary Board (Science Stream - CHSE)",
    institution: "Vidwan Higher Secondary School",
    location: "Jeypore, Odisha",
    period: "2021 - 2023",
    grade: "71%",
    highlights: [
      "Rigorous coursework in Physics, Chemistry, Mathematics, and Computer Science",
      "Developed strong foundational problem-solving and analytical reasoning capabilities"
    ]
  },
  {
    degree: "10th Secondary School Board (CBSE)",
    institution: "Modern English School",
    location: "Jeypore, Odisha",
    period: "2020 - 2021",
    grade: "88%",
    highlights: [
      "Achieved high distinction in Science and Mathematics",
      "Active participant in academic competitions and computer literacy clubs"
    ]
  }
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: "cttc-training",
    role: "AI & Machine Learning Specialist Trainee",
    organization: "Central Tool Room & Training Centre (CTTC, Govt. of India MSME)",
    type: "Industrial Training",
    period: "May 2025 - June 2025",
    location: "Bhubaneswar, Odisha",
    description: "Completed intensive MSME-certified training covering 9 core domains in Artificial Intelligence, NLP, Deep Learning with Keras, and Computer Vision.",
    keyLearnings: [
      "Engineered automated Face Recognition Attendance System capstone project",
      "Implemented supervised & unsupervised learning models in Python",
      "Applied Convolutional Neural Networks for image classification tasks"
    ],
    credentialId: "BBST932505002339 / Serial: 4442137"
  },
  {
    id: "plasmid-internship",
    role: "Data Analytics Intern",
    organization: "Plasmid (MSME Recognized)",
    type: "Internship",
    period: "Dec 2024 - Feb 2025",
    location: "Remote / Odisha",
    description: "Analyzed complex datasets, built interactive Power BI dashboards, and produced data reports for decision making.",
    keyLearnings: [
      "Constructed interactive data visualizations using Power BI",
      "Conducted exploratory data analysis and trend forecasting",
      "Presented executive summary reports to project managers"
    ],
    credentialId: "ID: 1224CDA6006"
  },
  {
    id: "tcs-ion-training",
    role: "Young Professional Professional Competency Trainee",
    organization: "Tata Consultancy Services (TCS iON)",
    type: "Certification",
    period: "Nov 2024 - Jul 2025",
    location: "Virtual",
    description: "Completed comprehensive career development program focusing on technical communication, IT foundations, AI overview, and business etiquette.",
    keyLearnings: [
      "Mastered corporate communication and presentation techniques",
      "Studied foundational IT architectural frameworks and AI concepts",
      "Earned official TCS iON Young Professional certification"
    ],
    credentialId: "119854-27460636-1016"
  },
  {
    id: "teachnook-web-dev",
    role: "Web Development Trainee",
    organization: "Teachnook (in collaboration with Cognizance'24 IIT Roorkee)",
    type: "Industrial Training",
    period: "June 2024 - July 2024",
    location: "Virtual",
    description: "Hands-on web engineering course covering HTML5, CSS3, JS, and UI/UX fundamentals culminating in a group project.",
    keyLearnings: [
      "Co-created an Electric Vehicle selling website with interactive UI",
      "Mastered fundamental wireframing and UI/UX design workflows",
      "Implemented responsive web design standards"
    ],
    credentialId: "TNCC2404-04808"
  }
];

export const STRENGTHS = [
  { title: "Technical Communication", desc: "Able to articulate complex deep learning architectures, edge constraints, and algorithm designs clearly to both technical and non-technical stakeholders." },
  { title: "Adaptability & Agility", desc: "Rapidly learns new frameworks, hardware platforms (e.g., transitioning from desktop TensorFlow to Raspberry Pi 5 ARM edge acceleration), and tools." },
  { title: "Research Presentation", desc: "Proven track record of presenting academic research at international conferences (IEEE 2026, Pune)." },
  { title: "Self-Learning & Discipline", desc: "Demonstrated through top NPTEL Elite certifications, MSME specialized training, and independent project engineering." }
];
