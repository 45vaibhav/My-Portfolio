
import { useState } from "react";
import "./App.css";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

const skills = [
  {
    category: "Programming",
    items: ["Java", "Python", "JavaScript", "Dart"],
  },
  {
    category: "Web Development",
    items: ["React.js", "HTML5", "CSS3", "REST APIs", "Django"],
  },
  {
    category: "Mobile Development",
    items: ["Flutter", "Dart", "Firebase"],
  },
  {
    category: "Database & Tools",
    items: ["MySQL", "SQL", "Firestore", "Git", "GitHub", "Docker", "Postman"],
  },
  {
    category: "Data Processing",
    items: ["Pandas", "NumPy", "Data Cleaning", "Data Processing"],
  },
];

const projects = [
  {
    number: "01",
    name: "ProServeX",
    type: "Mobile Application",
    description:
      "A Flutter-based service marketplace connecting customers with skilled service providers. Includes worker registration, service requests, profiles, ratings and admin approval workflows.",
    technologies: ["Flutter", "Dart", "Firebase", "Firestore"],
    status: "Project",
    link: "https://github.com/45vaibhav/Project__ProserveX",
  },
  {
    number: "02",
    name: "Funding Matrix",
    type: "Business Research Platform",
    description:
      "A platform designed to help users explore businesses and analyze business funding opportunities using a Python-based application and data-driven interface.",
    technologies: ["Python", "Streamlit", "SQL"],
    status: "Project",
    link: "https://github.com/45vaibhav",
  },
  {
    number: "03",
    name: "Billing Management",
    type: "Web Application",
    description:
      "A billing management application being developed to manage customer details, product information and billing records through frontend, backend APIs and database integration.",
    technologies: ["React.js", "Node.js", "MySQL"],
    status: "In Development",
    link: "https://github.com/45vaibhav",
  },
];

