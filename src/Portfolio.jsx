import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Phone,
  Calendar,
  ArrowRight,
  Database,
  BarChart3,
  PieChart,
  LineChart,
  Linkedin,
  Clipboard,
  Code2,
  Server,
  Globe,
  Layers,
  Menu,
  X,
} from "lucide-react";

/* ---------- UI helpers ---------- */

const Section = ({ id, title, subtitle, children }) => (
  <section id={id} className="scroll-mt-24 py-14 md:py-20">
    <div className="max-w-6xl mx-auto px-4">

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
      >
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
          {title}
        </h2>

        {subtitle && (
          <p className="mt-2 text-muted-foreground">
            {subtitle}
          </p>
        )}
      </motion.div>

      <div className="mt-8">
        {children}
      </div>

    </div>
  </section>
);


const Chip = ({ children }) => (
  <span className="inline-flex items-center rounded-full border px-3 py-1 text-sm leading-5 shadow-sm bg-white/70 dark:bg-zinc-900/60 backdrop-blur">
    {children}
  </span>
);


const Card = ({ children }) => (
  <div className="rounded-2xl border bg-white/70 dark:bg-zinc-900/50 shadow-sm hover:shadow-md transition-shadow p-6">
    {children}
  </div>
);


/* ---------- Page ---------- */

