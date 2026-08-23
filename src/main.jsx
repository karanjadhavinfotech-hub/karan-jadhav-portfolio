import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Code2,
  Database,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Server,
  ShieldCheck,
  Sparkles,
  Sun,
  Terminal,
  X,
  Zap,
} from "lucide-react";
import "./styles.css";

const profile = {
  name: "Karan Jadhav",
  role: "Java Full Stack Developer",
  location: "Pune, Maharashtra, India",
  phone: "+91-7058039478",
  email: "karanjadhav.infotech@gmail.com",
  github: "https://github.com/karanjadhavinfotech-hub",
  linkedin: "https://www.linkedin.com/in/karanjadhav11/",
  resume: "/Karan_Jadhav_Resume.pdf",
  summary:
    "Java Full Stack Developer with hands-on experience in Java, Spring Boot, Hibernate, JDBC, REST APIs, React.js and SQL. I build practical, database-backed applications with a focus on clean APIs, secure workflows and usable interfaces.",
};

const skills = [
  {
    group: "Backend",
    icon: Server,
    items: [
      "Java",
      "Spring Boot",
      "Spring",
      "Spring MVC",
      "Spring Security",
      "Hibernate",
      "JDBC",
      "REST APIs",
    ],
  },
  {
    group: "Frontend",
    icon: Code2,
    items: [
      "React.js",
      "JavaScript",
      "HTML5",
      "CSS3",
      "React Router",
      "Responsive UI",
    ],
  },
  {
    group: "Database",
    icon: Database,
    items: ["MySQL", "PostgreSQL", "Oracle", "SQL", "JPA", "Database Design"],
  },
  {
    group: "Core & Tools",
    icon: Terminal,
    items: [
      "OOP",
      "Data Structures",
      "Collections",
      "Exception Handling",
      "Multithreading",
      "Git",
      "GitHub",
      "Maven",
      "Eclipse",
      "VS Code",
      "Postman",
      "Apache Tomcat",
    ],
  },
  {
    group: "Additional",
    icon: Sparkles,
    items: [
      "Python",
      "OpenCV",
      "FastAPI",
      "Machine Learning",
      "Power BI",
      "Excel",
      "Tableau",
    ],
  },
];

const projects = [
  {
    title: "CareerConnect",
    subtitle: "Smart Job Placement System",
    period: "Jul 2026 — Aug 2026",
    featured: true,
    description:
      "A full-stack job placement platform connecting job seekers, companies and administrators through a structured recruitment workflow.",
    stack: [
      "Spring Boot",
      "Spring Security",
      "React.js",
      "MySQL",
      "JPA / Hibernate",
      "REST API",
    ],
    highlights: [
      "Role-based authentication and authorization for Admin, Company and Job Seeker roles.",
      "RESTful APIs for user management, job posting, job applications and placement operations.",
      "Admin dashboard with management and statistics features.",
      "Entity relationships and CRUD workflows using Spring Data JPA and Hibernate.",
    ],
    github: "https://github.com/karanjadhavinfotech-hub/CareerConnect",
  },
  {
    title: "Event Management System",
    subtitle: "Full Stack Event Platform",
    period: "Jun 2026 — Jul 2026",
    description:
      "A React and Spring Boot application for managing events with date-based views, CRUD workflows and business-oriented event operations.",
    stack: ["Spring Boot", "React.js", "REST API", "MySQL", "JavaScript"],
    highlights: [
      "Create, display, update and delete events.",
      "Upcoming and passed event views based on event dates.",
      "Sorting and business logic for event cost and schedule.",
      "Form validation, routing and reusable React components.",
    ],
    github: "",
  },
  {
    title: "Online Book Store",
    subtitle: "Java Web Application",
    period: "Dec 2024 — Feb 2025",
    description:
      "A Java/JSP bookstore application focused on database-driven book management, CRUD workflows and image handling.",
    stack: ["Java", "JSP", "JDBC", "MySQL", "Apache Tomcat"],
    highlights: [
      "CRUD operations for book records.",
      "PreparedStatement-based MySQL integration.",
      "Dynamic image upload and retrieval.",
      "Deployed as a Java web application on Apache Tomcat.",
    ],
    github: "https://github.com/karanjadhavinfotech-hub/BookXchange-Project",
  },
  {
    title: "DeepFake Video Detection",
    subtitle: "Computer Vision + ML System",
    period: "Jun 2025 — Feb 2026",
    description:
      "A web-based research project that processes uploaded videos and predicts whether they are real or deepfake.",
    stack: ["Python", "OpenCV", "FastAPI", "React.js", "Machine Learning"],
    highlights: [
      "Automated frame extraction and preprocessing with OpenCV.",
      "Face detection pipeline for extracted video frames.",
      "FastAPI backend for processing and prediction APIs.",
      "React interface for upload and result visualization.",
    ],
    github: "",
  },
  {
    title: "Tic Tac Toe",
    subtitle: "React.js Game",
    period: "Aug 2026",
    description:
      "A two-player Tic Tac Toe game built with React.js featuring turn management, cell validation, winner detection and game reset functionality.",
    stack: ["React.js", "JavaScript", "HTML", "CSS"],
    highlights: [
      "Implemented two-player turn management.",
      "Prevents players from selecting an occupied cell.",
      "Implemented automatic winner detection.",
      "Added game reset functionality.",
    ],
    github: "https://github.com/karanjadhavinfotech-hub/Tic-Tac-Toe",
    live: "https://tic-tac-toe-virid-tau-56.vercel.app/",
  },
];

