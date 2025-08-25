import React from "react";
import "./App.css";
import Experience from "./Experience";
import AwardsComp from "./AwardsComp";

const courseworks = [
  "Higher Mathematics",
  "Physics",
  "General Mathematics",
  "Chemistry",
  "Biology",
  "English",
  "Bangladesh and Global Studies"
];

const experiences = [
  {
    title: "The Knowledgable Society (TKS)",
    role: "Fellow",
    date: "Sep 2025 - Present",
    bullets: [
      "Selected as one of a small cohort of ambitious students to participate in a global innovation program focused on emerging technologies, problem-solving, and exponential thinking."
    ]
  },
  {
    title: "RiseTogether",
    role: "Co-founder and Full-Stack developer",
    date: "March 2025 - Present",
    bullets: [
      "Created <strong>8+</strong> APIs to add filter donations based on user ids using TypeScript & Supabase.",
      "Organized <strong>5+</strong> events to collect and distribute winter clothes and educational materials to <strong>3+</strong> marginalized villages for <strong>100+</strong> students.",
      "Raised <strong>5k</strong> bdt from various NGOs to donate them.",
      "Scaled the user base from <strong>0</strong> to <strong>25</strong> total active users."
    ]
  }
];

const awards = [
  "Queen Commonwealth Essay Competition 2023 - Silver Award",
  "TKS Fellow - Awarded $4500 scholarship to attend TKS 2025-2026 program.",
  "Bright student award 2025 - awarded from Lakers Public School for achieving high score in grade 10’s national board examination (SSC)."
];

const skills = [
  {
    icon: "💻",
    label: "Programming Languages",
    items: ["Python", "JavaScript/TypeScript", "HTML", "CSS"]
  },
  {
    icon: "🤖",
    label: "AI Technologies",
    items: ["Tensorflow", "Sklearn", "Numpy", "Pandas", "LangChain"]
  },
  {
    icon: "🛠️",
    label: "Tools",
    items: ["MS Word", "Excel", "Notion", "Github"]
  },
  {
    icon: "🌐",
    label: "Languages",
    items: ["English", "Chakma", "Bengali", "Hindi", "Urdu"]
  }
];

function About() {
  return (
    <section id="about" className="about-section">
      <h2 className="section-header">About Me</h2>
      <div>
        <h3 className="subsection-header">Bio</h3>
        <p>My name is Saprativ Chakma, and I am a high school student from Bangladesh. I belong to an ethnic minority group called Chakma. I am passionate about artificial intelligence, technology, and using innovation for social good. In my free time, I enjoy watching soccer, listening to music, and exploring new interests. I am always eager to learn, grow, and make a positive impact in my community and beyond.</p>

        <h3 className="subsection-header">Education</h3>
        <div className="edu-row">
          <div>
            <strong style={{fontSize: '1.2em'}}>Lakers Public School and College</strong><br/>
            <em>Secondary School Certificate (Grade 9–10)</em>
          </div>
          <div className="edu-meta">
            <span>Rangamati, CHT</span><br/>
            <span>Graduated: June 2025</span>
          </div>
        </div>
        <div className="edu-details">
          Concentration: <strong>Science</strong><br/>
          GPA: <strong>5.0/5.0</strong><br/>
          <span style={{display: 'inline-block', marginTop: '0.7em'}}>Relevant Courseworks: </span>
          <ul className="coursework-list">
            {courseworks.map((course, idx) => (
              <li key={idx}>{course}</li>
            ))}
          </ul>
        </div>

        <h3 className="subsection-header">Work Experience</h3>
        {experiences.map((exp, idx) => (
          <Experience key={idx} {...exp} />
        ))}

        <h3 className="subsection-header">Skills</h3>
        <div className="skills-section">
          {skills.map((group, idx) => (
            <div className="skills-group" key={idx}>
              <div className="skills-label">{group.icon} <span>{group.label}</span></div>
              <div className="skills-badges">
                {group.items.map((item, i) => (
                  <span className="skill-badge" key={i}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <h3 className="subsection-header">Awards</h3>
        <AwardsComp awards={awards} />

        <h3 className="subsection-header">Projects</h3>
        <p>[Highlight any personal, school, or community projects]</p>

        <h3 className="subsection-header">Extracurriculars</h3>
        <p>[Mention clubs, sports, volunteering, or other activities]</p>
      </div>
    </section>
  );
}

export default About;
