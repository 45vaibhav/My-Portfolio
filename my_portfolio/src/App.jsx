
import "./App.css";

const skills = [
  "React", "JavaScript", "HTML", "CSS",
  "Flutter", "Dart", "Firebase", "Python",
  "Pandas", "SQL", "SQLite", "Node.js"
];

const projects = [
  {
    title: "ProServeX",
    category: "Mobile Application",
    description:
      "A service marketplace connecting customers with service professionals, with authentication, dashboards and payment integration.",
    tech: ["Flutter", "Firebase", "Razorpay"],
    link: "https://github.com/YOUR_USERNAME/ProServeX"
  },
  {
    title: "ExcelToDashboard",
    category: "Data Analytics",
    description:
      "A flexible Excel and CSV data processing solution that loads data into SQLite for interactive Metabase dashboards.",
    tech: ["Python", "Pandas", "SQLite", "Metabase"],
    link: "https://github.com/YOUR_USERNAME/ExcelToDashboard"
  },
  {
    title: "Python Automation",
    category: "Automation",
    description:
      "A Python-based automation project that processes structured data and generates useful reports.",
    tech: ["Python", "Pandas", "SQL"],
    link: "https://github.com/YOUR_USERNAME"
  }
];

const services = [
  {
    icon: "🌐",
    title: "Website Development",
    description: "Modern, responsive websites for businesses and startups."
  },
  {
    icon: "📱",
    title: "Mobile App Development",
    description: "Cross-platform mobile applications using Flutter and Firebase."
  },
  {
    icon: "📊",
    title: "Dashboard & Automation",
    description: "Excel automation, data processing and interactive dashboards."
  },
  {
    icon: "🤖",
    title: "Python Development",
    description: "Python scripts and practical business automation solutions."
  }
];

function App() {
  return (
    <div className="portfolio">
      <nav className="navbar">
        <a href="#home" className="logo">VK<span>.</span></a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">Hire Me ↗</a>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="availability">
              <span className="dot"></span>
              Available for freelance work
            </span>

            <p className="eyebrow">HELLO, I'M</p>

            <h1>
              Vaibhav <span>Kapde.</span>
            </h1>

            <h2>Software Developer</h2>

            <p className="hero-description">
              I build modern websites, mobile applications,
              dashboards and automation solutions that help
              businesses grow.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-btn">
                Explore My Work ↗
              </a>
              <a href="#contact" className="secondary-btn">
                Contact Me
              </a>
            </div>

            <div className="social-links">
              <a href="https://github.com/YOUR_USERNAME"
                 target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href="https://linkedin.com/in/YOUR_USERNAME"
                 target="_blank" rel="noreferrer">LinkedIn ↗</a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="code-card">
              <div className="code-top">
                <span></span><span></span><span></span>
                <small>developer.js</small>
              </div>
              <pre>
{`const developer = {
  name: "Vaibhav",
  role: "Software Developer",
  skills: [
    "React",
    "Flutter",
    "Python",
    "Firebase"
  ],
  passion: "Building solutions"
};

developer.build();`}
              </pre>
              <div className="code-footer">
                <span>● Ready to build</span>
                <span>JavaScript</span>
              </div>
            </div>
            <div className="floating-tag">💻 Clean Code</div>
          </div>
        </section>

        <section className="section about" id="about">
          <p className="section-label">GET TO KNOW ME</p>
          <h2>About <span>Me</span></h2>

          <div className="about-card">
            <div className="about-mark">VK</div>
            <div>
              <h3>Turning ideas into digital solutions.</h3>
              <p>
                I'm Vaibhav Kapde, an Artificial Intelligence
                and Data Science student and software developer.
                I enjoy building practical applications,
                responsive websites and data-driven solutions.
                I work with modern technologies to solve
                real-world problems.
              </p>
              <a href="#contact" className="text-link">
                Let's work together ↗
              </a>
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <p className="section-label">MY TECHNOLOGIES</p>
          <h2>Skills & <span>Tools</span></h2>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill" key={skill}>
                <span className="skill-dot"></span>
                {skill}
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="projects">
          <p className="section-label">WHAT I'VE BUILT</p>
          <h2>Featured <span>Projects</span></h2>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.title}>
                <div className="project-number">
                  0{index + 1} / PROJECT
                </div>
                <p className="project-category">{project.category}</p>
                <h3>{project.title}</h3>
                <p className="project-description">
                  {project.description}
                </p>
                <div className="tech-list">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                <a href={project.link}
                   target="_blank" rel="noreferrer"
                   className="project-link">
                  View Project ↗
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="services">
          <p className="section-label">HOW I CAN HELP</p>
          <h2>My <span>Services</span></h2>

          <div className="services-grid">
            {services.map((service) => (
              <div className="service-card" key={service.title}>
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <p className="section-label">HAVE A PROJECT IN MIND?</p>
          <h2>Let's build something <span>great.</span></h2>
          <p>
            Have an idea or need a developer for your project?
            I'd love to hear from you.
          </p>

          <a className="primary-btn"
             href="mailto:YOUR_EMAIL@gmail.com">
            Let's Talk ↗
          </a>
        </section>
      </main>

      <footer>
        <a href="#home" className="logo">VK<span>.</span></a>
        <p>© {new Date().getFullYear()} Vaibhav Kapde. All rights reserved.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;
