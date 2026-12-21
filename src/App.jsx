import { useEffect, useState } from 'react';
import { Activity, ArrowDown, ArrowRight, ArrowUpRight, BatteryCharging, BookOpen, BriefcaseBusiness, Cpu, Download, Github, GraduationCap, Layers3, Linkedin, Mail, MapPin, ShieldCheck, X } from 'lucide-react';
import './App.css';

const experience = [
    {
      role: "Ingeniero de IA (I+D)",
      company: "CEDETEC · DMCC · Proyecto FIU IA-SEC, USACH",
      period: "Abril 2026 - Actualidad",
      points: [
        "Diseño y despliegue en producción de un asistente conversacional basado en arquitectura RAG distribuida (CEDETEC), integrando microservicios desacoplados de ingesta, recuperación semántica y generación con LLMs locales para el análisis de bases de datos y convocatorias ANID.",
        "Diseño e implementación de flujos de trabajo para la generación de datos sintéticos, incluyendo imágenes y videos orientados a la simulación de escenarios críticos en entornos de cuidado, reduciendo la dependencia de datos sensibles reales.",
        "Desarrollo de pipelines en Python utilizando modelos multimodales para la inspección, clasificación y filtrado automatizado de contenido sintético, evaluando características visuales, contexto espacial y calidad de generación.",
        "Optimización de procesos de inferencia de modelos de Inteligencia Artificial para hardware de recursos limitados, aplicando técnicas de gestión de memoria y optimización de ejecución.",
        "Desarrollo experimental de una cascada de visión en streaming: extracción de características con modelos fundacionales visuales, clasificación temporal causal y verificación semántica con VLM bajo demanda.",
        "Evaluación de datos sintéticos y reales, compromisos entre sensibilidad y falsas alarmas, y exploración de estrategias de inferencia eficiente y minimización de datos visuales en el borde.",
        "Diseño de una línea de investigación para memoria semántica y protección de tuplas de eventos; integración RAG y criptografía poscuántica en estudio."
      ]
    },
    {
      role: "Desarrollador Full-Stack / Analista TI",
      company: "Gestión en Transportes y Maquinarias S.A. (GETRAM)",
      period: "Enero 2025 - Mayo 2026",
      points: [
        "Desarrollo de soluciones internas para procesos comerciales, operativos y administrativos, desde el levantamiento de requerimientos hasta su implementación y despliegue.",
        "Desarrollo de dashboards comerciales y de facturación integrados con ERP Defontana, utilizando React, Node.js y PostgreSQL para consolidación y análisis de información operativa y financiera.",
        "Implementación de procesos ETL desde planillas Excel y fuentes empresariales, centralizando información para reportes e indicadores de gestión.",
        "Participación en la integración entre GLOBAL y Defontana, incluyendo levantamiento de procesos, mapeo de tablas maestras, definición de campos críticos y flujos de sincronización.",
        "Desarrollo de aplicaciones multiplataforma en Flutter para digitalización de procesos de entrega, recepción y control de maquinaria.",
        "Despliegue y administración de servicios en VPS Linux utilizando Docker, Nginx y PM2."
      ]
    }
  ];

