import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight, Github, Linkedin, Mail, Download, ExternalLink,
  Code2, BrainCircuit, Database, Smartphone, Moon, Sun, Menu, X,
  MapPin, Sparkles, Terminal, Layers3, BriefcaseBusiness, Award,
  FileText, Send, GraduationCap, CalendarDays
} from "lucide-react";
import "./styles.css";

const EMAIL = "kartiksinghks2005@gmail.com";
const GITHUB = "https://github.com/kartiksinghks2005-arch";
const LINKEDIN = "https://www.linkedin.com/in/kartik-singh-66a777293";
const RESUME = "/Kartik_Singh_Resume.pdf";

const projects = [
  {
    title: "AI Resume Analyzer",
    category: "AI / NLP",
    image: "/projects/ai-resume.jpg",
    description: "AI-powered resume analysis that compares resumes with job descriptions, calculates ATS-style match insights and highlights skills using NLP and semantic embeddings.",
    stack: ["Python", "NLP", "Sentence Transformers", "Streamlit"],
    github: "https://github.com/kartiksinghks2005-arch/AI_Resume_Analyzerye",
    demo: "https://kartiksinghks2005-arch-ai-resume-analyzer-app-aa594f.streamlit.app/",
    featured: true,
  },
  {
    title: "AI Message Safety Analyzer",
    category: "Machine Learning",
    image: "/projects/spam-safety.jpg",
    description: "A real-time spam detection application that predicts spam probability, highlights suspicious words and supports bulk CSV analysis with visual insights.",
    stack: ["Python", "Scikit-learn", "NLP", "Streamlit"],
    github: "https://github.com/kartiksinghks2005-arch/Spam_detection_App",
    demo: "https://spamdetectionapp-nwnyroictjdzd6axuyy4zr.streamlit.app/",
    featured: true,
  },
  {
    title: "Keeper Notes",
    category: "Full Stack",
    image: "/projects/keeper-notes.jpg",
    description: "A full-stack notes application with authentication, cloud data, search, archive, trash, pinning, reminders, dark mode and responsive UI.",
    stack: ["React", "Tailwind CSS", "Firebase", "Supabase"],
    github: "https://github.com/kartiksinghks2005-arch/Notes_keeper",
    demo: "https://notes-keeper22.netlify.app/",
    featured: true,
  },
  {
    title: "Amazon Clone",
    category: "Frontend",
    image: "/projects/amazon-clone.jpg",
    description: "A responsive Amazon-style homepage built from scratch to practice layout systems, reusable sections, responsive design and polished UI composition.",
    stack: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/kartiksinghks2005-arch/Amazon_clone",
    demo: "https://kartiksinghks2005-arch.github.io/Amazon_clone/",
  },
  {
    title: "Bella Vista Restaurant",
    category: "Frontend",
    image: "/projects/bella-vista.jpg",
    description: "A responsive restaurant website focused on visual hierarchy, clean sections and a polished browsing experience across screen sizes.",
    stack: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/kartiksinghks2005-arch/Bella_vista-Restaurant",
    demo: "https://kartiksinghks2005-arch.github.io/Bella_vista-Restaurant/",
  },
  {
    title: "OmniFood",
    category: "Web Design",
    image: "/projects/omnifood.jpg",
    description: "A responsive food-service landing page with modern sections for meals, features, testimonials, pricing and contact.",
    stack: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/kartiksinghks2005-arch/Omni_food_website",
    demo: "https://kartiksinghks2005-arch.github.io/Omni_food_website/",
  },
];

const skills = [
  { name: "Python", icon: <Code2 size={20} />, level: "Core" },
  { name: "Machine Learning", icon: <BrainCircuit size={20} />, level: "Core" },
  { name: "NLP", icon: <Sparkles size={20} />, level: "AI / ML" },
  { name: "React.js", icon: <Layers3 size={20} />, level: "Frontend" },
  { name: "JavaScript", icon: <Code2 size={20} />, level: "Frontend" },
  { name: "Scikit-learn", icon: <BrainCircuit size={20} />, level: "ML" },
  { name: "Node.js", icon: <Code2 size={20} />, level: "Backend" },
  { name: "REST APIs", icon: <Layers3 size={20} />, level: "Backend" },
  { name: "MySQL", icon: <Database size={20} />, level: "Database" },
  { name: "Pandas / NumPy", icon: <Database size={20} />, level: "Data" },
  { name: "Streamlit", icon: <Terminal size={20} />, level: "Apps" },
  { name: "Git / GitHub", icon: <Github size={20} />, level: "Tools" },
];