const experience = [
  {
    role: "Java Full Stack Developer Intern",
    company: "QSpiders, Pune",
    period: "Jan 2026 — Present",
    points: [
      "Developed full-stack web modules using Java, Spring Boot, React.js and SQL.",
      "Implemented CRUD functionality using JDBC and Hibernate for database operations.",
      "Developed REST APIs for communication between frontend and backend components.",
      "Built responsive React.js interfaces and integrated them with backend services.",
      "Participated in debugging, testing and optimization of application modules.",
    ],
  },
  {
    role: "Web Development Intern",
    company: "Sumago Infotech, Pune",
    period: "Dec 2024 — Feb 2025",
    points: [
      "Worked on frontend and backend integration for web applications using HTML, CSS, JavaScript, Java and SQL.",
      "Debugged and resolved frontend issues to improve application functionality.",
      "Collaborated with team members during application development and testing.",
    ],
  },
];

const certifications = [
  [
    "Java Full Stack Development Training",
    "QSpiders Pune · 2026",
    "Java, SQL, JDBC, Hibernate, Spring, Spring Boot, HTML, CSS, JavaScript and React",
  ],
  [
    "Data Structures and Algorithms Using Java",
    "Apna College · 2025",
    "Core problem-solving and data-structure fundamentals using Java",
  ],
  [
    "Java Programming Certificate",
    "HackerRank",
    "Java programming fundamentals and problem solving",
  ],
];

const education = {
  degree: "B.E. Information Technology",
  college: "Matoshri College of Engineering, Nashik",
  period: "Nov 2022 — Jun 2026",
  score: "CGPA: 8.13 / 10",
};