const projects = [
    {
      title: "Visión multimodal para el monitoreo de cuidados — FIU IA-SEC",
      category: "Investigación en curso · Computer Vision & Edge AI",
      image: "images/fiu.png",
      desc: "Arquitectura experimental para detectar eventos de riesgo en flujos de video, reducir falsas alertas y representar observaciones mediante información semántica compacta. El objetivo es favorecer la operación local y minimizar la transferencia de imágenes sensibles.",
      problem: "Combinar sensibilidad ante eventos críticos, verificación contextual y baja demanda computacional, evitando asumir que el desempeño sobre datos sintéticos se transfiere directamente al mundo real.",
      built: [
        "Generación, inspección y filtrado de videos sintéticos para escenarios de cuidado y controles negativos.",
        "Extracción de representaciones visuales con C-RADIOv4 y modelado temporal causal mediante LSTM y TCN.",
        "Verificación de eventos candidatos con modelos de visión y lenguaje (VLM) bajo demanda; análisis experimental de falsas alertas y sensibilidad.",
        "Evaluación inicial de generalización sintético-real y optimización de inferencia en recursos limitados.",
        "En desarrollo: descripciones periódicas, memoria semántica y generación de resúmenes con RAG; validación integral en hardware de borde y protección de tuplas heterogéneas."
      ],
      stack: ["Python", "PyTorch", "Computer Vision", "VLM", "LSTM/TCN", "Synthetic Data", "Edge AI"]
    },
    {
      title: "Asistente Conversacional IA I+D (RAG) - CEDETEC",
      category: "AI · RAG & Microservicios",
      image: "images/usach.png",
      desc: "Plataforma conversacional en producción basada en una arquitectura RAG distribuida para la consulta inteligente de bases de datos, resultados e instrumentos de financiamiento de ANID.",
      problem: "Alta dispersión y complejidad documental en las bases concursales e instrumentos de financiamiento de I+D (como proyectos Fondecyt), dificultando la consulta ágil de requisitos de postulación, elegibilidad y patrocinio.",
      built: [
        "Arquitectura RAG distribuida en microservicios desacoplados (Ingesta, Recuperación y Generación) con FastAPI y Docker",
        "Integración de modelos de lenguaje y embeddings locales (Gemma / EmbeddingGemma vía Ollama) con búsqueda vectorial en ChromaDB",
        "Interfaz web interactiva con trazabilidad de extractos de contexto recuperados y explorador de Base de Datos ANID",
        "Evaluación interna del pipeline con métricas de recuperación de contexto y fidelidad de las respuestas sobre infraestructura GPU local"
      ],
      stack: ["Python", "FastAPI", "RAG", "Ollama", "ChromaDB", "LangChain", "Docker"],
      link: "https://iac-id.cedetec.cl/"
    },
    {
      title: "DScience — Plataforma de ciencia de datos",
      category: "Tesis de titulación · 2026",
      image: "images/dscience.png",
      desc: "Tesis de titulación centrada en el diseño e implementación de una plataforma modular de ciencia de datos para investigación colaborativa, con énfasis en reproducibilidad, modularidad y escalabilidad.",
      problem: "Entornos de investigación fragmentados que dificultan la reproducibilidad, experimentación y escalabilidad de los modelos.",
      built: [
        "Arquitectura basada en microservicios integrando Node.js, React y Python",
        "Entornos reproducibles mediante Docker para facilitar el despliegue",
        "Integración de un asistente conversacional basado en el manual de usuario",
        "Persistencia políglota para el almacenamiento y gestión de datos"
      ],
      stack: ["React", "Node.js", "Python", "Docker", "Microservicios"],
      doc: "Tesis_DScience.pdf"
    },
    {
      title: "Gestión Maquinaria GETRAM",
      category: "Mobile & Backend",
      image: "images/getram-mobile.png",
      desc: "Aplicación multiplataforma para la digitalización de procesos de entrega, recepción y control de maquinaria.",
      problem: "Procesos manuales ineficientes que dificultan el seguimiento y control en tiempo real de los equipos arrendados.",
      built: [
        "Aplicaciones multiplataforma en Flutter para control operativo",
        "Soluciones internas para procesos operativos y administrativos",
        "Despliegue y administración de servicios en VPS Linux (Docker, Nginx, PM2)",
        "Automatización de reportes e indicadores de gestión"
      ],
      stack: ["Flutter", "Node.js", "PostgreSQL", "Docker", "Linux"],
    },
    {
      title: "Suite de Gestión & ERP Defontana",
      category: "Web & Enterprise Integration",
      image: "images/erp-backend.png",
      desc: "Desarrollo de dashboards comerciales y de facturación integrados bidireccionalmente con el ERP corporativo Defontana.",
      problem: "Silos de información entre la operación diaria y el sistema contable corporativo.",
      built: [
        "Dashboards en React, Node.js y PostgreSQL para análisis operativo",
        "Implementación de procesos ETL desde planillas Excel",
        "Integración profunda entre sistemas (GLOBAL y Defontana)",
        "Mapeo de tablas maestras y flujos de sincronización"
      ],
      stack: ["React", "Node.js", "PostgreSQL", "REST API", "ERP Defontana"]
    }
  ];