const services = [
  {
    icon: "01",
    title: "Website Development",
    description:
      "Responsive and modern websites for businesses, professionals and startups.",
  },
  {
    icon: "02",
    title: "Mobile App Development",
    description:
      "Cross-platform mobile applications using Flutter and Firebase.",
  },
  {
    icon: "03",
    title: "Dashboard & Data Solutions",
    description:
      "Data processing, SQL solutions and interactive business dashboards.",
  },
  {
    icon: "04",
    title: "Python Development",
    description:
      "Python scripts, data cleaning and automation for practical workflows.",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio">
      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          VK<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          {["Home", "About", "Skills", "Projects", "Services", "Contact"].map(
            (item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={closeMenu}
              >
                {item}
              </a>
            )
          )}
        </nav>

        <a href="#contact" className="nav-cta">
          Hire Me <span>↗</span>
        </a>
      </header>

      <main>
        {/* HERO */}
        <section className="hero section-container" id="home">
          <div className="hero-content">
            <div className="availability">
              <span className="availability-dot"></span>
              Open to opportunities
            </div>

            <p className="hero-overline">HELLO, I'M</p>

            <h1>
              Vaibhav
              <br />
              <span>Madhav Kapde.</span>
            </h1>

            <h2>Software Developer</h2>

            <p className="hero-description">
              I build useful digital experiences through web development,
              mobile applications and data-driven solutions. I enjoy
              transforming ideas into practical software.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">
                Explore Projects <span>↗</span>
              </a>

              <a href="#contact" className="btn btn-outline">
                Let's Talk
              </a>
            </div>

           

<div className="hero-socials">
  <a
    href="https://github.com/45vaibhav"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="GitHub"
    title="GitHub"
  >
    <FaGithub />
  </a>

  <a
    href="https://www.linkedin.com/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="LinkedIn"
    title="LinkedIn"
  >
    <FaLinkedin />
  </a>

  <a
    href="https://leetcode.com/u/YOUR_LEETCODE_USERNAME/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="LeetCode"
    title="LeetCode"
  >
    <SiLeetcode />
  </a>
</div>


          </div>

          <div className="hero-image-area">
            <div className="photo-glow"></div>

            <div className="profile-frame">
              <img
                src="/profile.jpg"
                alt="Vaibhav Kapde"
                className="profile-photo"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                  e.currentTarget.nextElementSibling.style.display = "grid";
                }}
              />

              <div className="photo-placeholder">VK</div>
            </div>

            <div className="floating-card floating-top">
              <span className="floating-icon">💻</span>
              <div>
                <strong>Developer</strong>
                <small>Building solutions</small>
              </div>
            </div>

            <div className="floating-card floating-bottom">
              <span className="floating-icon">✦</span>
              <div>
                <strong>Problem Solver</strong>
                <small>Always learning</small>
              </div>
            </div>

            <div className="image-caption">
              <span>BASED IN</span>
              <strong>Satara, Maharashtra, India</strong>
            </div>
          </div>
        </section>

        {/* QUICK INTRO */}
        <section className="quick-info">
          <div>
            <strong>2027</strong>
            <span>Graduation</span>
          </div>
          <div>
            <strong>5+</strong>
            <span>Technology Areas</span>
          </div>
          <div>
            <strong>3</strong>
            <span>Featured Projects</span>
          </div>
          <div>
            <strong>∞</strong>
            <span>Learning Mindset</span>
          </div>
        </section>

        {/* ABOUT */}
        <section className="section-container section-block" id="about">
          <div className="section-heading">
            <p className="section-overline">A LITTLE ABOUT ME</p>
            <h2>Building with purpose. <span>Learning every day.</span></h2>
          </div>

          <div className="about-layout">
            <div className="about-symbol">VK<span>.</span></div>

            <div className="about-content">
              <h3>Hi, I'm Vaibhav Kapde.</h3>

              <p>
                I'm a final-year B.Tech Computer Science and Engineering
                student at Karmaveer Bhaurao Patil College of Engineering,
                Satara, Maharashtra.
              </p>

              <p>
                My technical interests include software development,
                web applications, mobile application development,
                Python and database technologies. I enjoy learning
                new tools and applying them to real-world problems.
              </p>

              <div className="about-details">
                <div>
                  <span>EDUCATION</span>
                  <strong>B.Tech – Computer Science & Engineering</strong>
                </div>
                <div>
                  <span>COLLEGE</span>
                  <strong>KBPCOE, Satara</strong>
                </div>
                <div>
                  <span>EXPECTED GRADUATION</span>
                  <strong>2027</strong>
                </div>
              </div>

              <a
                href="/Vaibhav-Kapde-Resume.pdf"
                download
                className="btn btn-outline resume-btn"
              >
                Download Resume ↓
              </a>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="section-container section-block" id="skills">
          <div className="section-heading">
            <p className="section-overline">MY TECH STACK</p>
            <h2>Skills & <span>Technologies</span></h2>
            <p className="section-subtitle">
              Technologies and tools I use to develop software and solve
              problems.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map((group) => (
              <article className="skill-card" key={group.category}>
                <h3>{group.category}</h3>

                <div className="skill-tags">
                  {group.items.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section-container section-block" id="projects">
          <div className="section-heading">
            <p className="section-overline">MY WORK</p>
            <h2>Featured <span>Projects</span></h2>
            <p className="section-subtitle">
              A selection of applications and solutions I've worked on.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span className="project-number">{project.number}</span>
                  <span className="project-status">{project.status}</span>
                </div>

                <p className="project-type">{project.type}</p>
                <h3>{project.name}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-tags">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  Explore Project <span>↗</span>
                </a>
              </article>
            ))}
          </div>
        </section>




        {/* SERVICES */}
        <section className="section-container section-block" id="services">
          <div className="section-heading">
            <p className="section-overline">WHAT I CAN DO</p>
            <h2>Services I <span>Offer</span></h2>
            <p className="section-subtitle">
              Practical development services for businesses and individuals.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                <span className="service-number">{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href="#contact">Discuss a project ↗</a>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact-section" id="contact">
          <p className="section-overline">HAVE AN IDEA?</p>

          <h2>
            Let's create something
            <br />
            <span>meaningful together.</span>
          </h2>

          <p className="contact-description">
            Have a project, business idea or freelance opportunity?
            Feel free to reach out. Let's discuss how I can help.
          </p>

          <div className="contact-buttons">
           
<a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=madhavkapde1976@gmail.com&su=Freelance%20Project%20Inquiry&body=Hello%20Vaibhav%2C%0A%0AI%20am%20interested%20in%20your%20development%20services.%20Please%20share%20more%20details."
  target="_blank"
  rel="noopener noreferrer"
  className="btn btn-primary"
>
  Email Me
</a>


            <a
              className="btn btn-whatsapp"
              href="https://wa.me/917498146954?text=Hi%20Vaibhav,%20I%20want%20to%20discuss%20a%20project."
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp Me ↗
            </a>
          </div>

          <a
            href="mailto:madhavkapde1976@gmail.com"
            className="contact-email"
          >
            madhavkapde1976@gmail.com
          </a>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">
          VK<span>.</span>
        </a>

        <p>Designed & developed by Vaibhav Kapde.</p>

        <div className="footer-links">
          <a href="https://github.com/45vaibhav" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="mailto:madhavkapde1976@gmail.com">Email</a>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
