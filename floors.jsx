/* floors.jsx — All floor content sections */

/* ===== DATA ===== */
const RESUME_DATA = {
  name: 'Palak Sahu',
  role: 'Data Scientist',
  phone: '+91-9461459100',
  email: 'palaksahu807@gmail.com',
  github: 'github.com/Palak807',
  linkedin: 'www.linkedin.com/in/palak-sahu-520324207',
  summary: 'Data Scientist with 2+ years of experience building AI systems end-to-end — from domain ontologies and knowledge graphs to voice agents, in-house SDKs, and multi-agent orchestration engines. Comfortable across structured and unstructured data, clinical AI, and production ML. Published researcher (Springer, IEEE).',
  experience: [
  {
    company: 'XCaliber Health',
    role: 'Data Scientist 2',
    location: 'Bengaluru, India',
    period: 'May 2025 – Present',
    bullets: [
    'Built end-to-end voice agent pipeline — speech-to-text, intent recognition, dialogue management, and text-to-speech — integrated into the clinical AI platform.',
    'Developed in-house SDK for rapid prototyping of AI workflows, enabling the team to ship new clinical features 3× faster with standardized tooling.',
    'Designed domain ontologies and entity-relationship schemas for clinical AI platform using SNOMED CT, ICD-10, LOINC, RxNorm.',
    'Built SOPs-to-Knowledge-Graph pipeline converting unstructured clinical SOPs into hierarchical graph representations for graph-based RAG.',
    'Engineered FHIR-compliant semantic data layer mapping OCR-extracted entities to FHIR R4 resource schemas.',
    'Developed Knowledge Hub combining graph-structured clinical ontologies with vector embeddings across text, voice, and audio modalities.',
    'Architected multi-agent orchestration engine (AgentX) with modular prompting, memory, and tool coordination using FSMs and MDPs.',
    'Built observability and evaluation layer using Langfuse, RAGAS, and Promptfoo for production deployment quality.',
    'Built document processing pipeline handling thousands of clinical documents daily with semantic structure preservation.']

  },
  {
    company: 'Thoucentric',
    role: 'Data Scientist (Client-Embedded)',
    location: 'Bengaluru, India',
    period: 'Jan 2024 – April 2025',
    bullets: [
    'Deployed on-site with FMCG and CPG clients, working directly within client data environments to design AI solutions.',
    'Designed demand forecasting system with multi-source heterogeneous data — achieved 90% order fill rate and reduced stockouts to 7%.',
    'Built distributed data enrichment pipeline achieving 50% faster throughput with 200% data volume increase.']

  }],

  projects: [
  { spirit: 'The Scroll Weaver', name: 'SOPs-to-Knowledge-Graph', desc: 'Converts unstructured clinical SOPs into hierarchical graph representations for RAG-powered retrieval.', type: 'scroll', color: '#D4A843', tag: 'Knowledge Graphs' },
  { spirit: 'The Paper Dragon', name: 'Clinical Document Pipeline', desc: 'Processes thousands of clinical documents daily, preserving semantic structure across tables and mixed formats.', type: 'dragon', color: '#C44125', tag: 'Data Engineering' },
  { spirit: 'The Memory Fox', name: 'Knowledge Hub', desc: 'Centralized knowledge base combining graph ontologies with vector embeddings across text, voice, and audio.', type: 'fox', color: '#E8834A', tag: 'AI / ML' },
  { spirit: 'The Conductor', name: 'AgentX Engine', desc: 'Multi-agent orchestration engine with modular prompting, memory, and tool coordination using FSMs and MDPs.', type: 'bird', color: '#D4A843', tag: 'AI Agents' },
  { spirit: 'The Oracle Fish', name: 'Demand Forecasting', desc: 'Forecasting system integrating weather, policy, price indices, and inventory — 90% fill rate, 7% stockout.', type: 'fish', color: '#6BAACC', tag: 'Forecasting' },
  { spirit: 'The River Spirit', name: 'Data Enrichment Pipeline', desc: 'Distributed pipeline achieving 50% faster throughput while handling 200% data volume increase.', type: 'river', color: '#7ABEAA', tag: 'Data Pipelines' },
  { spirit: 'The Healer Crane', name: 'AD-Lite Net', desc: 'Lightweight CNN model for Alzheimer\'s detection from MRI images. Published in Springer.', type: 'crane', color: '#B8739A', tag: 'Deep Learning' }],

  papers: [
  {
    venue: 'Springer · 2025',
    title: 'AD-Lite Net: A Lightweight and Concatenated CNN Model for Alzheimer\'s Detection from MRI Images',
    authors: 'Roy, S., Gupta, A., Tiwari, S., Sahu, P.',
    doi: '10.1007/978-3-031-78198-8_1',
    url: 'https://arxiv.org/abs/2409.08170'
  },
  {
    venue: 'IEEE · 2025',
    title: 'Novel Pooling-Based VGG-Lite for Pneumonia and Covid-19 Detection from Imbalanced Chest X-Ray Datasets',
    authors: 'Roy, S., Suresh, A., Sahu, P., Roy, A., & Gupta, T. R.',
    url: 'https://ieeexplore.ieee.org/document/11034755'
  }],

  skills: {
    'Languages': ['Python', 'Rust', 'SQL', 'R'],
    'Knowledge Graphs': ['KuzuDB', 'Neo4j', 'Ontology Design', 'Medical Coding', 'Entity Modeling'],
    'AI / ML / NLP': ['DSPy', 'LangChain', 'Hugging Face', 'spaCy', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'RAG', 'Vector Embeddings'],
    'Data & Pipelines': ['Pandas', 'NumPy', 'Great Expectations', 'Temporal', 'Kafka', 'Langfuse', 'MongoDB', 'MySQL'],
    'Cloud & Infra': ['AWS Bedrock', 'Lambda', 'EKS', 'GCP', 'Docker', 'Kubernetes', 'Redis', 'CI/CD', 'MLflow']
  },
  education: {
    degree: 'B.Tech, Computer Science & Engineering (Data Science)',
    school: 'NIIT University',
    location: 'Neemrana, Rajasthan',
    period: 'Aug 2020 – Jul 2024',
    cgpa: '9.71 / 10',
    rank: '2nd Rank · Silver Medal',
    scholarship: '100% Scholarship'
  },
  achievements: [
  { title: 'IBM Hack Challenge 2023', sub: 'Winner · IBM · Oct 2023', icon: '⚡' },
  { title: 'Smart India Hackathon', sub: 'National Finalist · Govt. of India · Aug 2022', icon: '🏅' }]

};

