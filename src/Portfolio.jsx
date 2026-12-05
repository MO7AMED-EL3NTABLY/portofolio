import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Phone,
  Copy,
  Check,
  ZoomIn,
  ArrowRight,
  ArrowUp,
  Database,
  BarChart3,
  PieChart,
  LineChart,
  Linkedin,
  Github,
  Clipboard,
  Code2,
  Server,
  Globe,
  Layers,
  Menu,
  X,
  ExternalLink,
  CheckCircle2,
  Award,
  GraduationCap,
  Briefcase,
  Sun,
  Moon,
  Download,
  FileText,
  ChevronDown,
} from "lucide-react";

/* ---------- UI Helpers ---------- */

const Section = ({ id, eyebrow, title, subtitle, children }) => (
  <section
    id={id}
    className="scroll-mt-24 py-16 md:py-24 border-t border-[#E6E2D8] dark:border-[#22221D]"
  >
    <div className="max-w-6xl mx-auto px-4 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4 }}
        className="max-w-2xl"
      >
        {eyebrow && (
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#B85627] dark:text-[#D97742]">
            <span className="w-5 h-[1.5px] bg-[#B85627] dark:bg-[#D97742]" />
            {eyebrow}
          </span>
        )}
        <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#181815] dark:text-[#F4F2ED]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2.5 text-sm sm:text-base text-[#615E57] dark:text-[#9E9B93] leading-relaxed">
            {subtitle}
          </p>
        )}
      </motion.div>

      <div className="mt-10">{children}</div>
    </div>
  </section>
);

const Chip = ({ children, accent = false }) => (
  <span
    className={`inline-flex items-center rounded-full border px-3 py-1 text-xs sm:text-sm font-medium leading-5 transition-colors ${
      accent
        ? "border-[#B85627]/30 dark:border-[#D97742]/35 bg-[#B85627]/10 dark:bg-[#D97742]/12 text-[#9A441C] dark:text-[#E6A37A]"
        : "border-[#E6E2D8] dark:border-[#2A2A24] bg-[#F7F5F0] dark:bg-[#1C1C18] text-[#45433E] dark:text-[#CFCBC2]"
    }`}
  >
    {children}
  </span>
);

const Card = ({ children, className = "" }) => (
  <div
    className={`rounded-2xl border border-[#E6E2D8] dark:border-[#262621] bg-white dark:bg-[#151512] shadow-sm hover:shadow-md hover:border-[#B85627]/40 dark:hover:border-[#D97742]/45 transition-all duration-300 p-6 ${className}`}
  >
    {children}
  </div>
);

/* ---------- Main Portfolio ---------- */