const navigation = [
  ['inicio', 'Perfil'],
  ['investigacion', 'Investigación'],
  ['formacion', 'Formación académica'],
  ['docencia', 'Docencia'],
  ['publicaciones', 'Producción académica'],
  ['proyectos', 'Proyectos'],
  ['experiencia', 'Experiencia']
];

const interests = ['Edge AI', 'Visión computacional', 'Control predictivo', 'Optimización energética', 'Sistemas ciberfísicos', 'Criptografía poscuántica'];

function Tags({ items }) {
  return <div className="tag-list">{items.map(item => <span className="tag" key={item}>{item}</span>)}</div>;
}

function SectionHeading({ id, title, description }) {
  return <div className="section-heading">
    <h2 id={id}>{title}</h2>
    {description && <p>{description}</p>}
  </div>;
}

function ResearchDiagram() {
  return <div className="research-diagram" aria-label="Marco de investigación propuesto: coordinar energía, control y cómputo en lazo cerrado">
    <div className="diagram-loop"><Activity size={15} aria-hidden="true" /> Realimentación y optimización</div>
    <div className="diagram-flow">
      <div className="diagram-node"><BatteryCharging aria-hidden="true"/><strong>Energía</strong><small>Almacenamiento</small></div>
      <ArrowRight className="diagram-arrow" aria-hidden="true" size={18}/>
      <div className="diagram-node"><Activity aria-hidden="true"/><strong>Control</strong><small>Predictivo</small></div>
      <ArrowRight className="diagram-arrow" aria-hidden="true" size={18}/>
      <div className="diagram-node"><Cpu aria-hidden="true"/><strong>Cómputo</strong><small>Edge AI</small></div>
    </div>
    <p>Coordinación energía–cómputo en sistemas autónomos.</p>
  </div>;
}

function ProjectCard({ project, onPreview }) {
  const logo = project.image.endsWith('fiu.png') || project.image.endsWith('usach.png');
  return <article className="project-card">
    <button className={'project-image' + (logo ? ' logo-image' : '')} onClick={() => onPreview({ src: project.image, title: project.title })} type="button" aria-label={'Ampliar imagen: ' + project.title}>
      <img src={project.image} alt={project.title} loading="lazy"/>
      <span className="expand-image"><ArrowUpRight size={16} aria-hidden="true"/></span>
    </button>
    <div className="project-content">
      <p className="eyebrow">{project.category}</p>
      <h3>{project.title}</h3>
      <p>{project.desc}</p>
      <details>
        <summary>Detalles y contribuciones</summary>
        <p className="project-problem">{project.problem}</p>
        <ul className="detail-list">{project.built.map(item => <li key={item}>{item}</li>)}</ul>
      </details>
      <Tags items={project.stack}/>
      <div className="project-links">
        {project.link && <a href={project.link} target="_blank" rel="noreferrer">Ver proyecto <ArrowUpRight size={15}/></a>}
        {project.doc && <a href={project.doc} download>Descargar tesis <Download size={15}/></a>}
      </div>
    </div>
  </article>;
}