/* ===== WELCOME FLOOR ===== */
function WelcomeFloor() {
  return (
    <div className="floor floor--welcome">
      <AmbientEffects floorIndex={0} />
      <div className="floor-inner welcome-content">
        <div className="welcome-sign">
          <div className="jp-label">Portfolio</div>
        </div>
        <h1 className="welcome-name">{RESUME_DATA.name}</h1>
        <p className="welcome-role">{RESUME_DATA.role}</p>
        <p className="welcome-summary">{RESUME_DATA.summary}</p>
        <SmallCat x="calc(50% + 180px)" y="12%" message="Welcome! Look around." />
        <div className="welcome-links">
          <a className="welcome-link" href={`https://${RESUME_DATA.github}`} target="_blank" rel="noopener">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" /></svg>
            GitHub
          </a>
          <a className="welcome-link" href={`https://${RESUME_DATA.linkedin}`} target="_blank" rel="noopener">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z" /></svg>
            LinkedIn
          </a>
          <a className="welcome-link" href={`mailto:${RESUME_DATA.email}`}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M2 2a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V4a2 2 0 00-2-2H2zm0 1h12l-6 4.5L2 3zm-1 1.5l5.5 4.1a1 1 0 001 0L13 4.5V12a1 1 0 01-1 1H2a1 1 0 01-1-1V4.5z" /></svg>
            Email
          </a>
        </div>
      </div>
    </div>);

}

/* ===== EXPERIENCE FLOOR ===== */
function ExperienceFloor() {
  return (
    <div className="floor floor--experience">
      <AmbientEffects floorIndex={1} />
      <div className="floor-inner">
        <div className="floor-header">
          <h2>Experience</h2>
        </div>
        {RESUME_DATA.experience.map((exp, i) =>
        <div className="exp-card" key={i}>
            <div className="exp-card-header">
              <div>
                <div className="exp-company">{exp.company}</div>
                <div className="exp-role">{exp.role}</div>
              </div>
              <div className="exp-meta">
                <div>{exp.period}</div>
                <div>{exp.location}</div>
              </div>
            </div>
            <ul className="exp-bullets">
              {exp.bullets.map((b, j) => <li key={j}>{b}</li>)}
            </ul>
          </div>
        )}
        <SmallCat x="85%" y="10%" flip message="Impressive work!" color="#5D4037" />
      </div>
    </div>);

}

/* ===== PROJECTS FLOOR ===== */
function ProjectsFloor() {
  return (
    <div className="floor floor--projects">
      <AmbientEffects floorIndex={2} />
      <div className="floor-inner">
        <div className="floor-header">
          <h2>Projects</h2>
        </div>
        <div className="projects-grid">
          {RESUME_DATA.projects.map((p, i) =>
          <div className="creature-card" key={i} style={{ '--card-accent': p.color }}>
              <CreatureIcon type={p.type} color={p.color} />
              <div className="creature-spirit">{p.spirit}</div>
              <div className="creature-name">{p.name}</div>
              <div className="creature-desc">{p.desc}</div>
              <span className="creature-tag">{p.tag}</span>
            </div>
          )}
        </div>
        <SmallCat x="10px" y="50%" message="Great builds here!" color="#6B4C3B" />
      </div>
    </div>);

}