export default function Portfolio() {
  const [projectCategory, setProjectCategory] = useState("dotnet");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [cvMenuOpen, setCvMenuOpen] = useState(false);

  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window === "undefined") return true;
    const saved = localStorage.getItem("portfolio-theme");
    return saved ? saved === "dark" : true;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      localStorage.setItem("portfolio-theme", darkMode ? "dark" : "light");
    } catch {}
  }, [darkMode]);

  const navItems = [
    ["Home", "home"],
    ["About", "about"],
    ["Experience", "edu-exp"],
    ["Services", "services"],
    ["Skills", "skills"],
    ["Projects", "projects"],
    ["Certifications", "certifications"],
    ["Contact", "contact"],
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollProgress(Math.min(100, Math.max(0, progress)));
      setShowTopBtn(scrollTop > 420);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    const sectionIds = navItems.map(([, id]) => id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!cvMenuOpen) return;
    const onDocClick = (e) => {
      if (!e.target.closest("[data-cv-menu]")) setCvMenuOpen(false);
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, [cvMenuOpen]);

  useEffect(() => {
    if (!lightboxImage) return;
    const onKey = (e) => {
      if (e.key === "Escape") setLightboxImage(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxImage]);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(email).then(() => {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }).catch(() => {});
  };

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  /* ---------- Basic Information ---------- */

  const name = "Mohammed Elsaeid Elantably";
  const title = "Full-Stack .NET Developer & Data Analyst";
  const aboutText =
    "Commerce student at Kafr El Sheikh University and a Digital Egypt Pioneers Initiative (DEPI) Fellow. I completed both Round 3 (Data Analysis Specialist Track) and Round 5 (Full-Stack .NET Track), where I co-built and deployed Medora, a live bilingual clinic management platform. I also completed Front-End and Back-End Bootcamps at Creativa Damanhour, including Front-End Round 1 (Advanced). My focus is on combining full-stack web engineering and data analysis to build reliable, user-centric applications and support data-driven decision-making.";

  const location = "Kafr Elsheikh, Egypt";
  const email = "m.saeid2690@gmail.com";
  const phone = "01119488149";
  const linkedin = "https://www.linkedin.com/in/mohamed--elantably";
  const githubProfile = "https://github.com/MO7AMED-EL3NTABLY";
  const whatsapp = "https://wa.me/qr/TF72DTJFP6ZHF1";
  const dataAnalysisCertificate =
    "https://drive.google.com/file/d/1wUWlg3_FfQ-Z1r2JefLAEMBnB9Tn77-N/view?usp=sharing";

  /* ---------- Services ---------- */

  const services = [
    {
      icon: <Code2 className="w-6 h-6" />,
      title: "Full-Stack Web Applications",
      desc: "Building structured, responsive web applications end to end using C#, .NET 8, HTML5, CSS3, React, and Tailwind CSS.",
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "ASP.NET Core MVC & SignalR",
      desc: "Developing scalable MVC platforms with clean 3-layer architecture, real-time chat/notifications, and background workers.",
    },
    {
      icon: <Server className="w-6 h-6" />,
      title: "ASP.NET Core Web API",
      desc: "Designing secure backend services and RESTful APIs with Entity Framework Core and reliable business logic.",
    },
    {
      icon: <Layers className="w-6 h-6" />,
      title: "Database & SQL Server",
      desc: "Designing normalized relational schemas with constraints, indexes, and transactions for data integrity.",
    },
    {
      icon: <PieChart className="w-6 h-6" />,
      title: "Interactive Dashboards",
      desc: "Designing dynamic Power BI and Tableau dashboards that turn raw datasets into clear executive insights.",
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Data Analysis & EDA",
      desc: "Conducting exploratory data analysis, descriptive statistics, and trend discovery using Python and SQL.",
    },
    {
      icon: <Database className="w-6 h-6" />,
      title: "Data Cleaning & ETL",
      desc: "Ensuring accuracy and consistency by cleaning raw data, handling missing values, and building structured models.",
    },
    {
      icon: <LineChart className="w-6 h-6" />,
      title: "Predictive Modeling",
      desc: "Developing statistical and machine learning models to forecast outcomes and support proactive decisions.",
    },
    {
      icon: <Clipboard className="w-6 h-6" />,
      title: "Data Entry & Structuring",
      desc: "Accurate validation, structuring, and formatting to ensure high-quality datasets ready for analysis.",
    },
  ];

  /* ---------- Skills ---------- */

  const skills = [
    {
      group: "Full-Stack .NET",
      accent: true,
      items: [
        "C# 12",
        ".NET 8",
        "ASP.NET Core MVC",
        "ASP.NET Core Web API",
        "Entity Framework Core",
        "SQL Server",
        "SignalR",
        "ASP.NET Identity",
        "Background Services",
        "Twilio & SMTP",
        "Unit Testing (xUnit)",
        "Git & GitHub",
        "Docker",
      ],
    },
    {
      group: "Data Analysis",
      accent: true,
      items: [
        "Microsoft Excel",
        "Power BI",
        "Tableau",
        "SQL",
        "Python",
        "Pandas",
        "NumPy",
        "Matplotlib",
        "Seaborn",
        "Plotly",
        "WordCloud",
        "Data Cleaning",
        "EDA",
        "Data Visualization",
      ],
    },
    {
      group: "Front-End Development",
      accent: true,
      items: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "React",
        "Tailwind CSS",
        "Bootstrap 5 RTL",
        "Framer Motion",
        "Lucide React",
      ],
    },
    {
      group: "Soft Skills & Languages",
      accent: true,
      items: [
        "Teamwork",
        "Problem Solving",
        "Decision Making",
        "Critical Thinking",
        "Attention to Detail",
        "Arabic – Native",
        "English – Good",
      ],
    },
  ];

  /* ---------- Full Stack .NET Featured Project (Medora) ---------- */

  const medoraProject = {
    name: "Medora — Clinic Management & Medical Appointment Booking Platform",
    badge: "DEPI Round 5 Graduation Project · Live in Production",
    liveUrl: "https://medora.runasp.net",
    githubUrl:
      "https://github.com/MO7AMED-EL3NTABLY/Graduation-Project-Full-Stack.net-DEPI-R5",
    images: [
      { src: "/elantably_images/medora_1.png", label: "Medora — Landing Page" },
      { src: "/elantably_images/medora_2.png", label: "Medora — Role Dashboard" },
      { src: "/elantably_images/medora_3.png", label: "Medora — Real-Time Chat & Support" },
      { src: "/elantably_images/medora_4.png", label: "Medora — Booking & Dark Mode" },
    ],
    description:
      "A full-stack bilingual (Arabic/English) healthcare platform built from scratch with ASP.NET Core 8 MVC, Entity Framework Core 8, SQL Server, and SignalR to manage real-world clinic operations end to end — from doctor verification and capacity-aware booking to digital prescriptions, real-time doctor–patient communication, automated reminders, and an AI patient assistant.",
    metrics: [
      { value: "7", label: "Implemented Modules" },
      { value: "41", label: "SQL Server Tables" },
      { value: "4", label: "Background Workers" },
      { value: "AR / EN", label: "Bilingual + Dark Mode" },
    ],
    phases: [
      {
        title: "01. Architecture & Database Foundation",
        text: "Built on a strict 3-layer architecture (MVC.DAL, MVC.BLL, MVC.PL) backed by a Code-First SQL Server schema with 41 tables, 110 CHECK constraints, 124 unique indexes, 89 filtered indexes, and explicit multi-table transactions.",
      },
      {
        title: "02. Seven End-to-End Platform Modules",
        text: "Accounts & Verification (ASP.NET Identity, Google OAuth, 6-digit email code) · Clinics & Scheduling (weekly shifts, exceptions, leaves) · Capacity-Aware Booking & Queue (2-minute holds, in-place reschedule, reviews) · Digital Prescriptions & Medical File · Real-Time Chat & Support · Multi-Channel Notifications & Reminders · AI Patient Assistant (Groq API + PdfPig).",
      },
      {
        title: "03. My Role (Modules 5 & 6, Integration & Deployment)",
        text: "Engineered SignalR doctor–patient chat, live technical support & Admin Support Inbox, the unified INotificationService contract (In-App, SMTP Email, Twilio SMS) with user preferences, and 4 idempotent hosted background workers. Led Medora platform branding, bilingual RTL/Dark Mode UI (1,132 keys), secure file delivery outside wwwroot, and live cloud deployment with HTTPS.",
      },
    ],
    stack: [
      "C# 12",
      ".NET 8",
      "ASP.NET Core MVC",
      "Entity Framework Core 8",
      "SQL Server",
      "SignalR",
      "ASP.NET Identity",
      "IHostedService",
      "Twilio SMS",
      "SMTP",
      "Groq API",
      "Bootstrap 5 RTL",
      "xUnit",
    ],
  };

  /* ---------- Data Analysis Projects ---------- */

  const dataProjects = [
    {
      name: "Graduation Project — UK Railway Refund & Delay Analysis",
      badge: "DEPI Round 3 Graduation Project · Team Project",
      blurb: `A team-based end-to-end Business Intelligence project analyzing UK railway journeys, ticket transactions, refund behavior, and operational delays.

The project included data cleaning, ETL, data modeling, and Power BI visualization to uncover refund patterns, identify loss-making routes, and evaluate operational performance.`,
      link: "https://github.com/Mohamed-saeid2005/DEPI_Dashboard_Graduation_Project",
      images: [
        "https://github.com/user-attachments/assets/cad4a208-7ec2-48f7-8917-e0d60f25a25d",
        "https://github.com/user-attachments/assets/d46466a4-0547-45e6-937d-29fe9f37cf58",
        "https://github.com/user-attachments/assets/599c6955-198a-45cd-9b74-ba64378d955c",
        "https://github.com/user-attachments/assets/5d891539-9d47-472f-abd2-cd2e9730a43d",
      ],
      stack: ["Power BI", "Data Modeling", "ETL", "Data Cleaning", "CSV"],
    },
    {
      name: "CRM Database System (BRD + Use Case + SQL DDL)",
      badge: "Database Design · SQL Architecture",
      blurb:
        "Designed a complete CRM database with normalization and constraints covering customers, orders, products, and marketing campaigns.",
      link: "https://docs.google.com/document/d/1e74jsKxxhnCPd2bRTmtaop6MTOtrk9fKXucbLLtVb7Y/edit?usp=sharing",
      images: [
        "/elantably_images/image 2.png",
        "/elantably_images/image 3.png",
      ],
      stack: ["SQL", "DDL", "ERD/BRD"],
    },
    {
      name: "Salary Data Analysis — San Francisco (2011–2014)",
      badge: "Python Exploratory Analysis",
      blurb:
        "Analyzed salary dataset using Python (pandas, matplotlib) to extract pay patterns and job title trends.",
      link: "https://colab.research.google.com/drive/1WzWmNY5oud8727f8dAwaYOjZmCL9G6yL?usp=sharing",
      images: [
        "/elantably_images/image 4.png",
        "/elantably_images/image 5.png",
      ],
      stack: ["Python", "pandas", "matplotlib"],
    },
    {
      name: "Titanic Data Analysis & Survival Prediction",
      badge: "Machine Learning · Random Forest",
      blurb: `Analyzed the Titanic dataset using Pandas, Matplotlib, and Seaborn to uncover survival patterns:
• Data Cleaning & EDA (survival by gender, class, and age)
• Feature Engineering & Random Forest classifier
• Highlighted gender, class, and age as strongest survival predictors.`,
      video:
        "https://drive.google.com/file/d/1SnXp_FRX8gehLd2l0RCpKTms-zxMtnhD/view?usp=sharing",
      stack: ["Python", "pandas", "matplotlib", "seaborn", "scikit-learn"],
    },
    {
      name: "IMDb Top 1000 Movies: Exploratory Data Analysis",
      badge: "Data Visualization · Interactive Plotly",
      blurb: `Exploratory data analysis on the IMDb Top 1000 movies dataset using Python:
• Handled missing values and duplicates with Pandas
• Distribution plots, Word Clouds, and interactive Plotly revenue vs. ratings chart.`,
      video:
        "https://drive.google.com/file/d/1tv8SgmTOkmlZmsZu1Utqf86Py3WZk3WR/view?usp=sharing",
      stack: ["Python", "pandas", "matplotlib", "seaborn", "plotly", "wordcloud"],
    },
    {
      name: "Netflix Data Analysis",
      badge: "Data Cleaning & Trend Analysis",
      blurb: `Cleaned and analyzed the Netflix movies and TV shows dataset using Python:
• Classified content types (Movies vs. TV Shows)
• Analyzed global distribution by country, release year, and genre Word Clouds.`,
      video:
        "https://drive.google.com/file/d/1j7zn-9Bej_TlBp2gk-w_JE_KaGw90KfA/view?usp=sharing",
      stack: ["Python", "pandas", "matplotlib", "seaborn", "plotly", "wordcloud"],
    },
  ];

  /* ---------- Personal Portfolio Project ---------- */

  const portfolioGithub = "https://github.com/MO7AMED-EL3NTABLY/portofolio";

  const portfolioProject = {
    name: "Personal Portfolio Website",
    description:
      "Designed and developed a single-page responsive personal portfolio website to showcase my Full-Stack .NET and Data Analysis projects, experience, certifications, and services with smooth scroll navigation and dark/light theming.",
    role: "Designed and developed the website from scratch using reusable React components, Framer Motion animations, scroll-spy navigation, and Vercel deployment.",
    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Framer Motion",
      "Lucide React",
      "HTML5",
      "CSS3",
    ],
    features: [
      "Smooth single-page scroll experience with live section scroll-spy",
      "Warm Obsidian & Alabaster theme toggle persisted in localStorage",
      "Categorized project showcase with live demos, images, and video links",
      "CV download, LinkedIn, GitHub, WhatsApp, and email integrations",
      "Fully responsive on mobile, tablet, and desktop",
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] dark:bg-[#0E0E0C] text-[#181815] dark:text-[#F4F2ED] transition-colors duration-300">
      {/* =====================================================
          Sticky Navbar + Editorial Scroll Progress
      ===================================================== */}
      <header className="sticky top-0 z-50 border-b border-[#E6E2D8] dark:border-[#22221D] bg-[#F7F5F0]/85 dark:bg-[#0E0E0C]/85 backdrop-blur-md">
        <div
          className="h-[2px] bg-[#B85627] dark:bg-[#D97742] transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => scrollToSection("home")}
            className="flex items-center gap-2.5 font-bold text-lg tracking-tight"
          >
            <span className="w-8 h-8 rounded-lg bg-[#181815] dark:bg-[#F4F2ED] text-[#F7F5F0] dark:text-[#0E0E0C] flex items-center justify-center text-xs font-extrabold tracking-wider">
              ME
            </span>
            <span>Elantably</span>
          </button>

          <nav className="hidden lg:flex items-center gap-1 text-sm">
            {navItems.map(([label, id]) => (
              <button
                key={id}
                type="button"
                onClick={() => scrollToSection(id)}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  activeSection === id
                    ? "bg-[#B85627]/12 dark:bg-[#D97742]/15 text-[#9A441C] dark:text-[#E6A37A] font-semibold"
                    : "text-[#615E57] dark:text-[#9E9B93] hover:text-[#181815] dark:hover:text-[#F4F2ED]"
                }`}
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              aria-label="Toggle theme"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E6E2D8] dark:border-[#2A2A24] bg-white dark:bg-[#161613] hover:border-[#B85627] dark:hover:border-[#D97742] transition-colors"
            >
              {darkMode ? (
                <Sun className="w-4 h-4 text-[#E6D5B8]" />
              ) : (
                <Moon className="w-4 h-4 text-[#181815]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#B85627] hover:bg-[#9A441C] dark:bg-[#D97742] dark:hover:bg-[#E58B58] text-white dark:text-[#0E0E0C] px-4 py-2 text-sm font-semibold transition-colors"
            >
              <span>Hire me</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E6E2D8] dark:border-[#2A2A24] bg-white dark:bg-[#161613]"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E6E2D8] dark:border-[#22221D] bg-[#F7F5F0] dark:bg-[#0E0E0C]">
            <nav className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-1">
              {navItems.map(([label, id]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => scrollToSection(id)}
                  className={`w-full text-left rounded-lg px-3.5 py-2.5 text-sm transition-colors ${
                    activeSection === id
                      ? "bg-[#B85627]/12 dark:bg-[#D97742]/15 text-[#9A441C] dark:text-[#E6A37A] font-semibold"
                      : "text-[#45433E] dark:text-[#CFCBC2] hover:bg-black/5 dark:hover:bg-white/5"
                  }`}
                >
                  {label}
                </button>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* =====================================================
            Hero Section (Clean Editorial Grid — No Neon Blobs)
        ===================================================== */}
        <section
          id="home"
          className="editorial-grid relative scroll-mt-20 pt-14 pb-20 md:pt-24 md:pb-28"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="md:col-span-7"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#B85627]/30 dark:border-[#D97742]/35 bg-white/80 dark:bg-[#161613] px-3.5 py-1.5 text-xs sm:text-sm font-medium text-[#9A441C] dark:text-[#E6A37A]">
                <span className="w-2 h-2 rounded-full bg-[#B85627] dark:bg-[#D97742]" />
                DEPI Fellow · Open to Full-Stack .NET &amp; Data Roles
              </div>

              <h1 className="mt-5 text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-[#181815] dark:text-[#F4F2ED]">
                {name}
              </h1>

              <p className="mt-4 text-lg sm:text-2xl font-semibold text-[#B85627] dark:text-[#D97742]">
                {title}
              </p>

              <p className="mt-4 text-sm sm:text-base text-[#615E57] dark:text-[#9E9B93] max-w-xl leading-relaxed">
                Building production-ready ASP.NET Core MVC &amp; SignalR web
                platforms alongside interactive Power BI &amp; Python analytics
                dashboards.
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <Chip>
                  <MapPin className="w-3.5 h-3.5 mr-1.5 text-[#B85627] dark:text-[#D97742]" />
                  {location}
                </Chip>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  title="Click to copy email"
                  className="inline-flex items-center rounded-full border border-[#E6E2D8] dark:border-[#2A2A24] bg-[#F7F5F0] dark:bg-[#1C1C18] hover:border-[#B85627] dark:hover:border-[#D97742] px-3 py-1 text-xs sm:text-sm font-medium leading-5 text-[#45433E] dark:text-[#CFCBC2] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 mr-1.5 text-[#B85627] dark:text-[#D97742]" />
                  <span>{email}</span>
                  {copiedEmail ? (
                    <span className="ml-2 inline-flex items-center gap-1 text-xs font-semibold text-[#B85627] dark:text-[#D97742]">
                      <Check className="w-3.5 h-3.5" />
                      Copied
                    </span>
                  ) : (
                    <Copy className="w-3.5 h-3.5 ml-2 opacity-60" />
                  )}
                </button>
                <Chip>
                  <Phone className="w-3.5 h-3.5 mr-1.5 text-[#B85627] dark:text-[#D97742]" />
                  {phone}
                </Chip>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <div className="relative" data-cv-menu>
                  <button
                    type="button"
                    onClick={() => setCvMenuOpen((open) => !open)}
                    aria-expanded={cvMenuOpen}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#181815] hover:bg-[#2c2c27] text-[#F7F5F0] dark:bg-[#F4F2ED] dark:hover:bg-[#E6D5B8] dark:text-[#0E0E0C] font-semibold text-sm transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download CV</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        cvMenuOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {cvMenuOpen && (
                    <div className="absolute left-0 mt-2 w-72 rounded-2xl border border-[#E6E2D8] dark:border-[#2A2A24] bg-white dark:bg-[#161613] shadow-xl p-2 z-50">
                      {[
                        {
                          label: "Full-Stack .NET Developer",
                          sub: "ATS Resume · .NET, React & PHP",
                          href: "/elantably_files/Mohamed-Elantably-FullStack-DotNet-CV.pdf",
                        },
                        {
                          label: "Data Analyst",
                          sub: "Power BI, SQL, Python & Excel",
                          href: "/elantably_files/Mohamed-Elantably-Data-Analyst.pdf",
                        },
                        {
                          label: "Full-Stack .NET & Data Analyst",
                          sub: "ATS Combined Resume · Both Tracks",
                          href: "/elantably_files/Mohamed-Elantably-FullStack-Data-CV.pdf",
                        },
                      ].map((cv) => (
                        <a
                          key={cv.href}
                          href={cv.href}
                          download
                          onClick={() => setCvMenuOpen(false)}
                          className="flex items-start gap-3 rounded-xl px-3 py-2.5 hover:bg-[#F7F5F0] dark:hover:bg-[#22221D] transition-colors"
                        >
                          <span className="mt-0.5 w-8 h-8 rounded-lg bg-[#B85627]/12 dark:bg-[#D97742]/15 text-[#B85627] dark:text-[#D97742] flex items-center justify-center shrink-0">
                            <FileText className="w-4 h-4" />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-xs sm:text-sm font-bold text-[#181815] dark:text-[#F4F2ED]">
                              {cv.label}
                            </span>
                            <span className="block text-[11px] text-[#615E57] dark:text-[#9E9B93]">
                              {cv.sub}
                            </span>
                          </span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#B85627] hover:bg-[#9A441C] dark:bg-[#D97742] dark:hover:bg-[#E58B58] text-white dark:text-[#0E0E0C] font-semibold text-sm transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  LinkedIn
                </a>

                <a
                  href={githubProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#D8D3C8] dark:border-[#2E2E28] bg-white dark:bg-[#161613] hover:border-[#B85627] dark:hover:border-[#D97742] font-semibold text-sm transition-colors"
                >
                  <Github className="w-4 h-4" />
                  GitHub
                </a>
              </div>

              {/* Achievement Highlights Bar */}
              <div className="mt-9 pt-6 border-t border-[#E6E2D8] dark:border-[#22221D] grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  ["2", "DEPI Tracks"],
                  ["10+", "Projects Built"],
                  ["1 Live", "Production App"],
                  ["3", "Certifications"],
                ].map(([val, lbl]) => (
                  <div key={lbl}>
                    <div className="text-xl sm:text-2xl font-extrabold text-[#B85627] dark:text-[#D97742]">
                      {val}
                    </div>
                    <div className="text-xs font-medium text-[#615E57] dark:text-[#9E9B93]">
                      {lbl}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Profile Image — Crisp Architectural Frame */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="md:col-span-5"
            >
              <div className="relative mx-auto max-w-sm md:max-w-none">
                <div className="aspect-square rounded-3xl border border-[#E6E2D8] dark:border-[#2A2A24] bg-white dark:bg-[#161613] p-3 shadow-xl">
                  <img
                    src="/elantably_images/profile.webp"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/elantably_images/image 1.png";
                    }}
                    alt={name}
                    loading="eager"
                    className="w-full h-full object-cover rounded-2xl"
                  />
                </div>
              </div>
            </motion.div>
          </div>

          <div className="mt-14 flex justify-center">
            <button
              type="button"
              onClick={() => scrollToSection("about")}
              className="inline-flex flex-col items-center gap-1 text-xs font-medium text-[#615E57] dark:text-[#9E9B93] hover:text-[#B85627] dark:hover:text-[#D97742] transition-colors"
            >
              <span>Scroll to explore</span>
              <ChevronDown className="w-4 h-4 animate-bounce" />
            </button>
          </div>
        </section>

        {/* =====================================================
            About Section
        ===================================================== */}
        <Section
          id="about"
          eyebrow="Profile"
          title="About Me"
          subtitle="Combining full-stack .NET engineering with data-driven analytics."
        >
          <Card>
            <h3 className="font-bold text-lg sm:text-xl text-[#181815] dark:text-[#F4F2ED]">
              Full-Stack .NET Developer | Data Analyst | DEPI Fellow
            </h3>

            <p className="mt-3 text-sm sm:text-base text-[#45433E] dark:text-[#CFCBC2] leading-7">
              {aboutText}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {[
                "C#",
                ".NET 8",
                "ASP.NET Core MVC",
                "Web API",
                "Entity Framework Core",
                "SignalR",
                "SQL Server",
                "React",
                "Power BI",
                "Python",
                "Excel",
              ].map((skill) => (
                <Chip
                  key={skill}
                  accent={
                    skill.includes(".NET") ||
                    skill === "SignalR" ||
                    skill === "C#"
                  }
                >
                  {skill}
                </Chip>
              ))}
            </div>
          </Card>
        </Section>

        {/* =====================================================
            Education & Experience Section
        ===================================================== */}
        <Section
          id="edu-exp"
          eyebrow="Background"
          title="Education & Experience"
          subtitle="Academic foundation and intensive hands-on training tracks."
        >
          <div className="grid lg:grid-cols-12 gap-6">
            <Card className="lg:col-span-4 h-fit">
              <div className="flex items-center gap-2.5 text-[#B85627] dark:text-[#D97742]">
                <GraduationCap className="w-5 h-5" />
                <h3 className="text-lg font-bold text-[#181815] dark:text-[#F4F2ED]">
                  Education
                </h3>
              </div>

              <div className="mt-4 space-y-1.5 text-sm text-[#45433E] dark:text-[#CFCBC2] leading-relaxed">
                <p className="font-semibold text-base text-[#181815] dark:text-[#F4F2ED]">
                  Bachelor of Commerce – Business Administration
                </p>
                <p>Kafr El Sheikh University, Egypt</p>
                <p className="text-[#615E57] dark:text-[#9E9B93]">
                  2023 – 2027 (Expected Graduation: 2027)
                </p>
                <div className="pt-2">
                  <Chip accent>GPA: Good</Chip>
                </div>
              </div>
            </Card>

            <Card className="lg:col-span-8">
              <div className="flex items-center gap-2.5 text-[#B85627] dark:text-[#D97742]">
                <Briefcase className="w-5 h-5" />
                <h3 className="text-lg font-bold text-[#181815] dark:text-[#F4F2ED]">
                  Training &amp; Practical Experience
                </h3>
              </div>

              <div className="mt-5 space-y-6">
                <div className="relative pl-5 border-l-2 border-[#B85627] dark:border-[#D97742]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-bold text-[#181815] dark:text-[#F4F2ED]">
                      Digital Egypt Pioneers Initiative (DEPI) — Round 5
                    </p>
                    <Chip accent>Full-Stack .NET · Completed</Chip>
                  </div>
                  <ul className="mt-3 space-y-1.5 text-sm text-[#45433E] dark:text-[#CFCBC2] list-disc list-inside leading-6">
                    <li>
                      Completed intensive full-stack training in C#, .NET 8,
                      ASP.NET Core MVC, Web API, Entity Framework Core, SQL
                      Server, and SignalR.
                    </li>
                    <li>
                      Co-built and deployed <strong>Medora</strong>{" "}
                      (medora.runasp.net), a 7-module bilingual clinic
                      management platform backed by a 41-table SQL Server
                      database.
                    </li>
                    <li>
                      Engineered real-time doctor–patient chat and live admin
                      support using SignalR, plus multi-channel notifications
                      (In-App, SMTP Email, Twilio SMS).
                    </li>
                    <li>
                      Implemented 4 idempotent background workers
                      (IHostedService) for automated reminders, retryable
                      delivery, and lifecycle maintenance, plus AR/EN RTL
                      localization and HTTPS deployment.
                    </li>
                  </ul>
                </div>

                <div className="relative pl-5 border-l-2 border-[#B85627]/60 dark:border-[#D97742]/60">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-bold text-[#181815] dark:text-[#F4F2ED]">
                      Creativa Hub Damanhour Bootcamps
                    </p>
                    <Chip accent>Completed</Chip>
                  </div>
                  <ul className="mt-3 space-y-1.5 text-sm text-[#45433E] dark:text-[#CFCBC2] list-disc list-inside leading-6">
                    <li>
                      Completed Front-End Bootcamps – Round 1 &amp; Advanced (35
                      training hours, September 15–20, 2026).
                    </li>
                    <li>
                      Completed the Back-End Bootcamp with practical PHP
                      server-side development and a restaurant order management
                      graduation project.
                    </li>
                  </ul>
                </div>

                <div className="relative pl-5 border-l-2 border-[#B85627]/60 dark:border-[#D97742]/60">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-bold text-[#181815] dark:text-[#F4F2ED]">
                      Digital Egypt Pioneers Initiative (DEPI) — Round 3
                    </p>
                    <Chip accent>Data Analysis Specialist · Completed</Chip>
                  </div>
                  <ul className="mt-3 space-y-1.5 text-sm text-[#45433E] dark:text-[#CFCBC2] list-disc list-inside leading-6">
                    <li>
                      Collected, cleaned, and analyzed real-world datasets using
                      Power BI, SQL, Python, and Excel.
                    </li>
                    <li>
                      Built interactive dashboards and collaborated across 20+
                      practical data challenges and a team BI graduation
                      project.
                    </li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        </Section>

        {/* =====================================================
            Services Section (Unified Warm Copper Iconography)
        ===================================================== */}
        <Section
          id="services"
          eyebrow="Capabilities"
          title="Services"
          subtitle="What I can help your team or business build and analyze."
        >
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
              >
                <Card className="h-full hover:-translate-y-1">
                  <div className="w-11 h-11 rounded-xl bg-[#B85627]/10 dark:bg-[#D97742]/12 text-[#B85627] dark:text-[#D97742] flex items-center justify-center mb-4">
                    {s.icon}
                  </div>
                  <h3 className="font-bold text-base text-[#181815] dark:text-[#F4F2ED]">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#615E57] dark:text-[#9E9B93] leading-relaxed">
                    {s.desc}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* =====================================================
            Skills Section
        ===================================================== */}
        <Section
          id="skills"
          eyebrow="Tech Stack"
          title="Skills & Tools"
          subtitle="Technologies I use across full-stack engineering and analytics."
        >
          <div className="grid md:grid-cols-2 gap-6">
            {skills.map((sg) => (
              <Card key={sg.group} className="border-[#B85627]/35 dark:border-[#D97742]/40">
                <h3 className="font-bold text-lg text-[#181815] dark:text-[#F4F2ED]">
                  {sg.group}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {sg.items.map((sk) => (
                    <Chip key={sk} accent={sg.accent}>
                      {sk}
                    </Chip>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </Section>

        {/* =====================================================
            Projects Section
        ===================================================== */}
        <Section
          id="projects"
          eyebrow="Selected Work"
          title="Featured Projects"
          subtitle="End-to-end production apps, backend systems, and data analytics projects."
        >
          <div className="flex flex-wrap gap-2.5 mb-8">
            {[
              ["dotnet", "Full Stack .NET"],
              ["data", "Data Analysis"],
              ["creativa", "Creativa Back-End"],
              ["portfolio", "Portfolio Website"],
            ].map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setProjectCategory(key)}
                className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  projectCategory === key
                    ? "bg-[#181815] text-[#F7F5F0] dark:bg-[#D97742] dark:text-[#0E0E0C] shadow-sm"
                    : "border border-[#E6E2D8] dark:border-[#2A2A24] bg-white dark:bg-[#161613] text-[#45433E] dark:text-[#CFCBC2] hover:border-[#B85627] dark:hover:border-[#D97742]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* 1. Full Stack .NET — Medora */}
          {projectCategory === "dotnet" && (
            <Card className="p-6 sm:p-8 border-[#B85627]/35 dark:border-[#D97742]/40">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#B85627]/12 dark:bg-[#D97742]/15 text-[#9A441C] dark:text-[#E6A37A] px-3 py-1 text-xs font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B85627] dark:bg-[#D97742]" />
                    {medoraProject.badge}
                  </span>
                  <h3 className="mt-3 text-xl sm:text-2xl font-bold text-[#181815] dark:text-[#F4F2ED]">
                    {medoraProject.name}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={medoraProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#B85627] hover:bg-[#9A441C] dark:bg-[#D97742] dark:hover:bg-[#E58B58] text-white dark:text-[#0E0E0C] text-sm font-semibold transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                  <a
                    href={medoraProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#D8D3C8] dark:border-[#2E2E28] bg-[#F7F5F0] dark:bg-[#1C1C18] hover:border-[#B85627] dark:hover:border-[#D97742] text-sm font-semibold transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    GitHub Code
                  </a>
                </div>
              </div>

              <p className="mt-4 text-sm sm:text-base text-[#45433E] dark:text-[#CFCBC2] leading-7">
                {medoraProject.description}
              </p>

              {/* Medora Screenshots Gallery (auto-hides any image not yet added) */}
              {medoraProject.images && medoraProject.images.length > 0 && (
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {medoraProject.images.map((item, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() =>
                        setLightboxImage({
                          src: item.src,
                          alt: item.label,
                        })
                      }
                      className="group relative overflow-hidden rounded-xl border border-[#E6E2D8] dark:border-[#262621] bg-[#F7F5F0] dark:bg-[#10100E] focus:outline-none"
                    >
                      <img
                        src={item.src}
                        alt={item.label}
                        loading="lazy"
                        onError={(e) => {
                          const btn = e.currentTarget.closest("button");
                          if (btn) btn.style.display = "none";
                        }}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                        <ZoomIn className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {/* Key Metrics Strip */}
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {medoraProject.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-[#E6E2D8] dark:border-[#262621] bg-[#F7F5F0] dark:bg-[#10100E] p-4 text-center"
                  >
                    <div className="text-xl sm:text-2xl font-extrabold text-[#B85627] dark:text-[#D97742]">
                      {m.value}
                    </div>
                    <div className="mt-1 text-xs font-medium text-[#615E57] dark:text-[#9E9B93]">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* End-to-End Execution Breakdown */}
              <div className="mt-7 grid md:grid-cols-3 gap-4">
                {medoraProject.phases.map((phase) => (
                  <div
                    key={phase.title}
                    className="rounded-xl border border-[#E6E2D8] dark:border-[#262621] bg-[#FAF8F4] dark:bg-[#11110F] p-4"
                  >
                    <h4 className="font-bold text-sm text-[#181815] dark:text-[#F4F2ED] flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-[#B85627] dark:text-[#D97742] shrink-0" />
                      {phase.title}
                    </h4>
                    <p className="mt-2 text-xs sm:text-sm text-[#615E57] dark:text-[#9E9B93] leading-6">
                      {phase.text}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {medoraProject.stack.map((tech) => (
                  <Chip key={tech} accent>
                    {tech}
                  </Chip>
                ))}
              </div>
            </Card>
          )}

          {/* 2. Data Analysis Projects */}
          {projectCategory === "data" && (
            <div className="grid md:grid-cols-2 gap-6">
              {dataProjects.map((p, i) => (
                <motion.div
                  key={p.name}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Card className="h-full flex flex-col border-[#B85627]/35 dark:border-[#D97742]/40">
                    <div>
                      <span className="inline-flex items-center gap-2 rounded-full bg-[#B85627]/12 dark:bg-[#D97742]/15 text-[#9A441C] dark:text-[#E6A37A] px-3 py-1 text-xs font-semibold">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#B85627] dark:bg-[#D97742]" />
                        {p.badge}
                      </span>
                      <h3 className="mt-3 font-bold text-lg sm:text-xl text-[#181815] dark:text-[#F4F2ED]">
                        {p.name}
                      </h3>
                    </div>

                    <p className="mt-3 text-sm text-[#45433E] dark:text-[#CFCBC2] whitespace-pre-line leading-6">
                      {p.blurb}
                    </p>

                    {p.images && (
                      <div className="mt-4 grid grid-cols-2 gap-2">
                        {p.images.map((imgSrc, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() =>
                              setLightboxImage({
                                src: imgSrc,
                                alt: `${p.name} — Screenshot ${idx + 1}`,
                              })
                            }
                            className="group relative overflow-hidden rounded-xl border border-[#E6E2D8] dark:border-[#262621] focus:outline-none"
                          >
                            <img
                              src={imgSrc}
                              alt={`${p.name} screenshot ${idx + 1}`}
                              loading="lazy"
                              className="w-full h-36 sm:h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <span className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                              <ZoomIn className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                            </span>
                          </button>
                        ))}
                      </div>
                    )}

                    <div className="mt-5 flex flex-wrap gap-2">
                      {p.stack.map((t) => (
                        <Chip key={t} accent>{t}</Chip>
                      ))}
                    </div>

                    <div className="mt-auto pt-5 flex flex-wrap gap-2.5">
                      {p.link && (
                        <a
                          href={p.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#B85627] hover:bg-[#9A441C] dark:bg-[#D97742] dark:hover:bg-[#E58B58] text-white dark:text-[#0E0E0C] text-sm font-semibold transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                          View Project
                        </a>
                      )}
                      {p.video && (
                        <a
                          href={p.video}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#B85627] hover:bg-[#9A441C] dark:bg-[#D97742] dark:hover:bg-[#E58B58] text-white dark:text-[#0E0E0C] text-sm font-semibold transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                          View Video
                        </a>
                      )}
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}

          {/* 3. Creativa Back-End */}
          {projectCategory === "creativa" && (
            <Card className="p-6 sm:p-8 border-[#B85627]/35 dark:border-[#D97742]/40">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#B85627]/12 dark:bg-[#D97742]/15 text-[#9A441C] dark:text-[#E6A37A] px-3 py-1 text-xs font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B85627] dark:bg-[#D97742]" />
                    Creativa Hub Damanhour · Back-End Graduation Project
                  </span>
                  <h3 className="mt-3 text-xl sm:text-2xl font-bold text-[#181815] dark:text-[#F4F2ED]">
                    Creativa_BackEnd Graduation Project
                  </h3>
                </div>

                <a
                  href="https://github.com/Mohamed-saeid2005/Creativa_BackEnd_graduation_project"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#B85627] hover:bg-[#9A441C] dark:bg-[#D97742] dark:hover:bg-[#E58B58] text-white dark:text-[#0E0E0C] text-sm font-semibold transition-colors"
                >
                  <Github className="w-4 h-4" />
                  GitHub Code
                </a>
              </div>

              <p className="mt-4 text-sm sm:text-base text-[#45433E] dark:text-[#CFCBC2] leading-7">
                A backend graduation project for a restaurant order management
                system, including admin authentication, order management, and
                new order creation workflows built using PHP.
              </p>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3">
                {[
                  "/elantably_images/creativa_1.jpg",
                  "/elantably_images/creativa_2.jpg",
                  "/elantably_images/creativa_3.jpg",
                ].map((imgSrc, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() =>
                      setLightboxImage({
                        src: imgSrc,
                        alt: `Creativa Back-End — Screenshot ${idx + 1}`,
                      })
                    }
                    className="group relative overflow-hidden rounded-xl border border-[#E6E2D8] dark:border-[#262621] bg-[#F7F5F0] dark:bg-[#10100E] focus:outline-none"
                  >
                    <img
                      src={imgSrc}
                      alt={`Creativa BackEnd screenshot ${idx + 1}`}
                      loading="lazy"
                      className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                      <ZoomIn className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                <Chip accent>PHP</Chip>
                <Chip accent>Back-End Development</Chip>
                <Chip accent>Restaurant Order Management</Chip>
              </div>
            </Card>
          )}

          {/* 4. Personal Portfolio Website */}
          {projectCategory === "portfolio" && (
            <Card className="p-6 sm:p-8 border-[#B85627]/35 dark:border-[#D97742]/40">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#B85627]/12 dark:bg-[#D97742]/15 text-[#9A441C] dark:text-[#E6A37A] px-3 py-1 text-xs font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B85627] dark:bg-[#D97742]" />
                    React & Tailwind CSS · Live on Vercel
                  </span>
                  <h3 className="mt-3 text-xl sm:text-2xl font-bold text-[#181815] dark:text-[#F4F2ED]">
                    {portfolioProject.name}
                  </h3>
                </div>

                <a
                  href={portfolioGithub}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#B85627] hover:bg-[#9A441C] dark:bg-[#D97742] dark:hover:bg-[#E58B58] text-white dark:text-[#0E0E0C] text-sm font-semibold transition-colors"
                >
                  <Github className="w-4 h-4" />
                  GitHub Code
                </a>
              </div>

              <p className="mt-4 text-sm sm:text-base text-[#45433E] dark:text-[#CFCBC2] leading-7">
                {portfolioProject.description}
              </p>

              <div className="mt-6 grid md:grid-cols-2 gap-4">
                <div className="rounded-xl border border-[#E6E2D8] dark:border-[#262621] bg-[#FAF8F4] dark:bg-[#11110F] p-4">
                  <h4 className="font-bold text-sm text-[#181815] dark:text-[#F4F2ED] flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#B85627] dark:text-[#D97742] shrink-0" />
                    My Role
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm text-[#615E57] dark:text-[#9E9B93] leading-6">
                    {portfolioProject.role}
                  </p>
                </div>

                <div className="rounded-xl border border-[#E6E2D8] dark:border-[#262621] bg-[#FAF8F4] dark:bg-[#11110F] p-4">
                  <h4 className="font-bold text-sm text-[#181815] dark:text-[#F4F2ED] flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#B85627] dark:text-[#D97742] shrink-0" />
                    Key Features
                  </h4>
                  <ul className="mt-2 space-y-1 text-xs sm:text-sm text-[#615E57] dark:text-[#9E9B93] list-disc list-inside leading-6">
                    {portfolioProject.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {portfolioProject.technologies.map((tech) => (
                  <Chip key={tech} accent>{tech}</Chip>
                ))}
              </div>
            </Card>
          )}
        </Section>

        {/* =====================================================
            Certifications Section
        ===================================================== */}
        <Section
          id="certifications"
          eyebrow="Credentials"
          title="Certifications"
          subtitle="Verified training tracks and professional certificates."
        >
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="flex flex-col border-[#B85627]/35 dark:border-[#D97742]/40">
              <div className="w-10 h-10 rounded-xl bg-[#B85627]/12 dark:bg-[#D97742]/15 text-[#B85627] dark:text-[#D97742] flex items-center justify-center mb-4">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg text-[#181815] dark:text-[#F4F2ED]">
                Full-Stack .NET Developer
              </h3>
              <p className="mt-1.5 text-sm text-[#615E57] dark:text-[#9E9B93]">
                Digital Egypt Pioneers Initiative (DEPI) — Round 5
              </p>
              <p className="mt-1 text-xs text-[#7D7970]">
                Graduation Project: Medora Platform
              </p>
              <div className="mt-auto pt-5 flex flex-wrap items-center gap-2.5">
                <Chip accent>Completed</Chip>
              </div>
            </Card>

            <Card className="flex flex-col border-[#B85627]/35 dark:border-[#D97742]/40">
              <div className="w-10 h-10 rounded-xl bg-[#B85627]/12 dark:bg-[#D97742]/15 text-[#B85627] dark:text-[#D97742] flex items-center justify-center mb-4">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg text-[#181815] dark:text-[#F4F2ED]">
                Data Analyst Specialist
              </h3>
              <p className="mt-1.5 text-sm text-[#615E57] dark:text-[#9E9B93]">
                Digital Egypt Pioneers Initiative (DEPI) — Round 3
              </p>
              <p className="mt-1 text-xs text-[#7D7970]">
                June – December 2025
              </p>
              <div className="mt-auto pt-5 flex flex-wrap items-center gap-2.5">
                <Chip accent>Completed</Chip>
                <a
                  href={dataAnalysisCertificate}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#B85627] hover:bg-[#9A441C] dark:bg-[#D97742] dark:hover:bg-[#E58B58] text-white dark:text-[#0E0E0C] text-xs sm:text-sm font-semibold transition-colors"
                >
                  View Certificate
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </Card>

            <Card className="flex flex-col border-[#B85627]/35 dark:border-[#D97742]/40">
              <div className="w-10 h-10 rounded-xl bg-[#B85627]/12 dark:bg-[#D97742]/15 text-[#B85627] dark:text-[#D97742] flex items-center justify-center mb-4">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg text-[#181815] dark:text-[#F4F2ED]">
                Front-End Bootcamp
              </h3>
              <p className="mt-1.5 text-sm text-[#615E57] dark:text-[#9E9B93]">
                Creativa Hub Damanhour
              </p>
              <p className="mt-1 text-xs text-[#7D7970]">
                35 Training Hours · September 15–20, 2026
              </p>
              <div className="mt-auto pt-5 flex flex-wrap items-center gap-2.5">
                <Chip accent>Completed</Chip>
                <a
                  href="https://drive.google.com/file/d/1ZQgWBaL__WCqUKCbRBy79EWxBmHq3YhK/view?usp=drivesdk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#B85627] hover:bg-[#9A441C] dark:bg-[#D97742] dark:hover:bg-[#E58B58] text-white dark:text-[#0E0E0C] text-xs sm:text-sm font-semibold transition-colors"
                >
                  View Certificate
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </Card>
          </div>
        </Section>

        {/* =====================================================
            Contact Section
        ===================================================== */}
        <Section
          id="contact"
          eyebrow="Get in Touch"
          title="Let’s Work Together"
          subtitle="Available for Full-Stack .NET, Data Analysis, and freelance opportunities."
        >
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <Card>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#B85627]/12 dark:bg-[#D97742]/15 text-[#B85627] dark:text-[#D97742] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#7D7970]">Email</p>
                  <a
                    className="mt-0.5 block font-semibold text-sm break-all hover:text-[#B85627] dark:hover:text-[#D97742] transition-colors"
                    href={`mailto:${email}`}
                  >
                    {email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#B85627] dark:text-[#D97742] hover:underline"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy email
                      </>
                    )}
                  </button>
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#B85627]/12 dark:bg-[#D97742]/15 text-[#B85627] dark:text-[#D97742] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#7D7970]">
                    Phone / WhatsApp
                  </p>
                  <a
                    className="mt-0.5 block font-semibold text-sm hover:text-[#B85627] dark:hover:text-[#D97742] transition-colors"
                    href={`tel:${phone}`}
                  >
                    {phone}
                  </a>
                  <a
                    className="mt-1 inline-block text-xs font-semibold text-[#B85627] dark:text-[#D97742] hover:underline"
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Chat on WhatsApp →
                  </a>
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#B85627]/12 dark:bg-[#D97742]/15 text-[#B85627] dark:text-[#D97742] flex items-center justify-center shrink-0">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#7D7970]">LinkedIn</p>
                  <a
                    className="mt-0.5 block font-semibold text-sm hover:text-[#B85627] dark:hover:text-[#D97742] transition-colors"
                    href={linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {name}
                  </a>
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#B85627]/12 dark:bg-[#D97742]/15 text-[#B85627] dark:text-[#D97742] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#7D7970]">Location</p>
                  <p className="mt-0.5 font-semibold text-sm">{location}</p>
                </div>
              </div>
            </Card>
          </div>
        </Section>
      </main>

      {/* =====================================================
          Footer
      ===================================================== */}
      <footer className="border-t border-[#E6E2D8] dark:border-[#22221D] py-6 text-xs text-[#615E57] dark:text-[#9E9B93]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>
            © {new Date().getFullYear()} {name}. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-5">
            {["about", "projects", "certifications", "contact"].map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => scrollToSection(id)}
                className="capitalize hover:text-[#B85627] dark:hover:text-[#D97742] transition-colors"
              >
                {id}
              </button>
            ))}
          </div>
        </div>
      </footer>

      {/* Full-Screen Image Lightbox */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full flex flex-col items-center"
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Close preview"
              className="absolute -top-12 right-0 inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white px-3.5 py-2 text-xs font-semibold transition-colors"
            >
              <X className="w-4 h-4" />
              Close
            </button>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              className="max-h-[82vh] w-auto max-w-full rounded-2xl border border-white/15 shadow-2xl object-contain"
            />
            {lightboxImage.alt && (
              <p className="mt-3 text-xs sm:text-sm text-[#CFCBC2] text-center">
                {lightboxImage.alt}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Floating Back-to-Top Button */}
      {showTopBtn && (
        <button
          type="button"
          onClick={() => scrollToSection("home")}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-[#B85627] hover:bg-[#9A441C] dark:bg-[#D97742] dark:hover:bg-[#E58B58] text-white dark:text-[#0E0E0C] shadow-lg flex items-center justify-center hover:scale-105 transition-transform"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
