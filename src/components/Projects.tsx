import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowUpRight,
  ArrowRight,
  ExternalLink,
  X,
  Brain,
  BarChart3,
  CheckCircle2,
  Layers,
  Activity,
  Cpu
} from 'lucide-react';
import { motion, AnimatePresence, type Variants } from 'motion/react';

export interface CaseStudyData {
  overview: string;
  problem: string;
  solution: string;
  keyFeatures?: string[];
  workflow: string[];
  datasetInfo?: string;
  modelsUsed?: { name: string; desc: string }[];
  performanceMetrics?: { label: string; value: string }[];
  confusionMatrix?: { tp: number; fp: number; tn: number; fn: number };
  technologies: string[];
}

export interface ProjectItem {
  num: string;
  title: string;
  desc: string;
  img: string;
  fallbackImg?: string;
  tech: string[];
  liveLink?: string;
  gitLink: string;
  category: 'AI' | 'WEB' | 'ML' | 'CV';
  date: string;
  caseStudy?: CaseStudyData;
}

export const Projects: React.FC = () => {
  const [selectedDetailProject, setSelectedDetailProject] = useState<ProjectItem | null>(null);

  // Master list of 6 portfolio projects
  const masterProjects: ProjectItem[] = [
    {
      num: '01',
      title: 'AI Research Assistant',
      desc: 'Full-stack AI research platform combining live web search, book discovery, and Gemini 2.5 Flash synthesis to generate structured reports and citations.',
      img: '/assets/projects/ai-research.svg',
      fallbackImg: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80',
      tech: ['React 19', 'Node.js', 'Express 5', 'MongoDB', 'Gemini API'],
      liveLink: 'https://ai-research-assistant-tawny.vercel.app/login',
      gitLink: 'https://github.com/harireddy2824/Ai-Research-Assistant',
      category: 'AI',
      date: '2026-12',
      caseStudy: {
        overview:
          'An AI-powered full-stack research assistant that automates topic exploration by combining live web search (Serper API), academic/reference book discovery (Google Books API), and Google Gemini 2.5 Flash synthesis to generate structured research reports, executive summaries, keywords, and formatted citations.',
        problem:
          'Conducting structured research on a new or complex topic requires manually querying multiple search engines, filtering relevant articles and books, synthesizing findings, and formatting citations across academic styles.',
        solution:
          'Built a React 19 + Express 5 + MongoDB application with Firebase Authentication that retrieves top web articles and reference books, synthesizes structured multi-section reports via Gemini 2.5 Flash, and persists per-user research history.',
        keyFeatures: [
          'Email/password and Google Sign-In via Firebase Authentication synced with MongoDB',
          'Configurable research parameters: Category, Language, Difficulty, and Citation Style (APA, MLA, IEEE)',
          'Automated retrieval of top web articles (Serper API) and reference books (Google Books API)',
          'Structured executive summary, detailed multi-section report, keywords, and formatted citations',
          'Dashboard overview and research history management with search, status filtering, and deletion'
        ],
        workflow: [
          'User submits research form with topic, difficulty level, and citation style using a Firebase ID token.',
          'Express backend verifies the token via Firebase Admin SDK and loads the MongoDB user profile.',
          'Pipeline fetches top 5 web articles from Serper API and top 3 books from Google Books API.',
          'Google Gemini 2.5 Flash generates structured JSON output containing summary, report, keywords, and citations.',
          'Completed research document and processing metadata are saved to MongoDB and returned to the client.'
        ],
        technologies: [
          'React 19',
          'Vite 8',
          'Tailwind CSS',
          'Node.js',
          'Express 5',
          'MongoDB',
          'Mongoose 9',
          'Firebase Auth',
          'Gemini 2.5 Flash',
          'Serper API',
          'Google Books API'
        ]
      }
    },
    {
      num: '02',
      title: 'Smart Home AI Booking System',
      desc: 'Full-stack MERN home service marketplace with role-based dashboards, weighted AI worker recommendations, and an in-app AI chat assistant.',
      img: '/assets/projects/smart-home-ai.svg',
      fallbackImg: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80',
      tech: ['React 19', 'Express 5', 'MongoDB', 'JWT', 'Bootstrap 5'],
      gitLink: 'https://github.com/harireddy2824/Smart-Home-Ai-Booking-System',
      category: 'WEB',
      date: '2026-12',
      caseStudy: {
        overview:
          'A full-stack MERN application connecting homeowners with verified home service professionals through weighted AI worker matching, role-based dashboards for customers, workers, and administrators, and an in-app conversational assistant.',
        problem:
          'Finding reliable home service professionals is fragmented and trust-intensive, with unverified workers, opaque pricing, and no unified platform for booking and managing service requests.',
        solution:
          'Engineered a verified marketplace with JWT role-based access control, MongoDB persistence, a weighted scoring engine for worker recommendations, and an AI chat assistant for service guidance.',
        keyFeatures: [
          'Customer portal to browse/filter services by category and city, book services, track status, and leave reviews',
          'Worker dashboard to manage skills, hourly rates, availability, and accept or reject booking requests',
          'Admin analytics dashboard for user management, worker verification, and booking oversight',
          'Weighted AI recommendation scoring (rating 35%, city 25%, category 20%, history 15%, availability 5%)',
          'In-app AI chat assistant for service guidance, pricing info, and category suggestions'
        ],
        workflow: [
          'Users register or log in via JWT-authenticated endpoints with role-based access (Customer, Worker, Admin).',
          'Customers query /api/ai/recommend to rank available workers using weighted multi-signal scoring.',
          'Customers create bookings with date, time, and address details persisted in MongoDB via Mongoose.',
          'Workers accept or complete jobs while Admins verify workers and monitor platform analytics.'
        ],
        technologies: [
          'React 19',
          'React Router v7',
          'Bootstrap 5',
          'Axios',
          'Node.js',
          'Express 5',
          'MongoDB',
          'Mongoose 9',
          'JWT',
          'bcryptjs'
        ]
      }
    },
    {
      num: '03',
      title: 'Virtual Plant Operator',
      desc: 'AI industrial digital twin simulating plant telemetry with SimPy, PyTorch Autoencoder anomaly detection, ISA-18.2 safety rules, and Grok XAI diagnostics.',
      img: '/assets/projects/virtual-plant-operator.svg',
      fallbackImg: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
      tech: ['React 19', 'TypeScript', 'Flask', 'PyTorch', 'MongoDB'],
      gitLink: 'https://github.com/harireddy2824/virtual-plant-operator',
      category: 'AI',
      date: '2026-08',
      caseStudy: {
        overview:
          'An AI-powered industrial monitoring and digital twin platform that simulates process plant telemetry, detects multi-variate sensor anomalies using a PyTorch Autoencoder, executes ISA-18.2 safety rules, and provides explainable AI (XAI) incident diagnostics via Grok API.',
        problem:
          'Industrial process plants generate continuous multi-sensor telemetry where subtle equipment drift and alarm floods make early fault detection and root-cause analysis difficult.',
        solution:
          'Built a TypeScript + React 19 SaaS dashboard backed by a Python Flask WSGI service integrating SimPy plant simulation, PyTorch Autoencoder anomaly detection, ISA-18.2 decision rules, and MongoDB Atlas.',
        keyFeatures: [
          'Real-time telemetry trend curves, SVG sparklines, and animated gauges powered by Chart.js 4.x',
          'SimPy discrete-event process plant drift simulator for realistic operational telemetry',
          'PyTorch Autoencoder and Scikit-learn multi-variate anomaly detection with rule overrides',
          'ISA-18.2 safety rule engine and automated PDF report generation via ReportLab',
          'Grok API (xAI Cloud) AI Copilot for natural language incident analysis and XAI attribution'
        ],
        workflow: [
          'SimPy simulation engine generates process plant sensor streams and drift conditions.',
          'PyTorch Autoencoder evaluates multi-variate telemetry to compute anomaly scores.',
          'ISA-18.2 decision engine applies safety rule overrides and calculates plant health scores.',
          'Grok API diagnostic engine produces explainable root-cause insights and PDF reports.'
        ],
        technologies: [
          'React 19',
          'TypeScript 5.7',
          'Vite 6',
          'Chart.js 4',
          'Python 3.11',
          'Flask 3',
          'Gunicorn',
          'PyTorch',
          'Scikit-learn',
          'SimPy',
          'MongoDB Atlas',
          'Grok API'
        ]
      }
    },
    {
      num: '04',
      title: 'Leaf Disease Detection',
      desc: 'Full-stack YOLOv8 computer vision app with FastAPI inference, OpenCV lesion bounding boxes, disease management guide, and FedAvg federated training.',
      img: '/assets/projects/leaf-disease.svg',
      fallbackImg: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&w=800&q=80',
      tech: ['React 19', 'FastAPI', 'YOLOv8', 'PyTorch', 'OpenCV'],
      gitLink: 'https://github.com/harireddy2824/Leaf-Disease-Detection-Project',
      category: 'CV',
      date: '2026-12',
      caseStudy: {
        overview:
          'An end-to-end computer vision web application (HerbVision AI / LeafGuard) combining a React 19 + Vite 8 dashboard with a FastAPI and Ultralytics YOLOv8n inference backend, paired with a simulated non-IID FedAvg federated learning pipeline and ONNX edge export.',
        problem:
          'Manual foliar disease inspection is slow and subjective, while centralizing raw agricultural images across distributed farms raises bandwidth and data-sovereignty concerns.',
        solution:
          'Implemented a real-time object detection studio that localizes Apple leaf lesions (BlackRot, CedarRust, Scab, Healthy) with bounding boxes, severity labels, and treatment guidance, alongside an offline FedAvg training script.',
        keyFeatures: [
          'Image upload and live browser camera capture with interactive confidence threshold slider (0.05–0.95)',
          'OpenCV bounding-box overlays, side-by-side comparison, lightbox viewer, and coordinate inspector',
          '4-class Apple leaf pathology knowledge base with symptoms, organic remedies, and chemical treatments',
          '8-view SPA including Dashboard, Disease Detection, Disease Guide, Scan History (localStorage), and Sample Gallery',
          'Offline centralized and non-IID FedAvg (3 simulated clients) YOLOv8n training with static ONNX export'
        ],
        workflow: [
          'User uploads a leaf image, captures via WebRTC camera, or picks a sample image in the React studio.',
          'FastAPI /api/predict validates the image and runs Ultralytics YOLOv8n inference at the selected confidence.',
          'OpenCV renders translucent bounding boxes and labels, returning a base64 JPEG and Pydantic-validated JSON.',
          'Top detected class is matched against the pathology knowledge base and logged to browser localStorage.'
        ],
        technologies: [
          'React 19',
          'Vite 8',
          'FastAPI',
          'Uvicorn',
          'Pydantic v2',
          'Ultralytics YOLOv8',
          'PyTorch',
          'OpenCV',
          'Pillow',
          'ONNX'
        ]
      }
    },
    {
      num: '05',
      title: 'FinGuard AI',
      desc: 'Modular 5-agent personal financial analysis app built with Python and Streamlit to evaluate EMI load, savings capacity, and risk levels.',
      img: '/assets/projects/finguard-ai.svg',
      fallbackImg: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80',
      tech: ['Python', 'Streamlit', 'Multi-Agent Pipeline'],
      gitLink: 'https://github.com/harireddy2824/FinGuard-AI',
      category: 'AI',
      date: '2026-12',
      caseStudy: {
        overview:
          'A modular, multi-agent personal financial analysis application built with Python and Streamlit that evaluates monthly income, EMI obligations, living expenses, and optional stock price trends through a sequential five-agent pipeline.',
        problem:
          'Individuals often track income, debt EMIs, monthly expenses, and stock investments in isolation, making it difficult to assess overall financial health and debt burden.',
        solution:
          'Decomposed financial evaluation into five single-responsibility Python agents that normalize inputs, compute EMI-to-income ratios and savings, classify risk tiers, and generate tailored recommendations.',
        keyFeatures: [
          'Interactive Streamlit dashboard for monthly income, EMI, expenses (₹), and optional stock prices',
          'Sequential 5-agent architecture: Data Agent, Analysis Agent, Risk Agent, Insight Agent, and Report Agent',
          'Automated risk classification: High Risk (EMI > 25%), Medium Risk (15%–25%), and Low Risk (< 15%)',
          'Plain-language financial insights and actionable suggestions (debt repayment, emergency fund, SIPs)',
          'CLI runner support (main.py) for executing sample analyses directly from the terminal'
        ],
        workflow: [
          'Data Agent normalizes raw monthly income, EMI, expenses, and optional comma-separated stock prices.',
          'Analysis Agent computes EMI-to-income ratio, monthly savings, and stock price trend direction.',
          'Risk Agent classifies overall risk level and flags zero or negative monthly savings.',
          'Insight Agent generates human-readable explanations of debt load, savings health, and portfolio direction.',
          'Report Agent assembles the structured financial summary, risk assessment, insights, and action plan.'
        ],
        technologies: ['Python', 'Streamlit', 'Modular Multi-Agent Architecture']
      }
    },
    {
      num: '06',
      title: 'Customer Churn Prediction',
      desc: 'End-to-end supervised ML pipeline predicting telecom customer churn across 5 classifiers with risk segmentation and feature importance analysis.',
      img: '/assets/projects/customer-churn.svg',
      fallbackImg: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
      tech: ['Python', 'Pandas', 'Scikit-learn', 'Matplotlib', 'Seaborn'],
      gitLink: 'https://github.com/harireddy2824/Customer-Churn-Prediction',
      category: 'ML',
      date: '2026-12',
      caseStudy: {
        overview:
          'An end-to-end supervised machine learning system that predicts telecom customer churn on the 7,043-row Telco Customer Churn dataset, compares five classifiers, segments customers into Low/Medium/High risk tiers, and surfaces key churn drivers.',
        problem:
          'Acquiring new customers in subscription industries costs 5–7x more than retaining existing ones, making proactive identification of at-risk accounts critical to reducing revenue attrition.',
        solution:
          'Implemented a 10-phase ML pipeline covering data cleaning, EDA visualizations, feature engineering, 5-model training and ROC-AUC selection, risk scoring, and pickle model persistence.',
        keyFeatures: [
          '9 exploratory data analysis and evaluation charts generated with Matplotlib and Seaborn',
          '5 supervised classifiers trained and compared: Gradient Boosting, Random Forest, Logistic Regression, SVM, and Decision Tree',
          'Automatic best-model selection by highest ROC-AUC score with Pickle persistence',
          'Customer risk segmentation into Low, Medium, and High risk cohorts for retention targeting',
          'Top-10 feature importance analysis highlighting tenure, contract type, and monthly charges'
        ],
        workflow: [
          'Data Ingestion & Cleaning: Load 7,043 Telco customer records, handle nulls, duplicates, and type conversions.',
          'EDA & Feature Engineering: Generate 9 visualizations, encode categoricals, and derive interaction features.',
          'Model Training & Evaluation: Train 5 Scikit-learn classifiers and evaluate Accuracy, Precision, Recall, F1, and ROC-AUC.',
          'Risk Scoring & Persistence: Segment customers into risk tiers, extract top churn drivers, and save model via Pickle.'
        ],
        datasetInfo:
          'Telco Customer Churn (IBM Sample / Kaggle) with 7,043 customer rows covering demographics, contract type, services used, tenure, and billing information.',
        modelsUsed: [
          { name: 'Gradient Boosting', desc: 'Top performer: ~0.81 Accuracy, ~0.60 F1 Score, ~0.85 ROC-AUC.' },
          { name: 'Random Forest', desc: 'Ensemble classifier: ~0.80 Accuracy, ~0.58 F1 Score, ~0.84 ROC-AUC.' },
          { name: 'Logistic Regression', desc: 'Linear baseline: ~0.79 Accuracy, ~0.56 F1 Score, ~0.83 ROC-AUC.' }
        ],
        performanceMetrics: [
          { label: 'Best Accuracy', value: '~81%' },
          { label: 'Best ROC-AUC', value: '~0.85' },
          { label: 'Best F1 Score', value: '~0.60' },
          { label: 'Dataset Rows', value: '7,043' }
        ],
        technologies: ['Python 3.10', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'Seaborn', 'Jupyter Notebook', 'Pickle']
      }
    }
  ];

  // Display all 6 projects in the specified order
  const featuredProjects = masterProjects;

  // Lock background scroll when detail modal is open
  useEffect(() => {
    if (selectedDetailProject !== null) {
      const scrollY = window.scrollY;

      const lenis = (window as any).__lenis;
      if (lenis) {
        lenis.stop();
      }

      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          setSelectedDetailProject(null);
        }
      };
      window.addEventListener('keydown', handleKeyDown);

      return () => {
        document.body.style.overflow = '';
        document.documentElement.style.overflow = '';

        if (lenis) {
          lenis.start();
        }

        window.removeEventListener('keydown', handleKeyDown);
        window.scrollTo(0, scrollY);
      };
    }
  }, [selectedDetailProject]);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
        delayChildren: 0.02
      }
    }
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.35,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  // Helper for image fallback handling
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>, fallback?: string) => {
    const target = e.currentTarget;
    if (fallback && target.src !== fallback) {
      target.src = fallback;
    } else {
      // SVG canvas fallback if both fail
      target.src =
        'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500"><rect width="800" height="500" fill="%230f172a"/><text x="400" y="250" fill="%238b5cf6" font-family="sans-serif" font-size="24" font-weight="bold" text-anchor="middle">PROJECT PREVIEW</text></svg>';
    }
  };

  return (
    <section
      id="projects"
      className="py-8 px-4 max-w-[1400px] mx-auto z-10 relative"
    >
      {/* Decorative ambient background blur dot */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(#8b5cf6_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.03] pointer-events-none rounded-3xl" />

      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 border-b border-black/[0.06] pb-4">
        <div className="flex flex-col gap-1.5 text-left">
          <span className="text-xs font-display font-extrabold tracking-[3px] uppercase text-accent">
            MY WORK
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-black text-slate-950 tracking-tight">
            Featured Projects
          </h2>
        </div>
      </div>

      {/* Responsive Balanced Grid: Desktop 3 cards/row, Tablet 2, Mobile 1 */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-40px' }}
      >
        {featuredProjects.map((proj) => (
          <motion.article
            key={proj.num}
            variants={cardVariants}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel p-4 sm:p-5 rounded-2xl sm:rounded-3xl flex flex-col justify-between gap-4 border border-white/60 shadow-[0_6px_20px_rgba(0,0,0,0.03)] hover:border-purple-500/30 hover:shadow-[0_14px_35px_rgba(139,92,246,0.12)] transition-all duration-300 group relative overflow-hidden"
          >
            {/* Top Project Image Container */}
            <div className="relative w-full aspect-[16/10] rounded-xl sm:rounded-2xl overflow-hidden bg-slate-100 shadow-inner">
              <img
                src={proj.img}
                alt={proj.title}
                referrerPolicy="no-referrer"
                onError={(e) => handleImageError(e, proj.fallbackImg)}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              {proj.liveLink && (
                <a
                  href={proj.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`Open Live Demo for ${proj.title}`}
                  className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/80 backdrop-blur-md border border-white/90 flex items-center justify-center text-slate-700 hover:bg-accent hover:text-white hover:border-accent shadow-sm transition-all duration-200 z-10"
                >
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            {/* Content Box */}
            <div className="flex flex-col gap-3 flex-1 justify-between">
              <div className="flex flex-col gap-2.5">
                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5">
                  {proj.tech.map((t) => (
                    <span
                      key={t}
                      className="py-0.5 px-2 rounded-md text-[10px] font-bold bg-slate-950/[0.03] border border-slate-950/[0.05] text-slate-600"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Title */}
                <h3 className="font-display font-black text-base sm:text-lg text-slate-900 leading-tight group-hover:text-accent transition-colors">
                  {proj.title}
                </h3>

                {/* Short Description */}
                <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                  {proj.desc}
                </p>
              </div>

              {/* Bottom CTA Buttons */}
              <div className="pt-2 border-t border-black/[0.05] flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setSelectedDetailProject(proj)}
                  className="text-xs font-bold text-accent hover:text-accent-blue transition-colors flex items-center gap-1 group/link cursor-pointer"
                >
                  View Project <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                </button>

                {proj.gitLink && (
                  <a
                    href={proj.gitLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="View Source on GitHub"
                    className="text-[10px] font-extrabold text-slate-400 hover:text-slate-700 transition-colors uppercase tracking-wider flex items-center gap-1"
                  >
                    <ExternalLink className="w-3 h-3" /> Code
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>

      {/* ================================================== */}
      {/* PROJECT CASE-STUDY DETAIL MODAL                     */}
      {/* ================================================== */}
      {createPortal(
        <AnimatePresence>
          {selectedDetailProject && (
            <div
              className="fixed inset-0 z-[10050] flex items-center justify-center p-3 sm:p-6 md:p-8"
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-detail-modal-title"
            >
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={() => setSelectedDetailProject(null)}
                className="fixed inset-0 bg-[#0f172a]/60 backdrop-blur-md z-[10050] cursor-pointer"
              />

              {/* Case Study Glass Panel */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 15 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-[10051] w-[95vw] sm:w-[88vw] max-w-[1100px] h-[90vh] sm:h-[86vh] max-h-[920px] flex flex-col rounded-[26px] sm:rounded-[30px] glass-panel bg-white/95 backdrop-blur-2xl border border-white/90 shadow-[0_25px_70px_rgba(15,23,42,0.22)] overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header */}
                <div className="sticky top-0 z-20 flex items-center justify-between px-6 sm:px-9 py-4 sm:py-5 border-b border-slate-200 bg-white/90 backdrop-blur-xl shrink-0">
                  <div className="flex items-center gap-3">
                    <span className="py-1 px-3 rounded-full text-[10px] font-extrabold uppercase bg-purple-500/10 text-purple-700 border border-purple-500/20">
                      {selectedDetailProject.category} CASE STUDY
                    </span>
                    <span className="text-xs font-bold text-slate-400">
                      {selectedDetailProject.date}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedDetailProject(null)}
                    className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:text-slate-950 hover:bg-slate-100 transition-all cursor-pointer"
                    aria-label="Close detail modal"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Body Content Scrollable */}
                <div className="flex-1 overflow-y-auto px-6 sm:px-9 py-6 space-y-8" data-lenis-prevent="true">
                  {/* Hero Banner inside Modal */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    <div className="lg:col-span-7 flex flex-col gap-3">
                      <h2
                        id="project-detail-modal-title"
                        className="text-2xl sm:text-4xl font-display font-black text-slate-950 tracking-tight"
                      >
                        {selectedDetailProject.title}
                      </h2>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
                        {selectedDetailProject.caseStudy?.overview || selectedDetailProject.desc}
                      </p>

                      {/* Tech Badges */}
                      <div className="flex flex-wrap gap-2 pt-2">
                        {selectedDetailProject.tech.map((t) => (
                          <span
                            key={t}
                            className="py-1 px-3 rounded-lg text-xs font-extrabold bg-slate-100 text-slate-700 border border-slate-200"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Image Preview Box */}
                    <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-slate-200 shadow-md bg-slate-900 aspect-[16/10] relative">
                      <img
                        src={selectedDetailProject.img}
                        alt={selectedDetailProject.title}
                        referrerPolicy="no-referrer"
                        onError={(e) => handleImageError(e, selectedDetailProject.fallbackImg)}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Problem & Solution Row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col gap-2">
                      <div className="flex items-center gap-2 text-rose-600 font-display font-bold text-sm">
                        <Activity className="w-4 h-4" /> 1. Problem Statement
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {selectedDetailProject.caseStudy?.problem ||
                          'Addressing core operational inefficiencies and improving predictive decision-making.'}
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-purple-50/60 border border-purple-200/60 flex flex-col gap-2">
                      <div className="flex items-center gap-2 text-purple-700 font-display font-bold text-sm">
                        <CheckCircle2 className="w-4 h-4" /> 2. Implemented Solution
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {selectedDetailProject.caseStudy?.solution ||
                          'Engineered automated software architecture providing real-time data processing and responsive interfaces.'}
                      </p>
                    </div>
                  </div>

                  {/* Key Features Section */}
                  {selectedDetailProject.caseStudy?.keyFeatures && (
                    <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col gap-3">
                      <div className="flex items-center gap-2 font-display font-bold text-slate-900 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-accent" /> Key Features
                      </div>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                        {selectedDetailProject.caseStudy.keyFeatures.map((feat, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-1.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* ML / System Workflow Section */}
                  {selectedDetailProject.caseStudy?.workflow && (
                    <div className="flex flex-col gap-3 p-5 sm:p-6 rounded-2xl bg-slate-900 text-white shadow-inner">
                      <div className="flex items-center gap-2 text-purple-400 font-display font-bold text-sm uppercase tracking-wider">
                        <Layers className="w-4 h-4" /> Workflow & Pipeline Implementation
                      </div>
                      <ul className="space-y-2.5 pt-1">
                        {selectedDetailProject.caseStudy.workflow.map((step, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                            <span className="w-5 h-5 rounded-full bg-purple-500/20 border border-purple-500/40 text-purple-300 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                              {idx + 1}
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* ML Metrics & Confusion Matrix (If ML project like Customer Churn) */}
                  {selectedDetailProject.caseStudy?.performanceMetrics && (
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center gap-2 font-display font-bold text-slate-900 text-base">
                        <BarChart3 className="w-5 h-5 text-purple-600" /> Performance & Evaluation Metrics
                      </div>

                      {/* Metric Cards Grid */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {selectedDetailProject.caseStudy.performanceMetrics.map((m) => (
                          <div
                            key={m.label}
                            className="p-4 rounded-xl bg-purple-500/5 border border-purple-500/15 flex flex-col items-center justify-center text-center gap-1"
                          >
                            <span className="text-2xl font-display font-black text-purple-700">{m.value}</span>
                            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">{m.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Confusion Matrix Block */}
                  {selectedDetailProject.caseStudy?.confusionMatrix && (
                    <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col gap-3">
                      <div className="flex items-center gap-2 font-display font-bold text-slate-900 text-sm">
                        <Brain className="w-4 h-4 text-purple-600" /> Evaluation Visuals: Confusion Matrix
                      </div>
                      <div className="grid grid-cols-2 gap-3 max-w-[500px] mx-auto w-full pt-1">
                        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-center">
                          <span className="block text-xs font-bold text-emerald-800 uppercase">True Negative (TN)</span>
                          <span className="text-lg font-black text-emerald-900">
                            {selectedDetailProject.caseStudy.confusionMatrix.tn}
                          </span>
                          <span className="block text-[10px] text-emerald-700">Retained Customers</span>
                        </div>
                        <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-center">
                          <span className="block text-xs font-bold text-amber-800 uppercase">False Positive (FP)</span>
                          <span className="text-lg font-black text-amber-900">
                            {selectedDetailProject.caseStudy.confusionMatrix.fp}
                          </span>
                          <span className="block text-[10px] text-amber-700">False Alarm Churn</span>
                        </div>
                        <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-center">
                          <span className="block text-xs font-bold text-rose-800 uppercase">False Negative (FN)</span>
                          <span className="text-lg font-black text-rose-900">
                            {selectedDetailProject.caseStudy.confusionMatrix.fn}
                          </span>
                          <span className="block text-[10px] text-rose-700">Missed At-Risk</span>
                        </div>
                        <div className="p-3 rounded-xl bg-purple-50 border border-purple-200 text-center">
                          <span className="block text-xs font-bold text-purple-800 uppercase">True Positive (TP)</span>
                          <span className="text-lg font-black text-purple-900">
                            {selectedDetailProject.caseStudy.confusionMatrix.tp}
                          </span>
                          <span className="block text-[10px] text-purple-700">Predicted Churn</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Models Evaluated (If available) */}
                  {selectedDetailProject.caseStudy?.modelsUsed && (
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center gap-2 font-display font-bold text-slate-900 text-sm">
                        <Cpu className="w-4 h-4 text-purple-600" /> Models Trained & Evaluated
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {selectedDetailProject.caseStudy.modelsUsed.map((mdl) => (
                          <div key={mdl.name} className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-sm flex flex-col gap-1">
                            <span className="font-bold text-xs text-slate-900">{mdl.name}</span>
                            <span className="text-[11px] text-slate-500">{mdl.desc}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer Actions */}
                <div className="sticky bottom-0 z-20 flex items-center justify-between px-6 sm:px-9 py-4 border-t border-slate-200 bg-white/90 backdrop-blur-xl shrink-0">
                  <div className="flex items-center gap-3">
                    {selectedDetailProject.liveLink && (
                      <a
                        href={selectedDetailProject.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-2.5 px-5 rounded-full text-xs font-bold uppercase tracking-wider bg-purple-600 text-white hover:bg-purple-700 shadow-md shadow-purple-500/20 transition-all flex items-center gap-1.5 cursor-pointer"
                      >
                        Live Demo <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {selectedDetailProject.gitLink && (
                      <a
                        href={selectedDetailProject.gitLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-2.5 px-5 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-100 text-slate-800 border border-slate-200 hover:bg-slate-200 transition-all flex items-center gap-1.5 cursor-pointer"
                      >
                        GitHub Repository <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedDetailProject(null)}
                    className="py-2.5 px-5 rounded-full text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-slate-950 transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
};
