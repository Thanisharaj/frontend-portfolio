import "./index.css";

function App() {
  return (
    <>
      {/* NAVBAR */}

      <nav>

        <h1 className="logo">MY PORTFOLIO</h1>

        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

      </nav>

      {/* HERO SECTION */}

      <section className="hero" id="home">

        <div className="hero-text">

          <h3>Hello, I'm</h3>

          <h1>THANISHA JASMINE RAJ</h1>
        
          <h2>Frontend Developer | Web Developer</h2>

          <p>
            I create modern, beautiful and professional websites
            with smooth animations and responsive designs.
          </p>

          <div className="buttons">

            <a
              href="/Thanisha_Resume__F.pdf"
              className="btn btn2"
              target="_blank"
              rel="noreferrer"
            >
              Open Resume
            </a>

          </div>


        </div>

        <div className="hero-panel" aria-label="Profile summary card">

          <div className="profile-card">

            <div className="profile-badge">TJ</div>

            <p className="eyebrow">FrontEnd Developer | Immediate Joiner | Looking for entry level opportunities </p>

            <h3>Creative Frontend Developer</h3>

            <p className="profile-copy">
              Building responsive websites with elegant visuals, smooth interactions,
              and a strong focus on user experience.
            </p>

            <div className="mini-tags">
              <span>React</span>
              <span>UI Design</span>
              <span>Responsive</span>
            </div>

          </div>

        </div>

      </section>

      {/* ABOUT */}

      <section className="about" id="about">

        <h2>About Me</h2>

        <p>
          Detail-oriented and motivated Computer Science student with 
skills in Front-End Development using HTML, CSS, JavaScript, 
and React.js. Passionate about creating responsive and user
friendly web applications with clean UI design.<br></br>Along with web development, I also have an interest in Graphic Designing and enjoy creating creative designs, posters, and digital content with a modern aesthetic.
 Possessing basic knowledge of Python and SQL, along with internship experience in Full Stack Python Development.
 A quick learner with strong communication, teamwork, and problem-solving skills, seeking an opportunity to grow as a Front-End Developer and Creative Designer.
        </p>

      </section>

      {/* SKILLS */}

      <section className="skills" id="skills">

        <h2>Skills</h2>

        <div className="skills-box">

          <span>HTML</span>
          <span>CSS</span>
          <span>Javascript</span>
          <span>React</span>
          <span>Tailwind CSS</span>
          <span>Responsive Web Design</span>

        </div>

      </section>

      {/* PROJECTS */}

      <section className="projects" id="projects">

        <h2>Projects</h2>

        <div className="project-container">

          <div className="card">
            <h3>Personal Portfolio Website</h3>
          <p> Designed and developed a responsive personal portfolio website to
            showcase my skills, projects, resume, and contact information using HTML, CSS, JavaScript, and React.js.</p>
          </div>
          <div className="card">
            <h3>Weather Prediction Using Naive Bayes Algorithm</h3>
            <p>  
              • Developed a machine learning-based weather prediction model using Python and Naive Bayes algorithm.<br></br>  
              • Analyzed datasets and predicted weather conditions with basic data processing techniques.</p>
          </div>

          <div className="card">
            <h3>A Fair Attribute-Based Proxy Re-Encryption Scheme for Data Sharing in Clouds </h3>
            <p> 
              • Developed a secure cloud-based data sharing system with encryption and access control mechanisms.<br></br>  
              • Improved data security and confidentiality using proxy re-encryption techniques in cloud environments.</p>
          </div>

        </div>

      </section>

      {/* CONTACT */}

      <section className="contact" id="contact">

        <h2>Contact Me</h2>

        <p>Email : rajthanisha4@gmail.com</p>

        <p>Phone : +91 79894 65436</p>

      </section>
    </>
  );
}

export default App;