import { useEffect, useState } from 'react';
import { Github, Linkedin, ExternalLink, Download, Layout, Server, Database, Container, X, GraduationCap, BookOpen, Cpu, ShieldCheck, Activity } from 'lucide-react';

const Portfolio = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    if (!selectedImage) return;
    const closeOnEscape = (event) => { if (event.key === 'Escape') setSelectedImage(null); };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [selectedImage]);

  const styles = {
    sectionPadding: "py-12 md:py-16 px-6 md:px-12 max-w-7xl mx-auto",
    heading: "text-2xl md:text-4xl font-extrabold text-slate-800 mb-8 flex items-center gap-3 tracking-tight",
    subHeading: "text-blue-600 font-bold tracking-widest text-sm mb-2 uppercase",
    buttonPrimary: "bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded transition-all duration-300 shadow-lg hover:shadow-blue-500/25",
    buttonOutline: "border border-blue-600/50 hover:border-blue-600 text-blue-600 py-3 px-6 rounded transition-all duration-300 flex items-center gap-2 hover:bg-blue-50",
    badge: "text-xs font-semibold text-blue-700 bg-blue-100 px-3 py-1 rounded-full border border-blue-200",
  };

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

  const mainProjects = [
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

  const capabilities = [
    {
      title: "AI / Machine Learning",
      icon: <Database className="text-blue-600" size={24} />,
      items: ["Python", "PyTorch", "Computer Vision", "VLM", "Modelos temporales", "Datos sintéticos", "RAG", "LLMs locales", "Edge AI"]
    },
    {
      title: "Software Engineering",
      icon: <Layout className="text-blue-600" size={24} />,
      items: ["JavaScript", "TypeScript", "Node.js", "React", "Next.js", "Flutter"]
    },
    {
      title: "Backend & APIs",
      icon: <Server className="text-blue-600" size={24} />,
      items: ["Node.js", "Express", "FastAPI", "REST APIs", "Microservicios"]
    },
    {
      title: "Infraestructura & Data",
      icon: <Container className="text-blue-600" size={24} />,
      items: ["SQL", "Bases de Datos Vectoriales", "Data Science", "ETL", "Docker", "Linux", "Nginx", "VPS", "PM2"]
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen text-slate-600 font-sans selection:bg-blue-100 selection:text-blue-900 relative">


      {/* Modal de Imagen (Lightbox) */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[100] bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-5 right-5 text-slate-300 hover:text-white transition-colors p-2 bg-slate-800 border border-slate-700 rounded-full shadow-lg"
            onClick={() => setSelectedImage(null)}
            aria-label="Cerrar imagen"
          >
            <X size={24} />
          </button>
          <img 
            src={selectedImage} 
            alt="Zoom" 
            className="max-w-full max-h-[90vh] object-contain rounded-lg border border-slate-700 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* Navbar */}
      <nav className="flex flex-wrap justify-between items-center gap-x-4 gap-y-3 py-3 px-4 md:px-12 sticky top-0 bg-slate-50/95 backdrop-blur-md z-50 border-b border-slate-200 shadow-sm">
        <a href="#inicio" className="font-extrabold text-blue-600 text-xl tracking-tighter hover:text-blue-700 transition-colors" aria-label="Ir al inicio">V.S.</a>
        <div className="order-3 md:order-none w-full md:w-auto flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm font-semibold text-slate-600">
          <a href="#investigacion" className="hover:text-blue-600 transition-colors">Investigación</a>
          <a href="#docencia" className="hover:text-blue-600 transition-colors">Docencia</a>
          <a href="#academia" className="hover:text-blue-600 transition-colors">Formación</a>
          <a href="#proyectos" className="hover:text-blue-600 transition-colors">Proyectos</a>
          <a href="#experiencia" className="hover:text-blue-600 transition-colors">Experiencia</a>
        </div>
        <a href="mailto:vsantosvaras@gmail.com" className="px-4 py-2 bg-transparent border border-blue-600/50 text-blue-600 text-sm font-semibold rounded hover:bg-blue-50 transition-colors">
          Contactar
        </a>
      </nav>

      {/* Hero Section */}
      <section id="inicio" className={`${styles.sectionPadding} pt-12 md:pt-24 flex flex-col-reverse md:flex-row items-center gap-12`}>
        <div className="flex-1 space-y-6">
          <div className="text-blue-600 font-mono text-sm tracking-wide font-bold">Universidad de Santiago de Chile · Chile</div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-800 leading-tight tracking-tight">
            Vicente Santos Varas.
          </h1>
          <h2 className="text-2xl md:text-4xl font-bold text-slate-500 leading-tight">
            AI Research Engineer · Scientific Computing
          </h2>
          <p className="text-blue-700 font-semibold text-sm md:text-base">Admitido al Doctorado en Ciencias de la Ingeniería, mención Automática (USACH · 2027)</p>
          <div className="flex flex-wrap items-center gap-2 md:gap-3 text-slate-600 font-semibold text-sm md:text-lg mt-2 mb-6">
            <span>Edge AI y visión</span>
            <span className="text-blue-400">•</span>
            <span>Computación eficiente</span>
            <span className="text-blue-400">•</span>
            <span>Docencia universitaria</span>
          </div>

          <p className="max-w-xl text-lg leading-relaxed text-slate-600">
            Licenciado en Ciencia de la Computación y Analista en Computación Científica por la USACH. Trabajo en investigación aplicada de inteligencia artificial, visión computacional y sistemas distribuidos. Mi interés es construir sistemas de IA eficientes, autónomos y con protección de datos, integrando computación científica e ingeniería de software.
          </p>

          <div className="flex flex-wrap gap-4 pt-6">
            <a href="#investigacion" className={styles.buttonPrimary}>Mi investigación</a>
            <a href="CV_VicenteSantos.pdf" download="CV_Vicente_Santos.pdf" className={styles.buttonOutline}>
              <Download size={18}/> Descargar CV
            </a>
            <a 
              href="https://github.com/vicente471" 
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label="GitHub"
              className="p-3 bg-white border border-slate-200 rounded hover:border-blue-300 hover:text-blue-600 text-slate-600 transition-all flex items-center justify-center shadow-sm"
            >
              <Github size={20} />
            </a>
            <a 
              href="https://www.linkedin.com/in/vicentesantos1" 
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label="LinkedIn"
              className="p-3 bg-white border border-slate-200 rounded hover:border-blue-300 hover:text-blue-600 text-slate-600 transition-all flex items-center justify-center shadow-sm"
            >
              <Linkedin size={20} />
            </a>
          </div>
        </div>

        {/* Avatar */}
        <div className="w-48 h-48 md:w-80 md:h-80 relative flex-shrink-0 mb-8 md:mb-0">
          <div className="absolute inset-0 border-2 border-blue-600 rounded-lg translate-x-4 translate-y-4 md:translate-x-6 md:translate-y-6 -z-10 transition-transform duration-300 hover:translate-x-2 hover:translate-y-2"></div>
          <img 
            src="images/perfil.png" 
            alt="Vicente Santos" 
            className="object-cover w-full h-full rounded-lg bg-white shadow-lg transition-all duration-500 hover:shadow-xl"
            loading="eager"
          />
        </div>
      </section>

      {/* Investigación */}
      <section id="investigacion" className={styles.sectionPadding}>
        <div className="flex items-center gap-4 mb-8">
          <h2 className={styles.heading} style={{ marginBottom: 0 }}>Investigación</h2>
          <div className="h-px bg-slate-200 flex-1"></div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <article className="lg:col-span-3 bg-white border border-slate-200 rounded-xl p-6 md:p-8 shadow-sm">
            <div className="flex items-start gap-3 mb-5">
              <Cpu size={25} className="text-blue-600 shrink-0 mt-1" />
              <div>
                <p className={styles.subHeading}>Proyecto de investigación en curso</p>
                <h3 className="text-2xl font-extrabold text-slate-800">IA-SEC / FIU · Visión y sistemas inteligentes en el borde</h3>
              </div>
            </div>
            <p className="text-slate-600 leading-relaxed">En el proyecto de I+D+i de Frontera IA-SEC (ANID FIUF N.º 137139) trabajo en visión computacional, generación de datos sintéticos y modelos multimodales orientados al procesamiento local y al monitoreo de cuidados. Investigo cómo combinar modelos temporales ligeros y verificación semántica para analizar eventos de riesgo en streaming.</p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {["Datos sintéticos y evaluación sintético-real", "Modelos visuales y temporales causales", "Inferencia eficiente y verificación VLM"].map((item) => (
                <div key={item} className="rounded-lg border border-blue-100 bg-blue-50 p-4 text-sm font-semibold text-blue-900">{item}</div>
              ))}
            </div>
            <a href="#proyectos" className="inline-flex items-center gap-2 text-blue-700 font-semibold text-sm mt-6 hover:underline">Ver trabajo experimental <ExternalLink size={15}/></a>
          </article>
          <article className="lg:col-span-2 bg-slate-900 text-white rounded-xl p-6 md:p-8 shadow-sm">
            <div className="flex items-start gap-3">
              <Activity size={25} className="text-blue-300 shrink-0 mt-1" />
              <div>
                <p className="text-blue-300 font-bold tracking-widest text-xs uppercase mb-2">Línea de investigación doctoral</p>
                <h3 className="text-xl font-extrabold leading-snug">Control automático y coordinación energía–cómputo</h3>
              </div>
            </div>
            <p className="text-slate-200 leading-relaxed mt-4">Mi propuesta doctoral en Automática estudia cuándo la coordinación en lazo cerrado del almacenamiento energético y de la asignación de tareas en arquitecturas heterogéneas permite una ganancia neta de eficiencia para el procesamiento espectral en el borde.</p>
            <p className="text-slate-300 text-sm leading-relaxed mt-4">Intereses: control predictivo, optimización, procesamiento multiespectral e hiperespectral y eficiencia energética bajo incertidumbre. Admitido al programa doctoral con ingreso en 2027; la investigación propuesta se encuentra en formulación.</p>
          </article>
        </div>
        <article className="mt-6 bg-white border border-slate-200 rounded-xl p-6 md:p-8 flex items-start gap-4 shadow-sm">
          <ShieldCheck className="text-blue-600 shrink-0 mt-1" size={26}/>
          <div>
            <h3 className="font-extrabold text-slate-800 text-lg mb-2">Privacidad y criptografía poscuántica</h3>
            <p className="text-slate-600 leading-relaxed">Línea exploratoria sobre protección de representaciones semánticas heterogéneas, mecanismos poscuánticos de establecimiento de claves y su costo computacional y energético en Edge AI. La integración y evaluación experimental forman parte del trabajo futuro.</p>
          </div>
        </article>
      </section>

      {/* Docencia */}
      <section id="docencia" className={styles.sectionPadding}>
        <div className="flex items-center gap-4 mb-8">
          <h2 className={styles.heading} style={{ marginBottom: 0 }}>Docencia universitaria</h2>
          <div className="h-px bg-slate-200 flex-1"></div>
        </div>
        <article className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 shadow-sm flex items-start gap-4">
          <GraduationCap size={27} className="text-blue-600 shrink-0 mt-1" />
          <div className="flex-1">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-xl font-extrabold text-slate-800">Profesor por hora y apoyo docente</h3>
              <span className="font-mono text-sm font-bold text-blue-600">2026</span>
            </div>
            <p className="font-semibold text-slate-600 mt-1">Ingeniería de Software Cuántica · Ingeniería Civil en Telemática · Departamento de Ingeniería Eléctrica, USACH</p>
            <p className="text-slate-600 leading-relaxed mt-4">Colaboración docente con el Dr. Ismael Soto Gómez, apoyando el aprendizaje y desarrollo de proyectos en ingeniería de software y sistemas híbridos clásico-cuánticos.</p>
            <ul className="list-disc list-outside ml-5 mt-3 space-y-1 text-slate-600 marker:text-blue-500">
              <li>Preparación de material y ejercicios de modelado de software cuántico (UML y Q-UML).</li>
              <li>Orientación técnica en diseño de arquitecturas, experimentación y validación de proyectos.</li>
              <li>Apoyo en revisión de informes científicos y comunicación de resultados con criterios de reproducibilidad.</li>
            </ul>
          </div>
        </article>
      </section>

      {/* Formación y producción académica */}
      <section id="academia" className={styles.sectionPadding}>
        <div className="flex items-center gap-4 mb-8">
          <h2 className={styles.heading} style={{ marginBottom: 0 }}>Formación y producción académica</h2>
          <div className="h-px bg-slate-200 flex-1"></div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <article className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 shadow-sm">
            <GraduationCap size={25} className="text-blue-600 mb-4"/>
            <h3 className="text-xl font-extrabold text-slate-800">Universidad de Santiago de Chile</h3>
            <div className="mt-4 pb-4 border-b border-slate-200">
              <p className="font-mono text-sm font-bold text-blue-600 mb-2">Admitido · Cohorte 2027</p>
              <h4 className="text-lg font-extrabold text-slate-800">Doctorado en Ciencias de la Ingeniería</h4>
              <p className="text-slate-600 font-semibold mt-1">Mención Automática</p>
              <p className="text-sm text-slate-600 mt-3">Profesor guía: Dr. Ismael Soto Gómez.</p>
              <p className="text-sm text-slate-600 mt-1">Profesor co-guía: Dr. Óscar Rojas Díaz.</p>
            </div>
            <p className="font-mono text-sm font-bold text-blue-600 my-3">Titulado en mayo de 2026</p>
            <ul className="space-y-3 text-slate-700 font-medium">
              <li>Licenciado en Ciencia de la Computación</li>
              <li>Analista en Computación Científica</li>
            </ul>
          </article>
          <article className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 shadow-sm">
            <BookOpen size={25} className="text-blue-600 mb-4"/>
            <p className={styles.subHeading}>Tesis de titulación · 2026</p>
            <h3 className="text-lg font-extrabold text-slate-800 leading-snug">Diseño e implementación de plataforma de ciencia de datos para investigación colaborativa</h3>
            <p className="text-sm text-slate-600 mt-3">Profesor guía: Dr. Óscar Rojas Díaz.</p>
            <a href="Tesis_DScience.pdf" download className="inline-flex items-center gap-2 font-semibold text-sm text-blue-700 hover:underline mt-5"><Download size={16}/> Consultar tesis</a>
          </article>
        </div>
        <div className="mt-6 border-l-4 border-blue-500 bg-blue-50 rounded-r-lg p-5">
          <h3 className="font-bold text-slate-800">Investigación y manuscritos en preparación</h3>
          <p className="text-sm text-slate-600 leading-relaxed mt-1">Trabajo en la documentación científica de resultados experimentales y en la preparación de contribuciones para conferencias y revistas. Las publicaciones se incorporarán a este sitio cuando estén disponibles públicamente.</p>
        </div>
      </section>

      {/* Proyectos Destacados */}
      <section id="proyectos" className={`${styles.sectionPadding}`}>
        <div className="flex items-center gap-4 mb-10 md:mb-16">
          <h2 className={styles.heading} style={{marginBottom: 0}}>Proyectos de investigación e ingeniería</h2>
          <div className="h-px bg-slate-200 flex-1 ml-4 hidden md:block"></div>
        </div>

        <div className="space-y-16 md:space-y-24">
          {mainProjects.map((project, idx) => (
            <div key={idx} className={`flex flex-col ${idx % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 md:gap-12 items-center`}>

              {/* Imagen del proyecto */}
              <button type="button" aria-label={`Ampliar imagen de ${project.title}`}
                className="w-full md:w-7/12 relative group cursor-zoom-in rounded-lg overflow-hidden border border-slate-200 bg-white shadow-sm"
                onClick={() => setSelectedImage(project.image)}
              >
                <div className="absolute inset-0 bg-blue-900/5 group-hover:bg-transparent transition-all duration-500 z-10 pointer-events-none"></div>
                <img 
                  src={project.image} 
                  alt={project.title}
                  className={`w-full h-auto object-cover opacity-95 group-hover:opacity-100 group-hover:scale-[1.02] transition-all duration-500 ${(project.title.includes('FIU') || project.title.includes('CEDETEC')) ? 'p-8 md:p-12 object-contain bg-slate-50' : ''}`}
                  loading="lazy"
                />
              </button>

              {/* Contenido del proyecto */}
              <div className={`w-full md:w-5/12 flex flex-col ${idx % 2 !== 0 ? 'md:items-start' : 'md:items-end'} z-20`}>
                <h3 className="text-blue-600 font-mono text-xs font-bold mb-2 uppercase">{project.category}</h3>
                <h4 className={`text-2xl md:text-3xl font-extrabold text-slate-800 mb-4 ${idx % 2 !== 0 ? 'text-left' : 'md:text-right text-left'}`}>{project.title}</h4>

                <div className="bg-white p-6 rounded-lg border border-slate-200 text-slate-600 text-sm leading-relaxed mb-6 shadow-md w-full">
                  <p className="mb-4">{project.desc}</p>

                  <div className="mb-4">
                    <strong className="text-slate-800 block mb-1 font-semibold">Problema:</strong>
                    <p className="text-slate-600">{project.problem}</p>
                  </div>

                  <div>
                    <strong className="text-slate-800 block mb-2 font-semibold">Contribuciones y alcance:</strong>
                    <ul className="list-disc list-outside ml-4 space-y-1 text-slate-600 marker:text-blue-500">
                      {project.built.map((item, i) => (
                        <li key={i} className="pl-1">{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className={`flex flex-wrap gap-2 mb-6 ${idx % 2 !== 0 ? 'justify-start' : 'md:justify-end justify-start'}`}>
                  {project.stack.map((tech, i) => (
                    <span key={i} className="text-xs font-mono font-semibold text-slate-600 bg-slate-100 px-2 py-1 rounded border border-slate-200">{tech}</span>
                  ))}
                </div>

                <div className={`flex flex-wrap gap-4 items-center mt-auto ${idx % 2 !== 0 ? 'justify-start' : 'md:justify-end justify-start'}`}>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded transition-all shadow-sm hover:shadow group"
                    >
                      <ExternalLink size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"/> Ver en producción
                    </a>
                  )}
                  {project.doc && (
                    <a href={project.doc} download target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors group">
                      <Download size={16} className="group-hover:-translate-y-0.5 transition-transform"/> Documentación
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experiencia Laboral */}
      <section id="experiencia" className={`${styles.sectionPadding}`}>
        <div className="flex items-center gap-4 mb-12">
          <h2 className={styles.heading} style={{marginBottom: 0}}>Experiencia profesional e I+D</h2>
          <div className="h-px bg-slate-200 flex-1 ml-4 hidden md:block"></div>
        </div>

        <div className="space-y-10 md:pl-4">
          {experience.map((exp, idx) => (
            <div key={idx} className="relative group pl-6 md:pl-8 border-l-2 border-slate-200 hover:border-blue-400 transition-colors duration-300">
              <div className="absolute -left-[7px] top-2 h-3 w-3 rounded-full bg-slate-50 border-2 border-blue-500 group-hover:scale-125 transition-transform duration-300"></div>

              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-1">
                <h3 className="text-xl font-extrabold text-slate-800">{exp.role}</h3>
                <span className="font-mono text-sm font-bold text-blue-600 mt-1 md:mt-0">{exp.period}</span>
              </div>

              <h4 className="text-md text-slate-600 font-bold mb-4">{exp.company}</h4>

              <ul className="list-disc list-outside ml-4 space-y-2 marker:text-blue-500 text-slate-600 text-sm md:text-base font-medium">
                {exp.points.map((point, i) => (
                  <li key={i} className="pl-1">{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Capacidades / Stack */}
      <section id="stack" className={`${styles.sectionPadding}`}>
        <div className="flex items-center gap-4 mb-10">
          <h2 className={styles.heading} style={{marginBottom: 0}}>Tecnologías</h2>
          <div className="h-px bg-slate-200 flex-1 ml-4 hidden md:block"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {capabilities.map((cap, idx) => (
            <div key={idx} className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm flex gap-4 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
              <div className="shrink-0 mt-1">{cap.icon}</div>
              <div>
                <h4 className="text-lg font-extrabold text-slate-800 mb-3">{cap.title}</h4>
                <div className="flex flex-wrap gap-2">
                  {cap.items.map((item, i) => (
                    <span key={i} className="text-sm font-medium text-slate-600 bg-slate-50 px-3 py-1 rounded border border-slate-200">{item}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sobre Mí */}
      <section id="sobre-mi" className={`${styles.sectionPadding} pb-24`}>
        <div className="flex items-center gap-4 mb-8">
          <h2 className={styles.heading} style={{marginBottom: 0}}>Sobre mí</h2>
          <div className="h-px bg-slate-200 flex-1 ml-4 hidden md:block"></div>
        </div>

        <div className="max-w-4xl text-slate-600 text-lg leading-relaxed space-y-4 font-medium bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
          <p>
            Soy licenciado en Ciencia de la Computación y Analista en Computación Científica por la USACH. Mi trayectoria combina investigación aplicada, docencia universitaria, computación científica e ingeniería de software.
          </p>
          <p>
            Como ingeniero de IA I+D del proyecto FIU IA-SEC, trabajo con modelos visuales y de lenguaje, sistemas RAG, generación de datos sintéticos y arquitecturas para procesamiento local. Mi objetivo es combinar rigor experimental, eficiencia computacional y protección de datos en el diseño de sistemas de inteligencia artificial.
          </p>
          <p>
            Mis intereses académicos se extienden hacia la Automática: control predictivo, optimización conjunta de energía y cómputo, sistemas ciberfísicos y arquitecturas heterogéneas. Complemento esta línea con mi experiencia previa en desarrollo full-stack, integración de datos y despliegue de software.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-12 px-6 border-t border-slate-200 bg-white relative z-10">
        <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">Contacto y colaboraciones</h2>
            <p className="text-slate-600 font-medium">Abierto a colaborar en investigación, docencia y proyectos de inteligencia artificial, computación científica e ingeniería de software.</p>

            <div className="pt-4">
              <a href="mailto:vsantosvaras@gmail.com" className={styles.buttonOutline + " inline-flex !px-8 font-bold"}>
                  ¡Hablemos!
              </a>
            </div>

            <div className="flex flex-wrap justify-center gap-6 md:gap-8 pt-8 text-sm font-bold text-slate-500">
                <a href="https://github.com/vicente471" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-blue-600 transition-colors">
                    <Github size={18}/> <span>GitHub</span>
                </a>
                <a href="https://www.linkedin.com/in/vicentesantos1" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-blue-600 transition-colors">
                    <Linkedin size={18}/> <span>LinkedIn</span>
                </a>
            </div>

            <div className="pt-12 text-xs text-slate-400 font-mono font-semibold">
                <p>Diseñado y construido por Vicente Santos Varas</p>
                <p className="mt-1">© 2026</p>
            </div>
        </div>
      </footer>

    </div>
  );
};

export default Portfolio;