const experience = [
  {
    role: "MERN Full Stack Development with Project Virtual Intern",
    company: "AICTE – EduSkills",
    date: "June 2026 – August 2026",
    text: "Built full-stack web applications using MongoDB, React.js and Node.js, with responsive interfaces, REST APIs, CRUD workflows, routing, state management and database integration.",
  },
  {
    role: "MERN Stack Developer Intern",
    company: "Brtech",
    date: "11 June – 25 July 2026",
    text: "Worked on practical MERN stack development and strengthened frontend, backend and project-based web development skills.",
  },
  {
    role: "Content Researcher",
    company: "STBG Academy",
    date: "2025",
    text: "Conducted research on educational and industry-related topics and helped create accurate, structured and reliable content.",
  },
];

const certifications = [
  { title: "AWS Cloud Practitioner Essentials", issuer: "Amazon Web Services (AWS)", date: "July 07, 2026", file: "/certificates/AWS_Cloud_Practitioner_Essentials.pdf" },
  { title: "AWS Academy Graduate – Generative AI Foundations", issuer: "AWS Academy", date: "June 09, 2026", file: "/certificates/AWS_Generative_AI_Foundations.pdf" },
  { title: "Data Analytics Job Simulation", issuer: "Deloitte via Forage", date: "February 11, 2026", file: "/certificates/Deloitte_Data_Analytics.pdf" },
  { title: "GenAI 101: Mastering LLMs", issuer: "LetsUpgrade", date: "November 2025", file: "/certificates/GenAI_101_Mastering_LLMs.pdf" },
  { title: "YUVA AI For All", issuer: "TCS iON / IndiaAI", date: "February 13, 2026", file: "/certificates/YUVA_AI_For_All.pdf" },
];