function App() {
  const [dark, setDark] = useState(true);
  const [menu, setMenu] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  const stats = useMemo(
    () => [
      ["01", "Java Full Stack", "Spring Boot + React + SQL"],
      ["02", "Secure Apps", "Spring Security & role-based access"],
      ["03", "End-to-End", "API + database + UI"],
    ],
    [],
  );

  const go = (id) => {
    setMenu(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="app">
      <div className="noise" aria-hidden="true" />
      <header className="nav-wrap">
        <nav className="nav container">
          <button
            className="brand"
            onClick={() => go("home")}
            aria-label="Go to home"
          >
            <span className="brand-mark">KJ</span>
            <span>Karan Jadhav</span>
          </button>

          <div className={`nav-links ${menu ? "open" : ""}`}>
            {[
              "about",
              "skills",
              "experience",
              "projects",
              "certifications",
              "contact",
            ].map((id) => (
              <button key={id} onClick={() => go(id)}>
                {id}
              </button>
            ))}
          </div>

          <div className="nav-actions">
            <button
              className="icon-btn"
              onClick={() => setDark(!dark)}
              aria-label="Toggle theme"
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <a
              className="nav-cta"
              href={profile.resume}
              download="Karan_Jadhav_Resume.pdf"
            >
              <Download size={15} /> Resume
            </a>
            <button
              className="icon-btn mobile-menu"
              onClick={() => setMenu(!menu)}
              aria-label="Toggle menu"
            >
              {menu ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </header>

      <main>
        <section id="home" className="hero container">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="pulse"></span> Open to Java Developer
              opportunities
            </div>
            <h1>
              I build <span>secure, useful</span>
              <br />
              full-stack products.
            </h1>
            <p className="hero-text">{profile.summary}</p>

            <div className="hero-actions">
              <button className="primary-btn" onClick={() => go("projects")}>
                Explore my work <ArrowUpRight size={18} />
              </button>
              <a
                className="secondary-btn"
                href={profile.resume}
                download="Karan_Jadhav_Resume.pdf"
              >
                <Download size={17} /> Download Resume
              </a>
            </div>

            <div className="mini-proof">
              <div>
                <strong>8.13</strong>
                <span>B.E. CGPA</span>
              </div>
              <div>
                <strong>2026</strong>
                <span>Graduate</span>
              </div>
              <div>
                <strong>Java</strong>
                <span>Primary stack</span>
              </div>
            </div>
          </div>

          <div className="hero-card">
            <div className="orb orb-one"></div>
            <div className="orb orb-two"></div>
            <div className="terminal-card">
              <div className="terminal-head">
                <span className="dots">
                  <i></i>
                  <i></i>
                  <i></i>
                </span>
                <span>karan@portfolio:~</span>
              </div>
              <div className="terminal-body">
                <p>
                  <b>$</b> whoami
                </p>
                <p className="accent">karan_jadhav</p>
                <p>
                  <b>$</b> stack --primary
                </p>
                <p>Java · Spring Boot · React.js</p>
                <p>Spring Security · MySQL · REST</p>
                <p>
                  <b>$</b> status
                </p>
                <p className="success">open_to_work = true</p>
                <span className="cursor">▋</span>
              </div>
            </div>
            <div className="floating-card fc-one">
              <ShieldCheck size={18} />
              <span>Security-first</span>
            </div>
            <div className="floating-card fc-two">
              <Zap size={18} />
              <span>Full-stack</span>
            </div>
          </div>
        </section>

        <section className="proof-strip">
          <div className="container proof-grid">
            {stats.map(([n, title, text]) => (
              <div className="proof-item" key={n}>
                <span>{n}</span>
                <div>
                  <strong>{title}</strong>
                  <small>{text}</small>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="section container">
          <div className="section-label">01 / ABOUT</div>
          <div className="about-grid">
            <div>
              <h2>
                Not just a stack.
                <br />
                <span>A problem-solving mindset.</span>
              </h2>
            </div>
            <div className="about-copy">
              <p>
                I am a 2026 B.E. Information Technology graduate with a
                practical focus on Java full-stack development.
              </p>
              <p>
                My strongest area is building applications end-to-end: designing
                database-backed APIs with Spring Boot, securing workflows with
                Spring Security, and connecting them to responsive React
                interfaces.
              </p>
              <p>
                I also have experience in analytics and computer vision, giving
                me a broader understanding of data, experimentation and
                application development.
              </p>
              <div className="location">
                <CheckCircle2 size={17} /> {profile.location}
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section section-alt">
          <div className="container">
            <div className="section-label">02 / TOOLKIT</div>
            <div className="section-heading">
              <h2>
                Technologies I <span>work with.</span>
              </h2>
              <p>
                Focused on Java full-stack development with supporting database,
                tooling and data skills.
              </p>
            </div>
            <div className="skills-grid">
              {skills.map(({ group, icon: Icon, items }) => (
                <article className="skill-card" key={group}>
                  <div className="skill-icon">
                    <Icon size={20} />
                  </div>
                  <h3>{group}</h3>
                  <div className="tags">
                    {items.map((x) => (
                      <span key={x}>{x}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="section container">
          <div className="section-label">03 / EXPERIENCE</div>
          <div className="section-heading">
            <h2>
              Where I have <span>learned by building.</span>
            </h2>
          </div>
          <div className="timeline">
            {experience.map((item, index) => (
              <article className="timeline-item" key={item.role + item.company}>
                <div className="timeline-marker">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div className="timeline-content">
                  <div className="timeline-top">
                    <div>
                      <h3>{item.role}</h3>
                      <p>{item.company}</p>
                    </div>
                    <span>{item.period}</span>
                  </div>
                  <ul>
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
          <div className="education-card">
            <div className="skill-icon">
              <GraduationCap size={21} />
            </div>
            <div>
              <span className="muted-label">EDUCATION</span>
              <h3>{education.degree}</h3>
              <p>{education.college}</p>
            </div>
            <div className="education-meta">
              <strong>{education.score}</strong>
              <span>{education.period}</span>
            </div>
          </div>
        </section>

        <section id="projects" className="section section-alt">
          <div className="container">
            <div className="section-label">04 / SELECTED WORK</div>
            <div className="section-heading projects-heading">
              <div>
                <h2>
                  Projects with a <span>purpose.</span>
                </h2>
              </div>
              <p>
                Real applications spanning Java full stack, web development and
                computer vision.
              </p>
            </div>
            <div className="projects-grid">
              {projects.map((project, index) => (
                <article
                  className={`project-card ${project.featured ? "featured" : ""}`}
                  key={project.title}
                >
                  <div className="project-top">
                    <span className="project-number">0{index + 1}</span>
                    <span className="period">{project.period}</span>
                  </div>
                  <div className="project-body">
                    <p className="project-kicker">{project.subtitle}</p>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="tags">
                      {project.stack.map((x) => (
                        <span key={x}>{x}</span>
                      ))}
                    </div>
                  </div>
                  <div className="project-actions">
                    <button
                      className="project-link"
                      onClick={() => setActiveProject(project)}
                    >
                      View highlights <ChevronRight size={17} />
                    </button>

                    {project.live && (
                      <a
                        className="project-github"
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <ExternalLink size={16} /> Live Demo
                      </a>
                    )}

                    {project.github && (
                      <a
                        className="project-github"
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Github size={16} /> GitHub
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="certifications" className="section container">
          <div className="section-label">05 / CERTIFICATIONS</div>
          <div className="section-heading">
            <h2>
              Credentials that <span>support the work.</span>
            </h2>
          </div>
          <div className="cert-grid">
            {certifications.map(([title, issuer, detail]) => (
              <article className="cert-card" key={title}>
                <div className="cert-icon">
                  <CheckCircle2 size={20} />
                </div>
                <div>
                  <span>{issuer}</span>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section container">
          <div className="cta-card">
            <div>
              <span className="section-label">06 / NEXT STEP</span>
              <h2>Looking for a developer who can own the full flow?</h2>
              <p>
                Java, Spring Boot, React, SQL and practical full-stack
                development.
              </p>
            </div>
            <a
              className="primary-btn"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              Connect on LinkedIn <ArrowUpRight size={18} />
            </a>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="container contact-grid">
            <div>
              <div className="section-label">07 / CONTACT</div>
              <h2>
                Let's build something
                <br />
                <span>worth showing.</span>
              </h2>
              <p className="contact-text">
                For job opportunities, collaborations or project discussions,
                contact me directly.
              </p>
            </div>
            <div className="contact-links">
              <a href={`mailto:${profile.email}`} className="contact-link">
                <span className="contact-icon">
                  <Mail size={20} />
                </span>
                <span>
                  <small>EMAIL</small>
                  <strong>{profile.email}</strong>
                </span>
                <ArrowUpRight size={17} />
              </a>
              <a
                href={`tel:${profile.phone.replaceAll("-", "")}`}
                className="contact-link"
              >
                <span className="contact-icon">
                  <Zap size={20} />
                </span>
                <span>
                  <small>PHONE</small>
                  <strong>{profile.phone}</strong>
                </span>
                <ArrowUpRight size={17} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="contact-link"
              >
                <span className="contact-icon">
                  <Linkedin size={20} />
                </span>
                <span>
                  <small>LINKEDIN</small>
                  <strong>Connect with Karan</strong>
                </span>
                <ExternalLink size={17} />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="contact-link"
              >
                <span className="contact-icon">
                  <Github size={20} />
                </span>
                <span>
                  <small>GITHUB</small>
                  <strong>View my repositories</strong>
                </span>
                <ExternalLink size={17} />
              </a>
              <a
                href={profile.resume}
                download="Karan_Jadhav_Resume.pdf"
                className="contact-link"
              >
                <span className="contact-icon">
                  <Download size={20} />
                </span>
                <span>
                  <small>RESUME</small>
                  <strong>Download PDF resume</strong>
                </span>
                <Download size={17} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} Karan Jadhav</span>
          <span>Java Full Stack Developer · Pune</span>
          <button onClick={() => go("home")}>Back to top ↑</button>
        </div>
      </footer>

      {activeProject && (
        <div className="modal-backdrop" onClick={() => setActiveProject(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setActiveProject(null)}
            >
              <X size={20} />
            </button>
            <span className="project-kicker">{activeProject.subtitle}</span>
            <h2>{activeProject.title}</h2>
            <p>{activeProject.description}</p>
            <div className="tags">
              {activeProject.stack.map((x) => (
                <span key={x}>{x}</span>
              ))}
            </div>
            <h4>Key highlights</h4>
            <ul className="modal-list">
              {activeProject.highlights.map((x) => (
                <li key={x}>
                  <CheckCircle2 size={17} />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