export default function Portfolio() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [active, setActive] = useState('inicio');

  useEffect(() => {
    if (!selectedImage) return;
    const closeOnEscape = event => { if (event.key === 'Escape') setSelectedImage(null); };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [selectedImage]);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      const current = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (current) setActive(current.target.id);
    }, { rootMargin: '-12% 0px -64% 0px', threshold: 0 });
    navigation.forEach(([id]) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="portfolio-shell">
      <a className="skip-link" href="#inicio">Ir al contenido</a>
      <aside className="profile-sidebar" aria-label="Perfil y navegación">
        <div className="sidebar-top">
          <a className="brand" href="#inicio" aria-label="Vicente Santos Varas, inicio"><span className="brand-mark">VS</span><span>Vicente Santos</span></a>
          <div className="profile-intro">
            <img className="portrait" src="images/perfil.png" alt="Vicente Santos Varas" width="128" height="128"/>
            <div>
              <p className="profile-name">Vicente Santos Varas</p>
              <p className="profile-role">AI Research Engineer</p>
              <p className="profile-degree">Licenciado en Ciencia de la Computación</p>
              <div className="profile-affiliation"><MapPin size={14} aria-hidden="true"/> USACH · Santiago, Chile</div>
            </div>
          </div>
          <div className="sidebar-admission">
            <GraduationCap size={21} aria-hidden="true"/>
            <div><strong>Doctorado en Ciencias de la Ingeniería</strong><span>Mención Automática · Admisión 2027</span></div>
          </div>
        </div>

        <nav className="section-navigation" aria-label="Secciones del portfolio">
          {navigation.map(([id, title]) => <a key={id} href={'#' + id} onClick={() => setActive(id)} aria-current={active === id ? 'location' : undefined} className={active === id ? 'nav-active' : ''}><span>{title}</span><ArrowUpRight size={14} aria-hidden="true"/></a>)}
        </nav>
        <div className="sidebar-contact">
          <a className="cv-link" href="CV_VicenteSantos.pdf" download><Download size={16}/> Descargar CV</a>
          <div className="social-links">
            <a href="https://github.com/vicente471" target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><Github size={19}/></a>
            <a href="https://www.linkedin.com/in/vicentesantos1" target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><Linkedin size={19}/></a>
            <a href="mailto:vsantosvaras@gmail.com" aria-label="Correo electrónico" title="Correo electrónico"><Mail size={19}/></a>
          </div>
        </div>
      </aside>

      <main className="portfolio-main">
        <section id="inicio" aria-labelledby="profile-heading" className="profile-section">
          <div className="page-top"><span>Universidad de Santiago de Chile</span><a href="mailto:vsantosvaras@gmail.com">Contacto <ArrowUpRight size={15}/></a></div>
          <div className="hero-bento">
            <div className="hero-copy">
              <p className="eyebrow">Investigación e ingeniería</p>
              <h1 id="profile-heading">IA, computación<br className="desktop-break"/> y sistemas <em>autónomos.</em></h1>
              <p className="hero-description">Soy Vicente Santos Varas, ingeniero de IA I+D, licenciado en Ciencia de la Computación y docente universitario. Investigo sistemas de inteligencia artificial eficientes, seguros y sostenibles, conectando visión computacional, computación científica y Automática.</p>
              <div className="hero-actions"><a className="primary-action" href="#investigacion">Ver investigación <ArrowDown size={16}/></a><a className="text-action" href="#formacion">Trayectoria académica <ArrowRight size={16}/></a></div>
            </div>
            <article className="hero-research">
              <div className="hero-research-heading"><span>Investigación doctoral</span><span>2027</span></div>
              <h2>Coordinación energía–cómputo</h2>
              <p>Control predictivo y optimización conjunta para procesamiento espectral en Edge AI.</p>
              <ResearchDiagram/>
              <a href="#formacion">Doctorado en Automática <ArrowUpRight size={15}/></a>
            </article>
          </div>
          <div className="affiliation-strip">
            <div><strong>Investigación I+D</strong><span>FIU IA-SEC · CEDETEC / DMCC</span></div>
            <div><strong>Docencia universitaria</strong><span>Ing. Civil en Telemática · DIE</span></div>
            <div><strong>Posgrado</strong><span>Admitido al doctorado · 2027</span></div>
          </div>
        </section>

        <section id="investigacion" aria-labelledby="research-heading" className="content-section">
          <SectionHeading id="research-heading" title="Investigación" description="Líneas de trabajo actuales y perspectivas de investigación."/>
          <div className="research-grid">
            <article className="research-card research-feature">
              <div className="card-top"><div className="icon-tile"><Cpu size={23}/></div><span className="status">En investigación</span></div>
              <p className="eyebrow">Proyecto FIU IA-SEC · ANID FIUF N.º 137139</p>
              <h3>Visión computacional y Edge AI</h3>
              <p>Desarrollo experimental de sistemas visuales para monitoreo de eventos de riesgo y procesamiento local en entornos de cuidado.</p>
              <div className="research-steps">
                <div><strong>01</strong><span>Extracción visual</span><small>C-RADIOv4 y datos sintéticos</small></div>
                <div><strong>02</strong><span>Detección temporal</span><small>LSTM y TCN causales</small></div>
                <div><strong>03</strong><span>Verificación semántica</span><small>VLM bajo demanda</small></div>
              </div>
              <p className="note">Evaluación inicial de sensibilidad, falsas alarmas y generalización sintético-real. La validación integral en hardware de borde continúa en desarrollo.</p>
              <a className="inline-link" href="#proyectos">Trabajo experimental <ArrowUpRight size={15}/></a>
            </article>
            <article className="research-card">
              <div className="card-top"><div className="icon-tile"><BatteryCharging size={23}/></div><span className="status">Línea doctoral</span></div>
              <h3>Automática e IA sostenible</h3>
              <p>Modelación y control predictivo para coordinar almacenamiento energético y cómputo heterogéneo, evaluando la ganancia neta de eficiencia bajo incertidumbre.</p>
              <Tags items={['MPC', 'Energy-aware AI', 'Procesamiento espectral']}/>
            </article>
            <article className="research-card">
              <div className="card-top"><div className="icon-tile"><ShieldCheck size={23}/></div><span className="status exploratory">Exploratoria</span></div>
              <h3>Privacidad y criptografía poscuántica</h3>
              <p>Diseño de mecanismos de protección de tuplas semánticas, estudiando establecimiento de claves poscuántico y su costo computacional y energético.</p>
              <Tags items={['PQC', 'ML-KEM', 'Seguridad en Edge AI']}/>
            </article>
            <article className="research-card research-rag">
              <div className="card-top"><div className="icon-tile"><Layers3 size={23}/></div></div>
              <h3>IA multimodal y memoria semántica</h3>
              <p>Exploración de recuperación de información y generación de resúmenes basados en observaciones visuales. La experiencia en sistemas RAG distribuidos y LLMs locales aporta una base para esta línea.</p>
              <Tags items={['VLM', 'RAG', 'LLM', 'Microservicios']}/>
            </article>
            <article className="research-card interests-card">
              <h3>Intereses de investigación</h3>
              <Tags items={interests}/>
            </article>
          </div>
        </section>

        <section id="formacion" aria-labelledby="education-heading" className="content-section">
          <SectionHeading id="education-heading" title="Formación académica"/>
          <div className="education-grid">
            <article className="academic-card doctorate-card">
              <div className="card-top"><div className="icon-tile"><GraduationCap size={25}/></div><span className="status">Admitido · Cohorte 2027</span></div>
              <p className="eyebrow">Universidad de Santiago de Chile</p>
              <h3>Doctorado en Ciencias de la Ingeniería</h3>
              <p className="academic-subtitle">Mención Automática</p>
              <p>Investigación propuesta en coordinación de energía y cómputo heterogéneo para procesamiento espectral en el borde.</p>
              <div className="advisor-list"><span>Profesor guía <strong>Dr. Ismael Soto Gómez</strong></span><span>Profesor co-guía <strong>Dr. Óscar Rojas Díaz</strong></span></div>
            </article>
            <article className="academic-card">
              <div className="card-top"><div className="icon-tile"><GraduationCap size={25}/></div><span className="status">2026</span></div>
              <p className="eyebrow">Universidad de Santiago de Chile</p>
              <h3>Licenciado en Ciencia de la Computación</h3>
              <p className="academic-subtitle">Analista en Computación Científica</p>
              <p>Formación en computación científica, ingeniería de software y ciencia de datos.</p>
              <a className="inline-link" href="#publicaciones">Tesis de titulación <ArrowUpRight size={15}/></a>
            </article>
          </div>
        </section>

        <section id="docencia" aria-labelledby="teaching-heading" className="content-section">
          <SectionHeading id="teaching-heading" title="Docencia universitaria"/>
          <article className="teaching-card">
            <div className="teaching-aside"><BookOpen size={29}/><span>2026</span><strong>USACH</strong></div>
            <div className="teaching-content">
              <p className="eyebrow">Ingeniería Civil en Telemática · Departamento de Ingeniería Eléctrica</p>
              <h3>Ingeniería de Software Cuántica</h3>
              <p className="academic-subtitle">Profesor por hora y asistente del Dr. Ismael Soto Gómez</p>
              <ul className="detail-list">
                <li>Preparación de material y ejercicios sobre modelado de software cuántico (UML y Q-UML).</li>
                <li>Apoyo en proyectos de sistemas híbridos clásico-cuánticos, diseño de arquitecturas y validación experimental.</li>
                <li>Orientación en preparación de informes científicos y comunicación de resultados con criterios de reproducibilidad.</li>
              </ul>
            </div>
          </article>
        </section>

        <section id="publicaciones" aria-labelledby="publications-heading" className="content-section">
          <SectionHeading id="publications-heading" title="Producción académica"/>
          <article className="publication-row">
            <div className="publication-year">2026</div>
            <div><p className="eyebrow">Tesis de titulación · USACH</p><h3>Diseño e implementación de plataforma de ciencia de datos para investigación colaborativa</h3><p>Vicente Santos Varas · Profesor guía: Dr. Óscar Rojas Díaz.</p></div>
            <a className="publication-download" href="Tesis_DScience.pdf" download><Download size={18}/> <span>PDF</span></a>
          </article>
          <p className="publication-note">Manuscritos de investigación en preparación. Se incorporarán referencias bibliográficas y DOI cuando las publicaciones estén disponibles.</p>
        </section>

        <section id="proyectos" aria-labelledby="projects-heading" className="content-section">
          <SectionHeading id="projects-heading" title="Proyectos seleccionados" description="Investigación aplicada, plataformas científicas e ingeniería de software."/>
          <div className="projects-grid">{projects.map(project => <ProjectCard key={project.title} project={project} onPreview={setSelectedImage}/>)}</div>
        </section>

        <section id="experiencia" aria-labelledby="experience-heading" className="content-section">
          <SectionHeading id="experience-heading" title="Experiencia profesional"/>
          <div className="experience-list">{experience.map(item => <article key={item.role} className="experience-card">
            <div className="experience-date"><BriefcaseBusiness size={20}/><span>{item.period}</span></div>
            <div><h3>{item.role}</h3><p className="academic-subtitle">{item.company}</p><details><summary>Responsabilidades y contribuciones</summary><ul className="detail-list">{item.points.map(point => <li key={point}>{point}</li>)}</ul></details></div>
          </article>)}</div>
          <div className="skills-card"><h3>Competencias técnicas</h3><Tags items={['Python', 'PyTorch', 'LLMs & VLM', 'RAG', 'FastAPI', 'Node.js', 'React', 'TypeScript', 'Flutter', 'PostgreSQL', 'Docker', 'Linux', 'Microservicios', 'ETL']}/></div>
        </section>

        <footer className="portfolio-footer">
          <div><p className="eyebrow">Colaboración académica y profesional</p><h2>Conversemos sobre investigación.</h2><p>IA, ciencias de la ingeniería, desarrollo de software y docencia.</p></div>
          <a className="primary-action" href="mailto:vsantosvaras@gmail.com">Escríbeme <Mail size={17}/></a>
          <p className="copyright">© {new Date().getFullYear()} Vicente Santos Varas</p>
        </footer>
      </main>

      {selectedImage && <div className="image-modal" role="dialog" aria-modal="true" aria-label={selectedImage.title} onClick={() => setSelectedImage(null)}>
        <button type="button" autoFocus className="modal-close" aria-label="Cerrar imagen" onClick={() => setSelectedImage(null)}><X size={24}/></button>
        <img src={selectedImage.src} alt={selectedImage.title} onClick={event => event.stopPropagation()}/>
      </div>}
    </div>
  );
}