function App() {
  const [dark, setDark] = useState(true);
  const [menu, setMenu] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("portfolio-theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    const saved = localStorage.getItem("portfolio-theme");
    if (saved) setDark(saved === "dark");
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => entry.isIntersecting && entry.target.classList.add("visible")),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenu(false);

  const [sending, setSending] = useState(false);
  const [formStatus, setFormStatus] = useState("");

  const handleContact = async (e) => {
    e.preventDefault();
    setSending(true);
    setFormStatus("");

    const form = new FormData(e.currentTarget);
    const payload = {
      name: form.get("name"),
      email: form.get("email"),
      message: form.get("message"),
      _subject: `Portfolio contact from ${form.get("name")}`,
      _replyto: form.get("email"),
      _template: "table",
      _captcha: "true"
    };

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json();
      if (!response.ok || result.success === false) throw new Error(result.message || "Unable to send message");

      setSent(true);
      setFormStatus("Message sent successfully. Thanks for reaching out!");
      e.currentTarget.reset();
    } catch (error) {
      setFormStatus("Could not send right now. Please use the email button below instead.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="app">
      <header className="nav">
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-mark">K</span><span>KARTIK_SINGH<span className="accent">.</span></span>
        </a>
        <nav className={`nav-links ${menu ? "open" : ""}`}>
          {[["about","About"],["skills","Skills"],["projects","Projects"],["experience","Experience"],["contact","Contact"]].map(([id,label]) => <a key={id} href={`#${id}`} onClick={closeMenu}>{label}</a>)}
        </nav>
        <div className="nav-actions">
          <button className="icon-btn" onClick={() => setDark(v => !v)} aria-label="Toggle theme">{dark ? <Sun size={18}/> : <Moon size={18}/>}</button>
          <a className="nav-cta" href="#contact">Let's Talk <ArrowUpRight size={16}/></a>
          <button className="menu-btn" onClick={() => setMenu(v => !v)} aria-label="Menu">{menu ? <X size={21}/> : <Menu size={21}/>}</button>
        </div>
      </header>

      <main>
        <section id="home" className="hero section">
          <div className="hero-grid">
            <div className="hero-copy reveal">
              <div className="eyebrow"><span className="status-dot"></span> Available for opportunities</div>
              <h1>Building <span className="gradient-text">intelligent</span><br/>digital experiences.</h1>
              <p className="hero-sub">I'm <strong>Kartik Singh</strong>, a B.Tech AI/ML student passionate about building intelligent, data-driven applications and modern web experiences.</p>
              <div className="hero-actions">
                <a href="#projects" className="primary-btn">View My Work <ArrowUpRight size={18}/></a>
                <a href={RESUME} target="_blank" rel="noreferrer" className="secondary-btn"><FileText size={17}/> View Resume</a>
                <a href={RESUME} download className="icon-action" aria-label="Download Resume"><Download size={17}/></a>
              </div>
              <div className="social-row">
                <a href={GITHUB} target="_blank" rel="noreferrer"><Github size={18}/> GitHub</a>
                <a href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin size={18}/> LinkedIn</a>
              </div>
            </div>

            <div className="hero-visual reveal delay-1">
              <div className="orb orb-one"></div><div className="orb orb-two"></div>
              <div className="profile-frame">
                <div className="profile-glow"></div>
                <img src="/profile.png" alt="Kartik Singh" className="profile-photo" />
                <div className="profile-badge"><span className="status-dot"></span><div><strong>AI/ML & Full Stack</strong><small>Building • Learning • Shipping</small></div></div>
              </div>
              <div className="floating-card float-top"><BrainCircuit size={18}/><span>AI / ML</span></div>
              <div className="floating-card float-bottom"><Code2 size={18}/><span>Full Stack</span></div>
            </div>
          </div>
          <div className="scroll-hint">SCROLL TO EXPLORE <span>↓</span></div>
        </section>

        <section id="about" className="section">
          <div className="section-heading reveal"><span className="section-kicker">01 — ABOUT</span><h2>A developer who likes to <span className="gradient-text">build.</span></h2></div>
          <div className="about-grid">
            <div className="about-main reveal">
              <p className="lead">I’m a B.Tech student specializing in Artificial Intelligence & Machine Learning, with hands-on experience across AI/ML and full-stack development.</p>
              <p>I enjoy turning ideas into practical products — from NLP-powered Streamlit applications to responsive React interfaces. My focus is on learning by building, writing clean code and shipping useful experiences.</p>
              <div className="mini-stats">
                <div><strong>8.29</strong><span>CGPA · calculated</span></div><div><strong>6+</strong><span>Projects</span></div><div><strong>AI + Web</strong><span>Core focus</span></div>
              </div>
            </div>
            <div className="about-terminal reveal delay-1">
              <div className="terminal-title"><Terminal size={16}/> about_kartik.txt</div>
              <div className="terminal-line"><span>$</span> whoami</div><div className="terminal-output">AI/ML & Full Stack Developer</div>
              <div className="terminal-line"><span>$</span> education</div><div className="terminal-output">B.Tech — AI & Machine Learning</div>
              <div className="terminal-line"><span>$</span> location</div><div className="terminal-output">Ghaziabad, India</div>
              <div className="terminal-line"><span>$</span> goal</div><div className="terminal-output">Build. Learn. Ship. Repeat.</div>
            </div>
          </div>
        </section>

        <section id="skills" className="section alt-section">
          <div className="section-heading reveal"><span className="section-kicker">02 — SKILLS</span><h2>Tools I use to turn ideas into <span className="gradient-text">products.</span></h2></div>
          <div className="skills-grid">{skills.map((skill,i)=><div className="skill-card reveal" style={{"--delay":`${i*35}ms`}} key={skill.name}><div className="skill-icon">{skill.icon}</div><div><h3>{skill.name}</h3><span>{skill.level}</span></div></div>)}</div>
        </section>

        <section id="projects" className="section">
          <div className="section-heading heading-row reveal"><div><span className="section-kicker">03 — PROJECTS</span><h2>Things I’ve <span className="gradient-text">built.</span></h2></div><a href={GITHUB} target="_blank" rel="noreferrer" className="text-link">View GitHub <ArrowUpRight size={17}/></a></div>
          <div className="projects-grid">{projects.map((project,i)=><article className={`project-card ${project.featured?"featured":""} reveal`} style={{"--delay":`${i*60}ms`}} key={project.title}>
            <div className="project-top"><span className="project-number">0{i+1}</span><span className="project-category">{project.category}</span></div>
            <div className="project-thumb"><img src={project.image} alt={`${project.title} project preview`} loading="lazy"/><div className="thumb-overlay"><span>Project Preview</span><ExternalLink size={14}/></div></div>
            <h3>{project.title}</h3><p>{project.description}</p>
            <div className="tags">{project.stack.map(t=><span key={t}>{t}</span>)}</div>
            <div className="project-links"><a href={project.github} target="_blank" rel="noreferrer"><Github size={16}/> Code</a><a href={project.demo} target="_blank" rel="noreferrer"><ExternalLink size={16}/> Live Demo</a></div>
          </article>)}</div>
        </section>

        <section id="experience" className="section alt-section">
          <div className="section-heading reveal"><span className="section-kicker">04 — EXPERIENCE</span><h2>Learning through <span className="gradient-text">real work.</span></h2></div>
          <div className="timeline">{experience.map((item,i)=><div className="timeline-item reveal" style={{"--delay":`${i*90}ms`}} key={item.company}>
            <div className="timeline-dot">{i+1}</div><div className="timeline-content"><div className="timeline-meta"><span>{item.date}</span><span>{item.company}</span></div><h3>{item.role}</h3><p>{item.text}</p></div>
          </div>)}</div>

          <div className="education-card reveal">
            <div className="edu-icon"><GraduationCap size={24}/></div><div><span className="section-kicker">EDUCATION</span><h3>B.Tech — Artificial Intelligence & Machine Learning</h3><p>IMS Engineering College, Ghaziabad · AKTU · 2023–2027</p></div><strong className="cgpa">8.29<small>CGPA</small></strong>
          </div>

          <div className="cert-block">
            <div className="reveal"><span className="section-kicker">CERTIFICATIONS</span><h3>Continuous learning.</h3><p className="muted-note">Selected certifications relevant to AI, cloud, GenAI and analytics.</p></div>
            <div className="cert-list">{certifications.map((cert,i)=><div className="cert reveal" style={{"--delay":`${i*60}ms`}} key={cert.title}><Award size={18}/><div><strong>{cert.title}</strong><span>{cert.issuer} · {cert.date}</span></div><a href={cert.file} target="_blank" rel="noreferrer" aria-label={`View ${cert.title}`}><ExternalLink size={15}/></a></div>)}</div>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="contact-card reveal">
            <div className="contact-copy"><span className="section-kicker">05 — CONTACT</span><h2>Let’s build something <span className="gradient-text">useful.</span></h2><p>Looking for internships, entry-level opportunities, collaborations or interesting projects.</p>
              <div className="contact-buttons"><a href={`mailto:${EMAIL}`} className="primary-btn">Send an Email <Mail size={18}/></a><a href={RESUME} target="_blank" rel="noreferrer" className="secondary-btn"><FileText size={17}/> View Resume</a></div>
            </div>
            <form className="contact-form" onSubmit={handleContact}>
              <label>Name<input name="name" required placeholder="Your name"/></label>
              <label>Email<input name="email" type="email" required placeholder="you@example.com"/></label>
              <label>Message<textarea name="message" rows="5" required placeholder="Tell me a little about your idea..."></textarea></label>
              <button className="primary-btn" type="submit" disabled={sending}><Send size={16}/> {sending ? "Sending..." : "Send Message"}</button>
              {formStatus && <small className={`form-note ${sent ? "success" : "error"}`}>{formStatus}</small>}
            </form>
          </div>
          <div className="contact-details reveal"><a href={`mailto:${EMAIL}`}><Mail size={18}/><span>{EMAIL}</span></a><span><MapPin size={18}/>Ghaziabad, India</span><a href={GITHUB} target="_blank" rel="noreferrer"><Github size={18}/><span>github.com/kartiksinghks2005-arch</span></a><a href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin size={18}/><span>linkedin.com/in/kartik-singh-66a777293</span></a></div>
        </section>
      </main>

      <footer className="footer"><span>© {new Date().getFullYear()} Kartik Singh</span><span>Designed & built with React.</span></footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<React.StrictMode><App/></React.StrictMode>);
