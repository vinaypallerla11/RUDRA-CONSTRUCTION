import React from "react";
import "./App.css";

/*
  =============================================
  PALLERLA MARUTHI - CIVIL ENGINEER WEBSITE
  Location: Bhupalapally & Jammikunta
  License: LIC-XXXX-2024 (Replace)
  =============================================
*/

export default function App() {
  return (
    <div className="app">
      <Header />
      <Hero />
      <Stats />
      <Services />
      <Highlights />
      <Process />
      <Carousel3D />
      <About />
      <Areas />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}

/* ================= HEADER ================= */
function Header() {
  return (
    <header className="header">
      <h1>Rudra Construction</h1>
      <nav>
        <a href="#services">Services</a>
        <a href="#projects">Projects</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}

/* ================= HERO ================= */
function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">
        <h2>Trusted Civil Engineering & Construction Solutions</h2>
        <p>
          Municipal & Gram Panchayat Permissions • 2D/3D Designs • Estimation • Construction • Survey • Vastu
        </p>
        <p className="hero-location">📍 Bhupalapally | Jammikunta</p>
        <button className="primary-btn">Free Site Consultation</button>
      </div>
      <div className="hero-right">
        <img src="https://res.cloudinary.com/ddehbjyiy/image/upload/v1768160390/maruthi_pic_bhbdzb.jpg" alt="Pallerla Maruthi" />
      </div>
    </section>
  );
}

/* ================= STATS ================= */
function Stats() {
  return (
    <section className="stats">
      <Stat number="150+" label="Projects Completed" />
      <Stat number="10+" label="Years Experience" />
      <Stat number="100%" label="Client Satisfaction" />
      <Stat number="50+" label="Permissions Approved" />
    </section>
  );
}

function Stat({ number, label }) {
  return (
    <div className="stat-card">
      <h3>{number}</h3>
      <p>{label}</p>
    </div>
  );
}

/* ================= SERVICES ================= */
function Services() {
  return (
    <section id="services" className="section">
      <h2>Professional Services</h2>
      <div className="grid">
        <Service title="Municipal Permissions" text="End-to-end municipal approval support." />
        <Service title="Gram Panchayat Permissions" text="Village-level approvals & documentation." />
        <Service title="2D Planning" text="Floor plans, layouts, working drawings." />
        <Service title="3D Elevation Design" text="Modern exterior & interior elevation views." />
        <Service title="Structural Design" text="Safe RCC & load-based design." />
        <Service title="Estimation & BOQ" text="Accurate budgeting & quantity take-off." />
        <Service title="Construction Execution" text="Residential & commercial projects." />
        <Service title="Land Survey" text="Plot marking & measurements." />
        <Service title="Vastu Consultation" text="Vastu-compliant house planning." />
      </div>
    </section>
  );
}

function Service({ title, text }) {
  return (
    <div className="service-card">
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

/* ================= HIGHLIGHTS ================= */
function Highlights() {
  return (
    <section className="highlight">
      <h2>Why Choose Pallerla Maruthi</h2>
      <ul>
        <li>✔ Government Norms & Approval Expertise</li>
        <li>✔ Transparent Cost & Quality Materials</li>
        <li>✔ On-Time Completion Commitment</li>
        <li>✔ Strong Local Authority Network</li>
        <li>✔ Modern Design with Structural Safety</li>
      </ul>
    </section>
  );
}

/* ================= PROCESS ================= */
function Process() {
  return (
    <section className="section light">
      <h2>Our Work Process</h2>
      <div className="process">
        <Step step="1" title="Site Visit" desc="Physical site inspection & requirements." />
        <Step step="2" title="Planning" desc="2D/3D drawings & vastu review." />
        <Step step="3" title="Approvals" desc="Municipal / Panchayat permissions." />
        <Step step="4" title="Estimation" desc="Budget & material planning." />
        <Step step="5" title="Execution" desc="Construction & supervision." />
        <Step step="6" title="Handover" desc="Quality check & delivery." />
      </div>
    </section>
  );
}

function Step({ step, title, desc }) {
  return (
    <div className="step">
      <span>{step}</span>
      <h4>{title}</h4>
      <p>{desc}</p>
    </div>
  );
}

/* ================= 3D CAROUSEL ================= */
function Carousel3D() {
  return (
    <section id="projects" className="section">
      <h2>3D Construction Gallery</h2>
      <div className="carousel3d">
        <div className="carousel-track">
          {Array.from({ length: 10 }).map((_, i) => (
            <div className="carousel-item" key={i}>
              <img src={`/projects/project${i + 1}.jpg`} alt={`Project ${i + 1}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= ABOUT ================= */
function About() {
  return (
    <section id="about" className="section light">
      <h2>About Pallerla Maruthi</h2>
      <p>
        Pallerla Maruthi is a licensed and experienced Civil Engineer serving Bhupalapally and
        Jammikunta regions with complete engineering and construction solutions.
      </p>
      <p>
        With strong expertise in government approvals, planning, estimation, and execution,
        every project is handled professionally from concept to completion.
      </p>
      <p><strong>License Number:</strong> LIC-XXXX-2024</p>
    </section>
  );
}

/* ================= AREAS ================= */
function Areas() {
  return (
    <section className="section">
      <h2>Service Areas</h2>
      <p>Bhupalapally • peddapalli • Jammikunta • Nearby Mandals • Rural & Urban Areas</p>
    </section>
  );
}

/* ================= FAQ ================= */
function FAQ() {
  return (
    <section className="section light">
      <h2>Frequently Asked Questions</h2>
      <Faq q="Do you handle permissions?" a="Yes, complete municipal & panchayat approvals." />
      <Faq q="Do you provide 3D designs?" a="Yes, modern 3D elevation & walkthroughs." />
      <Faq q="Do you take turnkey projects?" a="Yes, end-to-end construction." />
    </section>
  );
}

function Faq({ q, a }) {
  return (
    <div className="faq">
      <h4>{q}</h4>
      <p>{a}</p>
    </div>
  );
}

/* ================= CONTACT ================= */
function Contact() {
  return (
    <section id="contact" className="section">
      <h2>Contact Us</h2>
      <form className="contact-form">
        <input placeholder="Name" />
        <input placeholder="Phone" />
        <textarea placeholder="Requirement"></textarea>
        <button className="primary-btn">Submit</button>
      </form>
    </section>
  );
}

/* ================= FOOTER ================= */
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-icons">
        <img src="/icons/building.png" alt="building" />
        <img src="/icons/helmet.png" alt="helmet" />
        <img src="/icons/blueprint.png" alt="blueprint" />
      </div>
      <p>© {new Date().getFullYear()} Pallerla Maruthi – Civil Engineer</p>
      <p>Bhupalapally & Jammikunta</p>
    </footer>
  );
}
