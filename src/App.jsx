import './App.css';

function App() {
  return (
    <div className="portfolio">

<nav className="navbar">
  <a href="#" className="logo">M.</a>

  <div className="nav-links">
    <a href="#about">About</a>
    <a href="#skills">Skills</a>
    <a href="#experience">Experience</a>
    <a href="#projects">Projects</a>
    <a href="#contact">Contact</a>
  </div>

  <a href="#contact" className="nav-contact">
    Let's Talk ↗
  </a>
</nav>

      <main className="hero">

        <div className="hero-content">

          <p className="intro-label">
            FRONTEND DEVELOPER
          </p>

          <h1>
            Hello, I'm <br />
            <span>Mounika.</span>
          </h1>

          <p className="hero-description">
            I build thoughtful digital experiences through
            clean code, intuitive interfaces and meaningful
            user interactions.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore my work ↗
            </a>

            <a href="#contact" className="secondary-btn">
              Get in touch
            </a>
          </div>

        </div>

        <div className="hero-note">
          <span className="note-dot"></span>
          2.7 years of JavaScript development experience
        </div>

      </main>

      <section className="about" id="about">

  <div className="about-heading">
    <p className="section-label">01 / ABOUT ME</p>
    <h2>A little about<br />my journey.</h2>
  </div>

  <div className="about-content">

    <p>
      I'm a frontend developer with 2.7 years of
      professional experience in JavaScript-based
      web development.
    </p>

    <p>
      I've worked on web applications for LG and
      Samsung TV platforms, gaining experience
      in frontend development and problem-solving.
    </p>

    <p>
      Currently, I'm strengthening my skills in
      React, building reusable components and
      developing responsive web applications.
    </p>

  </div>

      </section>
      {/* Skills Section */}
<section className="skills" id="skills">
  <div className="skills-heading">
    <p className="section-label">02 / MY SKILLS</p>
    <h2>What I work<br />with.</h2>
  </div>

  <div className="skills-content">
    <div className="skill-group">
      <h3>Frontend Development</h3>
      <div className="skill-list">
        <span>JavaScript</span>
        <span>HTML5</span>
        <span>CSS3</span>
        <span>Responsive Design</span>
      </div>
    </div>

    <div className="skill-group">
      <h3>Currently Learning</h3>
      <div className="skill-list">
        <span>React</span>
        <span>React Hooks</span>
        <span>Component-Based UI</span>
      </div>
    </div>

    <div className="skill-group">
      <h3>Development Tools</h3>
      <div className="skill-list">
        <span>Git</span>
        <span>VS Code</span>
      </div>
    </div>
  </div>
</section>
{/* Experience Section */}
<section className="experience" id="experience">

  <div className="experience-heading">
    <p className="section-label">03 / EXPERIENCE</p>
    <h2>
      Where I've
      <br />
      worked.
    </h2>
  </div>

  <div className="experience-content">

    <div className="experience-card">

      <div className="experience-top">
        <div>
          <h3>Frontend Developer</h3>
          <p className="company-name">
            LG &amp; Samsung TV Applications
          </p>
        </div>

        <span className="experience-duration">
          2.7 Years
        </span>
      </div>

      <p className="experience-description">
        Worked on JavaScript-based web applications
        for LG and Samsung TV platforms, focusing on
        frontend functionality and user interactions.
      </p>

      <ul className="experience-points">
        <li>Developed and maintained frontend functionality using JavaScript and jQuery.</li>
        <li>Debugged and fixed application issues.</li>
        <li>Worked on user interactions and application behaviour.</li>
        <li>Used HTML and CSS for interface development.</li>
      </ul>

    </div>

    <div className="experience-card learning-card">

      <div className="experience-top">
        <div>
          <h3>React Development</h3>
          <p className="company-name">
            Personal Learning &amp; Projects
          </p>
        </div>

        <span className="experience-duration">
          Currently
        </span>
      </div>

      <p className="experience-description">
        Learning and building projects with React,
        focusing on reusable components, React Hooks
        and responsive user interfaces.
      </p>

    </div>

  </div>

</section>
{/* Projects Section */}
<section className="projects" id="projects">

  <div className="projects-heading">
    <p className="section-label">04 / SELECTED WORK</p>
    <h2>Things I've<br />built.</h2>
  </div>

  <div className="projects-grid">

    <div className="project-card">
      <p className="project-number">01 / PERSONAL PROJECT</p>
      <h3>Personal Portfolio</h3>
      <p>
        A responsive portfolio website built to showcase
        my frontend experience, technical skills and projects.
      </p>
      <div className="project-tech">
        <span>React</span>
        <span>JavaScript</span>
        <span>CSS</span>
      </div>
    </div>

    <div className="project-card">
      <p className="project-number">02 / PERSONAL PROJECT</p>
      <h3>Product Listing App</h3>
      <p>
        A product listing interface with reusable cards,
        product information and responsive layouts.
      </p>
      <div className="project-tech">
        <span>React</span>
        <span>JavaScript</span>
        <span>CSS Grid</span>
      </div>
    </div>

    <div className="project-card">
      <p className="project-number">03 / PERSONAL PROJECT</p>
      <h3>Task Management App</h3>
      <p>
        A task management interface to organize tasks
        and track their completion status.
      </p>
      <div className="project-tech">
        <span>React</span>
        <span>React Hooks</span>
        <span>CSS</span>
      </div>
    </div>

  </div>

</section>
{/* Contact Section */}
<section className="contact" id="contact">

  <p className="section-label">05 / GET IN TOUCH</p>

  <h2>
    Let's work
    <br />
    <span>together.</span>
  </h2>

  <p className="contact-description">
    I'm currently open to frontend development opportunities.
    Feel free to reach out if you'd like to connect.
  </p>

  <a
    href="mailto:your-email@gmail.com"
    className="contact-button"
  >
    Send me an email ↗
  </a>
  <a
  href="/Mounika_Resume.pdf"
  download="Mounika_Resume.pdf"
  className="resume-button"
>
  Download Resume ↓
</a>
  <div className="social-links">
  <a
    href="YOUR_LINKEDIN_PROFILE_URL"
    target="_blank"
    rel="noreferrer"
  >
    LinkedIn ↗
  </a>

  <a
    href="YOUR_GITHUB_PROFILE_URL"
    target="_blank"
    rel="noreferrer"
  >
    GitHub ↗
  </a>
</div>

</section>

<footer className="footer">
  <p>© 2026 Mounika. All rights reserved.</p>
  <a href="#top">Back to top ↑</a>
</footer>



    </div>
  );
}

export default App;