/* ===== PAPERS FLOOR ===== */
function PapersFloor() {
  return (
    <div className="floor floor--papers">
      <AmbientEffects floorIndex={3} />
      <div className="floor-inner">
        <div className="floor-header">
          <h2>Publications</h2>
        </div>
        {RESUME_DATA.papers.map((p, i) =>
        <a className="paper-card" key={i} href={p.url} target="_blank" rel="noopener" style={{ textDecoration: 'none', display: 'block' }}>
            <div className="paper-venue">{p.venue}</div>
            <div className="paper-title">{p.title}</div>
            <div className="paper-authors">{p.authors}</div>
            <span className="creature-tag" style={{ marginTop: 14 }}>Read Paper →</span>
          </a>
        )}
        <SmallCat x="80%" y="8%" message="Published research!" color="#4A3020" />
      </div>
    </div>);

}

/* ===== SKILLS FLOOR ===== */
function SkillsFloor() {
  return (
    <div className="floor floor--skills">
      <AmbientEffects floorIndex={4} />
      <div className="floor-inner">
        <div className="floor-header">
          <h2>Skills</h2>
        </div>
        {Object.entries(RESUME_DATA.skills).map(([label, tags], i) =>
        <div className="skills-section" key={i}>
            <div className="skills-label">{label}</div>
            <div className="skills-tags">
              {tags.map((t, j) => <span className="skill-tag" key={j}>{t}</span>)}
            </div>
          </div>
        )}
      </div>
    </div>);

}

/* ===== EDUCATION FLOOR ===== */
function EducationFloor() {
  const edu = RESUME_DATA.education;
  return (
    <div className="floor floor--education">
      <AmbientEffects floorIndex={5} />
      <div className="floor-inner">
        <div className="floor-header">
          <h2>Education</h2>
        </div>
        <div className="edu-card">
          <div className="edu-degree">{edu.degree}</div>
          <div className="edu-school">{edu.school}</div>
          <div className="edu-year">{edu.period} · {edu.location}</div>
          <div className="edu-stats">
            <div className="edu-stat">
              <div className="edu-stat-value">{edu.cgpa}</div>
              <div className="edu-stat-label">CGPA</div>
            </div>
            <div className="edu-stat">
              <div className="edu-stat-value">{edu.rank}</div>
              <div className="edu-stat-label">Class Standing</div>
            </div>
            <div className="edu-stat">
              <div className="edu-stat-value">{edu.scholarship}</div>
              <div className="edu-stat-label">Scholarship</div>
            </div>
          </div>
        </div>

        <div className="floor-header" style={{ marginTop: 16 }}>
          <h2>Achievements</h2>
        </div>
        <div className="achievements-grid">
          {RESUME_DATA.achievements.map((a, i) =>
          <div className="achievement-card" key={i}>
              <div className="achievement-icon">{a.icon}</div>
              <div className="achievement-title">{a.title}</div>
              <div className="achievement-sub">{a.sub}</div>
            </div>
          )}
        </div>
        <SmallCat x="75%" y="6%" message="Top of the class!" color="#5D4037" />
      </div>
    </div>);

}

/* ===== CONTACT / ROOFTOP FLOOR ===== */
function ContactFloor() {
  return (
    <div className="floor floor--contact">
      <AmbientEffects floorIndex={6} isContact />
      <div className="floor-inner contact-content">
        <div className="floor-header">
          <h2>Get in Touch</h2>
        </div>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 36, fontSize: '0.95rem', lineHeight: 1.7 }}>
          Thanks for visiting. Let's connect!
        </p>
        <div className="contact-grid">
          <a className="contact-card" href={`mailto:${RESUME_DATA.email}`}>
            <div className="contact-card-icon">✉</div>
            <div className="contact-card-label">Email</div>
            <div className="contact-card-value">{RESUME_DATA.email}</div>
          </a>
          <a className="contact-card" href={`https://${RESUME_DATA.github}`} target="_blank" rel="noopener">
            <div className="contact-card-icon">◈</div>
            <div className="contact-card-label">GitHub</div>
            <div className="contact-card-value">Palak807</div>
          </a>
          <a className="contact-card" href={`https://${RESUME_DATA.linkedin}`} target="_blank" rel="noopener">
            <div className="contact-card-icon">◆</div>
            <div className="contact-card-label">LinkedIn</div>
            <div className="contact-card-value">Palak Sahu</div>
          </a>
          <a className="contact-card" href={`tel:${RESUME_DATA.phone}`}>
            <div className="contact-card-icon">☏</div>
            <div className="contact-card-label">Phone</div>
            <div className="contact-card-value">{RESUME_DATA.phone}</div>
          </a>
        </div>
        <SmallCat x="calc(50% - 16px)" y="72%" message="See you around!" />
      </div>
    </div>);

}

/* Export to window */
Object.assign(window, {
  RESUME_DATA,
  WelcomeFloor,
  ExperienceFloor,
  ProjectsFloor,
  PapersFloor,
  SkillsFloor,
  EducationFloor,
  ContactFloor
});