export default function Portfolio() {

  const [projectCategory, setProjectCategory] = useState("data");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const validPages = [
    "home",
    "about",
    "edu-exp",
    "services",
    "skills",
    "projects",
    "certifications",
    "testimonials",
    "contact",
  ];

  const getPageFromHash = () => {
    const hash = window.location.hash.replace("#", "");
    return validPages.includes(hash) ? hash : "home";
  };

  const [page, setPage] = useState(() =>
    typeof window !== "undefined" ? getPageFromHash() : "home"
  );

  useEffect(() => {
    const handleHashChange = () => {
      setPage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const navigateTo = (targetPage) => {
    setMobileMenuOpen(false);

    if (window.location.hash === `#${targetPage}`) {
      setPage(targetPage);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    window.location.hash = targetPage;
  };


  /* ---------- Basic Information ---------- */

  const name = "Mohammed Elsaeid Elantably";

  const title = "Full-stack .NET & Data Analyst";

  const aboutText =
    "Commerce student at Kafr El Sheikh University and a Digital Egypt Pioneers Initiative (DEPI) Fellow. I completed Round 3 of the Data Analysis Specialist Track and am currently pursuing Round 5 of the Full-Stack .NET Track. I also completed Front-End and Back-End Bootcamps at Creativa Damanhour, including Front-End Round 1 (Advanced). My focus is on combining web development and data analysis to build structured applications and support data-driven decision-making.";

  const location = "Kafr Elsheikh, Egypt";

  const email = "m.saeid2690@gmail.com";

  const phone = "01119488149";

  const dob = "Feb 21, 2005";

  const linkedin =
    "https://www.linkedin.com/in/mohamed--elantably";

  const whatsapp =
    "https://wa.me/qr/TF72DTJFP6ZHF1";

  const dataAnalysisCertificate =
    "https://drive.google.com/file/d/1wUWlg3_FfQ-Z1r2JefLAEMBnB9Tn77-N/view?usp=sharing";


  /* ---------- Services ---------- */

  const services = [

    {
      icon: <Clipboard className="w-8 h-8 text-indigo-500" />,
      title: "Data Entry",
      desc:
        "Accurate and efficient data entry, validation, and formatting to ensure high-quality datasets ready for analysis.",
    },

    {
      icon: <Database className="w-8 h-8 text-blue-500" />,
      title: "Data Cleaning & Transformation",
      desc:
        "Ensuring data accuracy and consistency by identifying and correcting errors, handling missing values, and preparing datasets for analysis.",
    },

    {
      icon: <BarChart3 className="w-8 h-8 text-green-500" />,
      title: "Data Analysis & Interpretation",
      desc:
        "Conducting exploratory data analysis, descriptive statistics, and identifying trends, patterns, and anomalies to uncover useful insights.",
    },

    {
      icon: <PieChart className="w-8 h-8 text-purple-500" />,
      title: "Interactive Dashboard Development",
      desc:
        "Designing and building dynamic dashboards using tools such as Power BI and Tableau to support data-driven decision-making.",
    },

    {
      icon: <LineChart className="w-8 h-8 text-orange-500" />,
      title: "Predictive Modeling & Forecasting",
      desc:
        "Developing statistical and machine learning models to predict outcomes, understand trends, and support proactive decision-making.",
    },

    {
      icon: <Database className="w-8 h-8 text-teal-500" />,
      title: "Database Querying & Management",
      desc:
        "Using SQL for efficient data extraction, manipulation, querying, and management from structured datasets.",
    },

    {
      icon: <Code2 className="w-8 h-8 text-cyan-500" />,
      title: "Web Application Development",
      desc:
        "Building structured and responsive web applications using C#, .NET, HTML5, CSS3, and JavaScript.",
    },

    {
      icon: <Server className="w-8 h-8 text-red-500" />,
      title: "ASP.NET Core Web API",
      desc:
        "Developing backend services and RESTful APIs with ASP.NET Core to connect applications with reliable business logic and data services.",
    },

    {
      icon: <Globe className="w-8 h-8 text-emerald-500" />,
      title: "ASP.NET Core MVC",
      desc:
        "Developing web applications using the MVC architecture with structured controllers, models, and views.",
    },

    {
      icon: <Layers className="w-8 h-8 text-violet-500" />,
      title: "Database & SQL Server",
      desc:
        "Designing and working with relational databases using SQL Server for data storage, querying, and application integration.",
    },

  ];


  /* ---------- Skills ---------- */

  const skills = [

    {
      group: "Data Analysis",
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
      items: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "React",
        "Tailwind CSS",
        "Framer Motion",
        "Lucide React",
      ],
    },

    {
      group: "Full-Stack .NET",
      items: [
        "C#",
        ".NET",
        ".NET Core",
        "ASP.NET Core Web API",
        "ASP.NET Core MVC",
        "SQL Server",
        "Git",
        "GitHub",
        "Docker",
        "Unit Testing",
      ],
    },

    {
      group: "Soft Skills",
      items: [
        "Decision Making",
        "Teamwork",
        "Critical Thinking",
        "Curiosity",
        "Problem Solving",
        "Attention to Detail",
      ],
    },

    {
      group: "Languages",
      items: [
        "Arabic – Native",
        "English – Good",
      ],
    },

  ];


  /* ---------- Data Analysis Projects ---------- */

  const dataProjects = [

    {
      name:
        "CRM Database System (BRD + Use Case + SQL DDL)",

      blurb:
        "Designed a complete CRM database with normalization and constraints covering customers, orders, products, and marketing campaigns.",

      link:
        "https://docs.google.com/document/d/1e74jsKxxhnCPd2bRTmtaop6MTOtrk9fKXucbLLtVb7Y/edit?usp=sharing",

      images: [
        "/elantably_images/image 2.png",
        "/elantably_images/image 3.png",
      ],

      stack: [
        "SQL",
        "DDL",
        "ERD/BRD",
      ],
    },


    {
      name:
        "Salary Data Analysis — San Francisco (2011–2014)",

      blurb:
        "Analyzed salary dataset using Python (pandas, matplotlib) to extract pay patterns and job title trends.",

      link:
        "https://colab.research.google.com/drive/1WzWmNY5oud8727f8dAwaYOjZmCL9G6yL?usp=sharing",

      images: [
        "/elantably_images/image 4.png",
        "/elantably_images/image 5.png",
      ],

      stack: [
        "Python",
        "pandas",
        "matplotlib",
      ],
    },


    {
      name:
        "🚢 Titanic Data Analysis & Survival Prediction",

      blurb: `Analyzed the Titanic dataset using Pandas, Matplotlib, and Seaborn to uncover survival patterns.

Key steps:
- Data Cleaning: handled missing values and dropped irrelevant columns.
- Exploratory Data Analysis (EDA): visualized age distribution, survival by gender and class, and correlation heatmaps.
- Feature Engineering: extracted passenger titles from names and created additional useful features.
- Predictive Modeling: built a Random Forest classifier to predict survival and analyzed feature importances.

🔹 Result: The model achieved solid accuracy and highlighted gender, class, and age as the strongest predictors of survival.`,

      video:
        "https://drive.google.com/file/d/1SnXp_FRX8gehLd2l0RCpKTms-zxMtnhD/view?usp=sharing",

      stack: [
        "Python",
        "pandas",
        "matplotlib",
        "seaborn",
        "scikit-learn",
      ],
    },


    {
      name:
        "🎬 IMDb Top 1000 Movies: Exploratory Data Analysis",

      blurb: `An exploratory data analysis project on the IMDb Top 1000 movies dataset using Python.

Key steps:
- Data Cleaning: Handled missing values and removed duplicates using the Pandas library.
- Analysis & Visualization: Created plots (Histogram, Boxplot) to understand the distribution of ratings.
- Used Word Clouds to visualize the most frequent words in movie titles and genres.
- Designed an interactive plot with Plotly to analyze the relationship between ratings and revenue over time.

🔹 Tools Used: Python, Pandas, Matplotlib, Seaborn, Plotly, WordCloud.`,

      video:
        "https://drive.google.com/file/d/1tv8SgmTOkmlZmsZu1Utqf86Py3WZk3WR/view?usp=sharing",

      stack: [
        "Python",
        "pandas",
        "matplotlib",
        "seaborn",
        "plotly",
        "wordcloud",
      ],
    },


    {
      name:
        "📺 Netflix Data Analysis",

      blurb: `Analyzed the Netflix movies and TV shows dataset using Python. Cleaned and processed the data to uncover insights such as content types, top-producing countries, and trends over time.

Key steps:
- Data Cleaning: Handled missing values and removed duplicates.
- Analysis & Visualization: Classified content (Movies vs. TV Shows).
- Analyzed the distribution of content by country and release year.
- Created interactive plots and Word Clouds for titles and genres.

🔹 Tools Used: Python, Pandas, Matplotlib, Seaborn, Plotly, WordCloud.`,

      video:
        "https://drive.google.com/file/d/1j7zn-9Bej_TlBp2gk-w_JE_KaGw90KfA/view?usp=sharing",

      stack: [
        "Python",
        "pandas",
        "matplotlib",
        "seaborn",
        "plotly",
        "wordcloud",
      ],
    },


    /* ---------- Graduation Project ---------- */

    {
      name:
        "🎓 Graduation Project — UK Railway Refund & Delay Analysis",

      blurb: `A team-based end-to-end Business Intelligence project analyzing UK railway journeys, ticket transactions, refund behavior, and operational delays.

The project included data cleaning, ETL, data modeling, and Power BI visualization to uncover refund patterns, identify loss-making routes, and evaluate operational performance.

🔹 Project Type: Team Project.
🔹 Tools: Power BI, Data Modeling, ETL, Data Cleaning, CSV.`,

      link:
        "https://github.com/Mohamed-saeid2005/DEPI_Dashboard_Graduation_Project",

      images: [
        "https://github.com/user-attachments/assets/cad4a208-7ec2-48f7-8917-e0d60f25a25d",
        "https://github.com/user-attachments/assets/d46466a4-0547-45e6-937d-29fe9f37cf58",
        "https://github.com/user-attachments/assets/599c6955-198a-45cd-9b74-ba64378d955c",
        "https://github.com/user-attachments/assets/5d891539-9d47-472f-abd2-cd2e9730a43d",
      ],

      stack: [
        "Power BI",
        "Data Modeling",
        "ETL",
        "Data Cleaning",
        "CSV",
      ],
    },

  ];


  /* ---------- Full Stack .NET Projects ---------- */

  const dotnetProjects = [];


  /* ---------- Personal Portfolio Project ---------- */

  const portfolioGithub = "https://github.com/Mohamed-saeid2005/portofolio";

  const portfolioProject = {
    name: "Personal Portfolio Website",
    description:
      "Designed and developed a responsive personal portfolio website to showcase my professional profile, technical skills, services, certifications, and data analysis projects. The website integrates interactive UI components, project galleries, external project links, video presentations, CV download, and direct contact options.",
    role:
      "Designed and developed the website from scratch, structured the content into reusable components, implemented responsive layouts and interactive animations, and integrated external assets and links.",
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
      "Responsive and modern interface",
      "Reusable React components",
      "Smooth animations and interactive UI",
      "Projects with images and video links",
      "CV download and LinkedIn integration",
      "WhatsApp and email contact options",
      "Certifications section with direct certificate access",
      "Hosted online using Vercel",
    ],
    result:
      "A professional, responsive portfolio website that provides a clear and interactive presentation of my technical background, projects, and services.",
  };


  /* ---------- Creativa BackEnd Project ---------- */

  const creativaProject = {
    name: "Creativa_BackEnd Graduation Project",
    description:
      "A backend graduation project for a restaurant orders management system, including admin authentication, order management, and order creation workflows. The project is implemented using PHP.",
    images: [
      "/elantably_images/creativa_1.jpg",
      "/elantably_images/creativa_2.jpg",
      "/elantably_images/creativa_3.jpg",
    ],
    github:
      "https://github.com/Mohamed-saeid2005/Creativa_BackEnd_graduation_project",
  };

  /* ---------- Visible Projects ---------- */

  const visibleProjects =
    projectCategory === "data"
      ? dataProjects
      : dotnetProjects;

  return (

    <div className="min-h-screen flex flex-col bg-gradient-to-b from-zinc-50 to-white dark:from-zinc-950 dark:to-black text-zinc-900 dark:text-zinc-100">

      {/* =====================================================
          Navbar
      ===================================================== */}

      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-zinc-900/40 border-b">

        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">

          <button
            type="button"
            onClick={() => navigateTo("home")}
            className="font-semibold tracking-tight"
          >
            Elantably
          </button>

          <nav className="hidden md:flex gap-6 text-sm items-center">
            {[
              ["About", "about"],
              ["Education & Experience", "edu-exp"],
              ["Services", "services"],
              ["Skills", "skills"],
              ["Projects", "projects"],
              ["Certifications", "certifications"],
              ["Client Feedback", "testimonials"],
              ["Contact", "contact"],
            ].map(([label, targetPage]) => (
              <button
                key={targetPage}
                type="button"
                onClick={() => navigateTo(targetPage)}
                className={`hover:opacity-80 transition-opacity ${
                  page === targetPage ? "font-semibold" : ""
                }`}
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigateTo("contact")}
              className="hidden sm:inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm shadow-sm hover:shadow transition"
            >
              <span>Hire me</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="md:hidden inline-flex items-center justify-center rounded-xl border p-2 shadow-sm hover:shadow transition"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t bg-zinc-950/95 backdrop-blur">
            <nav className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-1">
              {[
                ["Home", "home"],
                ["About", "about"],
                ["Education & Experience", "edu-exp"],
                ["Services", "services"],
                ["Skills", "skills"],
                ["Projects", "projects"],
                ["Certifications", "certifications"],
                ["Client Feedback", "testimonials"],
                ["Contact", "contact"],
              ].map(([label, targetPage]) => (
                <button
                  key={targetPage}
                  type="button"
                  onClick={() => navigateTo(targetPage)}
                  className={`w-full text-left rounded-lg px-3 py-3 text-sm transition-colors hover:bg-white/10 ${
                    page === targetPage ? "font-semibold bg-white/10" : ""
                  }`}
                >
                  {label}
                </button>
              ))}

              <button
                type="button"
                onClick={() => navigateTo("contact")}
                className="sm:hidden mt-2 inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm shadow-sm hover:shadow transition"
              >
                <span>Hire me</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </nav>
          </div>
        )}


      </header>

      <main className="flex-1">

      {page === "home" && (

      <section
        id="home"
        className="relative overflow-hidden"
      >

        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">


          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >

            <h1 className="text-3xl md:text-5xl font-bold leading-tight">
              {name}
            </h1>


            <p className="mt-3 text-xl md:text-2xl font-medium text-muted-foreground">
              {title}
            </p>


            <div className="mt-6 flex flex-wrap gap-3">

              <Chip>
                <MapPin className="w-4 h-4 mr-2" />
                {location}
              </Chip>


              <Chip>
                <Calendar className="w-4 h-4 mr-2" />
                {dob}
              </Chip>


              <Chip>
                <Mail className="w-4 h-4 mr-2" />
                {email}
              </Chip>


              <Chip>
                <Phone className="w-4 h-4 mr-2" />
                {phone}
              </Chip>

            </div>


            {/* CV + LinkedIn */}

            <div className="mt-8 flex gap-4 flex-wrap">

              <a
                href="/elantably_files/Mohamed-Elantably-Data-Analyst.pdf"
                download
                className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-900 text-white dark:bg-zinc-100 dark:text-black rounded-xl shadow hover:scale-105 transition-transform"
              >

                Download CV

                <ArrowRight className="w-4 h-4" />

              </a>


              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#0A66C2] text-white rounded-xl shadow hover:scale-105 transition-transform"
              >

                <Linkedin className="w-4 h-4" />

                LinkedIn

              </a>

            </div>

          </motion.div>


          {/* Profile Image */}

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >

            <div className="aspect-square rounded-3xl border bg-gradient-to-br from-white to-zinc-100 dark:from-zinc-900 dark:to-black p-2">

              <img
                src="/elantably_images/image 1.png"
                alt="Profile"
                className="w-full h-full object-cover rounded-2xl"
              />

            </div>

          </motion.div>

        </div>

      </section>

      )}

      {page === "about" && (

      <Section
        id="about"
        title="About"
        subtitle="Profile"
      >

        <Card>

          <h3 className="font-semibold text-lg">
            Full-Stack .NET Developer | Data Analyst | DEPI Fellow
          </h3>


          <p className="mt-3 text-sm md:text-base text-muted-foreground leading-7">
            {aboutText}
          </p>


          <div className="mt-5 flex flex-wrap gap-2">

            {[
              "C#",
              ".NET Core",
              "Web API",
              "MVC",
              "SQL Server",
              "JavaScript",
              "HTML5",
              "CSS3",
              "Excel",
              "Data Visualization",
            ].map((skill) => (

              <Chip key={skill}>
                {skill}
              </Chip>

            ))}

          </div>

        </Card>

      </Section>

      )}

      {page === "edu-exp" && (

        <Section
          id="edu-exp"
          title="Education & Experience"
        >

          <Card>

            <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x dark:divide-zinc-700">

              <div className="pb-6 md:pb-0 md:pr-8">
                <h3 className="font-semibold text-lg">🎓 Education</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-7">
                  Bachelor of Commerce – Business Administration
                  <br />
                  Kafr El Sheikh University, Egypt
                  <br />
                  2023 – 2027
                  <br />
                  Expected Graduation: 2027
                  <br />
                  GPA: Good
                </p>
              </div>

              <div className="pt-6 md:pt-0 md:pl-8">
                <h3 className="font-semibold text-lg">💼 Experience</h3>

                <div className="mt-3 text-sm text-muted-foreground space-y-5 leading-7">
                  <div>
                    <p className="font-medium text-zinc-900 dark:text-zinc-100">
                      Digital Egypt Pioneers Initiative (DEPI)
                    </p>
                    <p>Round 3 – Data Analysis Specialist · Completed</p>
                    <ul className="mt-2 space-y-2 list-disc list-inside">
                      <li>Gained hands-on experience in data cleaning, exploratory data analysis, data visualization, and business intelligence.</li>
                      <li>Collected, cleaned, and analyzed real-world datasets using Power BI and Excel.</li>
                      <li>Built and delivered interactive dashboards to support data-driven decision making.</li>
                      <li>Collaborated in solving 20+ practical data challenges through team-based problem solving.</li>
                      <li>Strengthened decision-making, teamwork, and attention to detail through remote collaborative work.</li>
                    </ul>
                  </div>

                  <div className="border-t pt-5 dark:border-zinc-700">
                    <p className="font-medium text-zinc-900 dark:text-zinc-100">
                      Creativa Damanhour Bootcamps · Completed
                    </p>
                    <ul className="mt-2 space-y-2 list-disc list-inside">
                      <li>Completed Front-End Bootcamps – Round 1 and Advanced.</li>
                      <li>Completed the Front-end Bootcamp at Creativa Hub Damanhour, totaling 35 training hours from September 15 to 20, 2026.</li>
                      <li>Completed the Back-End Bootcamp with practical web development training.</li>
                    </ul>
                  </div>

                  <div className="border-t pt-5 dark:border-zinc-700">
                    <p className="font-medium text-zinc-900 dark:text-zinc-100">
                      Round 5 – Full-Stack .NET Track · Current
                    </p>
                    <ul className="mt-2 space-y-2 list-disc list-inside">
                      <li>Currently participating in the Full-Stack .NET Track and developing practical software development skills.</li>
                      <li>Building skills in C#, .NET, ASP.NET Core Web API, ASP.NET Core MVC, SQL Server, and modern web technologies.</li>
                    </ul>
                  </div>
                </div>
              </div>

            </div>

          </Card>

        </Section>

      )}

      {page === "services" && (

      <Section
        id="services"
        title="Services"
        subtitle="What I can help with"
      >

        <div className="grid md:grid-cols-3 gap-6">

          {services.map((s, i) => (

            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: i * 0.05,
              }}
            >

              <Card>

                <div className="flex flex-col items-center text-center transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl">

                  <div className="mb-4">
                    {s.icon}
                  </div>


                  <h3 className="font-semibold text-lg">
                    {s.title}
                  </h3>


                  <p className="mt-2 text-sm text-muted-foreground">
                    {s.desc}
                  </p>

                </div>

              </Card>

            </motion.div>

          ))}

        </div>

      </Section>

      )}

      {page === "skills" && (

      <Section
        id="skills"
        title="Skills"
      >

        <div className="grid md:grid-cols-2 gap-6">

          {skills.map((sg, idx) => (

            <Card key={idx}>

              <h3 className="font-semibold text-lg">
                {sg.group}
              </h3>


              <div className="mt-4 flex flex-wrap gap-2">

                {sg.items.map((sk) => (

                  <Chip key={sk}>
                    {sk}
                  </Chip>

                ))}

              </div>

            </Card>

          ))}

        </div>

      </Section>

      )}

      {page === "projects" && (

      <Section
        id="projects"
        title="Projects"
        subtitle="Selected work and practical projects"
      >


        {/* Project Category Switcher */}

        <div className="flex flex-wrap justify-center gap-3 mb-8">

          <button
            type="button"
            onClick={() => setProjectCategory("data")}
            className={`px-5 py-3 rounded-xl font-medium shadow-sm transition-all ${
              projectCategory === "data"
                ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-black scale-105"
                : "border bg-white/70 dark:bg-zinc-900/50 hover:shadow-md"
            }`}
          >
            Data Analysis Projects
          </button>


          <button
            type="button"
            onClick={() => setProjectCategory("dotnet")}
            className={`px-5 py-3 rounded-xl font-medium shadow-sm transition-all ${
              projectCategory === "dotnet"
                ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-black scale-105"
                : "border bg-white/70 dark:bg-zinc-900/50 hover:shadow-md"
            }`}
          >
            Full Stack .NET Projects
          </button>

          <button
            type="button"
            onClick={() => setProjectCategory("creativa")}
            className={projectCategory === "creativa"
              ? "px-5 py-3 rounded-xl font-medium shadow-sm transition-all bg-zinc-900 text-white dark:bg-zinc-100 dark:text-black scale-105"
              : "px-5 py-3 rounded-xl font-medium shadow-sm transition-all border bg-white/70 dark:bg-zinc-900/50 hover:shadow-md"}
          >
            Creativa_BackEnd
          </button>

          <button
            type="button"
            onClick={() => setProjectCategory("portfolio")}
            className={`px-5 py-3 rounded-xl font-medium shadow-sm transition-all ${
              projectCategory === "portfolio"
                ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-black scale-105"
                : "border bg-white/70 dark:bg-zinc-900/50 hover:shadow-md"
            }`}
          >
            Personal Portfolio Website
          </button>

        </div>


        {/* Data Analysis Projects */}

        {projectCategory === "data" && (

          <div className="grid md:grid-cols-2 gap-6">

            {visibleProjects.map((p, i) => (

              <motion.div
                key={i}
                initial={{
                  opacity: 0,
                  y: 10,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: i * 0.05,
                }}
              >

                <Card>

                  <h3 className="font-semibold">
                    {p.name}
                  </h3>


                  <p className="mt-2 text-sm text-muted-foreground whitespace-pre-line leading-6">
                    {p.blurb}
                  </p>


                  {/* View Project */}

                  {p.link && (

                    <div className="mt-4">

                      <a
                        href={p.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 bg-zinc-900 text-white dark:bg-zinc-100 dark:text-black rounded-xl shadow-md hover:scale-105 transition-transform font-medium"
                      >

                        View Project

                        <ArrowRight className="w-5 h-5" />

                      </a>

                    </div>

                  )}


                  {/* Images */}

                  {p.images && (

                    <div className="mt-4 grid grid-cols-2 gap-2">

                      {p.images.map((src, idx) => (

                        <img
                          key={idx}
                          src={src}
                          alt={`${p.name} screenshot ${idx + 1}`}
                          className="w-full h-40 md:h-44 object-cover rounded-lg border"
                        />

                      ))}

                    </div>

                  )}


                  {/* Video Link */}

                  {p.video && (

                    <div className="mt-5">

                      <a
                        href={p.video}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 bg-zinc-900 text-white dark:bg-zinc-100 dark:text-black rounded-xl shadow-md hover:scale-105 transition-transform font-medium"
                      >

                        View Video

                        <ArrowRight className="w-5 h-5" />

                      </a>

                    </div>

                  )}


                  {/* Technology Stack */}

                  <div className="mt-4 flex flex-wrap gap-2">

                    {p.stack.map((t) => (

                      <Chip key={t}>
                        {t}
                      </Chip>

                    ))}

                  </div>

                </Card>

              </motion.div>

            ))}

          </div>

        )}


        {/* Full Stack .NET Projects */}

        {projectCategory === "dotnet" && (

          <Card>

            <div className="text-center py-10">

              <Code2 className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />


              <h3 className="text-xl font-semibold">
                Full Stack .NET Projects
              </h3>


              <p className="mt-2 text-sm text-muted-foreground max-w-lg mx-auto">
                Full Stack .NET projects will be showcased here as they are
                completed, including web applications, APIs, MVC projects,
                and database-driven applications.
              </p>


              <div className="mt-5">

                <Chip>
                  Projects Coming Soon
                </Chip>

              </div>

            </div>

          </Card>

        )}

        {/* Creativa_BackEnd Project */}

        {projectCategory === "creativa" && (

          <Card>

            {/* Project Images */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                "/elantably_images/creativa_1.jpg",
                "/elantably_images/creativa_2.jpg",
                "/elantably_images/creativa_3.jpg",
              ].map((src, idx) => (
                <div
                  key={idx}
                  className="overflow-hidden rounded-xl border bg-zinc-100 dark:bg-zinc-900"
                >
                  <img
                    src={src}
                    alt={`Creativa_BackEnd project screenshot ${idx + 1}`}
                    className="w-full h-56 md:h-48 object-cover"
                  />
                </div>
              ))}
            </div>

            <div className="mt-7">
              <h3 className="text-xl font-semibold">
                Creativa_BackEnd Graduation Project
              </h3>

              <p className="mt-3 text-sm md:text-base text-muted-foreground leading-7">
                A backend graduation project for a restaurant order management system,
                including admin authentication, order management, and new order creation
                workflows. The project was implemented using PHP.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                <Chip>PHP</Chip>
                <Chip>Back-End Development</Chip>
                <Chip>Restaurant Order Management</Chip>
              </div>

              <div className="mt-6">
                <a
                  href="https://github.com/Mohamed-saeid2005/Creativa_BackEnd_graduation_project"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-zinc-900 text-white dark:bg-zinc-100 dark:text-black rounded-xl shadow-md hover:scale-105 transition-transform font-medium"
                >
                  View on GitHub
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>

          </Card>

        )}

        {/* Personal Portfolio Website */}

        {projectCategory === "portfolio" && (

          <Card>
            <h3 className="text-xl font-semibold">{portfolioProject.name}</h3>

            <div className="mt-6 space-y-6">
              <div>
                <h4 className="font-semibold">Project Description</h4>
                <p className="mt-2 text-sm text-muted-foreground leading-7">
                  {portfolioProject.description}
                </p>
              </div>

              <div>
                <h4 className="font-semibold">My Role</h4>
                <p className="mt-2 text-sm text-muted-foreground leading-7">
                  {portfolioProject.role}
                </p>
              </div>

              <div>
                <h4 className="font-semibold">Technologies Used</h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {portfolioProject.technologies.map((technology) => (
                    <Chip key={technology}>{technology}</Chip>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold">Key Features</h4>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground list-disc list-inside leading-6">
                  {portfolioProject.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold">Result</h4>
                <p className="mt-2 text-sm text-muted-foreground leading-7">
                  {portfolioProject.result}
                </p>
              </div>

              {portfolioGithub && (
                <div className="pt-1">
                  <a
                    href={portfolioGithub}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 bg-zinc-900 text-white dark:bg-zinc-100 dark:text-black rounded-xl shadow-md hover:scale-105 transition-transform font-medium"
                  >
                    View on GitHub
                    <ArrowRight className="w-5 h-5" />
                  </a>
                </div>
              )}
            </div>
          </Card>

        )}

      </Section>

      )}

      {page === "certifications" && (

      <Section
        id="certifications"
        title="Certifications"
        subtitle="Professional certifications"
      >

        <div className="grid md:grid-cols-2 gap-6">

        <Card>

          <h3 className="font-semibold text-lg">
            Data Analyst Specialist
          </h3>


          <p className="mt-2 text-sm text-muted-foreground">
            Digital Egypt Pioneers Initiative (DEPI)
          </p>


          <p className="mt-1 text-sm text-muted-foreground">
            June – December 2025
          </p>


          <div className="mt-4 flex flex-wrap gap-3 items-center">

            <Chip>
              Completed
            </Chip>


            <a
              href={dataAnalysisCertificate}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-zinc-900 text-white dark:bg-zinc-100 dark:text-black rounded-xl shadow-md hover:scale-105 transition-transform font-medium"
            >

              View Certificate

              <ArrowRight className="w-5 h-5" />

            </a>

          </div>

        </Card>

        <Card>

          <h3 className="font-semibold text-lg">
            Front-end Bootcamp
          </h3>

          <p className="mt-2 text-sm text-muted-foreground">
            Certificate of Attendance — Creativa Hub Damanhour
          </p>

          <p className="mt-1 text-sm text-muted-foreground">
            35 Training Hours · September 15–20, 2026
          </p>

          <p className="mt-1 text-sm text-muted-foreground">
            Certificate Date: September 20, 2026
          </p>

          <div className="mt-4 flex flex-wrap gap-3 items-center">
            <Chip>
              Completed
            </Chip>

            <a
              href="https://drive.google.com/file/d/1ZQgWBaL__WCqUKCbRBy79EWxBmHq3YhK/view?usp=drivesdk"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-zinc-900 text-white dark:bg-zinc-100 dark:text-black rounded-xl shadow-md hover:scale-105 transition-transform font-medium"
            >
              View Certificate
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>

        </Card>

        </div>

      </Section>

      )}

      {page === "testimonials" && (

      <Section
        id="testimonials"
        title="Client Feedback"
      >

        <div className="grid md:grid-cols-2 gap-6">

          <Card>

            <p className="text-sm text-muted-foreground italic">
              (Empty — future client testimonials will be added here)
            </p>

          </Card>


          <Card>

            <p className="text-sm text-muted-foreground italic">
              (Empty — future client testimonials will be added here)
            </p>

          </Card>

        </div>

      </Section>

      )}

      {page === "contact" && (

      <Section
        id="contact"
        title="Let’s work together"
      >

        <div className="grid md:grid-cols-3 gap-6">


          {/* Email */}

          <Card>

            <div className="flex items-center gap-3">

              <Mail className="w-5 h-5" />

              <div>

                <p className="text-sm text-muted-foreground">
                  Email
                </p>


                <a
                  className="font-medium"
                  href={`mailto:${email}`}
                >
                  {email}
                </a>

              </div>

            </div>

          </Card>


          {/* WhatsApp */}

          <Card>

            <div className="flex items-center gap-3">

              <Phone className="w-5 h-5" />

              <div>

                <p className="text-sm text-muted-foreground">
                  Phone / WhatsApp
                </p>


                <a
                  className="font-medium block"
                  href={`tel:${phone}`}
                >
                  {phone}
                </a>


                <a
                  className="text-blue-600 font-medium"
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chat on WhatsApp
                </a>

              </div>

            </div>

          </Card>


          {/* LinkedIn */}

          <Card>

            <div className="flex items-center gap-3">

              <Linkedin className="w-5 h-5" />

              <div>

                <p className="text-sm text-muted-foreground">
                  LinkedIn
                </p>


                <a
                  className="font-medium"
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {name}
                </a>

              </div>

            </div>

          </Card>


          {/* Location */}

          <Card>

            <div className="flex items-center gap-3">

              <MapPin className="w-5 h-5" />

              <div>

                <p className="text-sm text-muted-foreground">
                  Location
                </p>


                <p className="font-medium">
                  {location}
                </p>

              </div>

            </div>

          </Card>

        </div>

      </Section>

      )}

      </main>

      {/* =====================================================
          Footer
      ===================================================== */}

      {page === "contact" && (
        <footer className="border-t py-3 text-xs text-muted-foreground shrink-0">
          <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-2">
            <p>
              © {new Date().getFullYear()} {name}. All rights reserved.
            </p>

            <div className="flex gap-4">
              <button type="button" onClick={() => navigateTo("about")} className="hover:text-zinc-100 transition-colors">
                About
              </button>
              <button type="button" onClick={() => navigateTo("projects")} className="hover:text-zinc-100 transition-colors">
                Projects
              </button>
              <button type="button" onClick={() => navigateTo("contact")} className="hover:text-zinc-100 transition-colors">
                Contact
              </button>
            </div>
          </div>
        </footer>
      )}

    </div>
  );
}
