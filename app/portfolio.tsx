'use client';

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
} from 'react';
import { ArrowUp, Check, Download, Link2, Mail } from 'lucide-react';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  areas,
  capabilities,
  contributions,
  courses,
  cvFile,
  github,
  linkedin,
  navItems,
  processSteps,
  projects,
} from './portfolio-data';

type Project = (typeof projects)[number];

const caseHash = (project: Project) => '#caso-' + project.slug;
const caseFromHash = () =>
  projects.find((project) => caseHash(project) === window.location.hash) ??
  null;

const sqlDiagramNodes = [
  ['Usuarios', 24, 22],
  ['Clientes', 24, 106],
  ['Sucursales', 24, 274],
  ['Ventas', 220, 106, 'primary'],
  ['Pagos', 416, 22],
  ['DetalleVenta', 416, 106, 'primary'],
  ['Inventario', 220, 274],
  ['Productos', 612, 106, 'primary'],
  ['Categorías', 760, 22],
  ['Descuentos', 760, 106],
  ['Compras', 612, 274],
  ['Proveedores', 760, 274],
] as const;

const sqlDiagramRelations = [
  [164, 44, 220, 128],
  [164, 128, 220, 128],
  [164, 296, 220, 146],
  [360, 128, 416, 44],
  [360, 128, 416, 128],
  [556, 128, 612, 128],
  [164, 296, 220, 296],
  [360, 296, 612, 146],
  [682, 106, 830, 66],
  [752, 128, 760, 128],
  [682, 274, 682, 150],
  [752, 296, 760, 296],
] as const;

function SqlRelationshipDiagram() {
  return (
    <figure className="er-figure">
      <svg
        className="er-diagram"
        viewBox="0 0 900 350"
        aria-labelledby="er-title er-description"
      >
        <title id="er-title">
          Diagrama entidad-relación del sistema de ventas
        </title>
        <desc id="er-description">
          Doce tablas conectan usuarios, clientes, ventas, pagos, detalle,
          productos, categorías, inventario, sucursales, compras, proveedores y
          descuentos.
        </desc>
        <g className="er-relations" aria-hidden="true">
          {sqlDiagramRelations.map(([x1, y1, x2, y2], index) => (
            <line key={index} x1={x1} y1={y1} x2={x2} y2={y2} />
          ))}
        </g>
        <g>
          {sqlDiagramNodes.map(([name, x, y, variant]) => (
            <g
              className={
                variant === 'primary' ? 'er-node is-primary' : 'er-node'
              }
              key={name}
              transform={`translate(${x} ${y})`}
            >
              <rect width="140" height="44" rx="5" />
              <text x="70" y="27" textAnchor="middle">
                {name}
              </text>
            </g>
          ))}
        </g>
      </svg>
      <figcaption>12 tablas · 12 relaciones con claves foráneas</figcaption>
    </figure>
  );
}

function SectionHeading({
  children,
  description,
}: {
  children: React.ReactNode;
  description: string;
}) {
  return (
    <div className="section-heading" data-reveal>
      <h2>{children}</h2>
      <p>{description}</p>
    </div>
  );
}

function SocialIcon({ type }: { type: 'github' | 'linkedin' | 'mail' }) {
  if (type === 'github')
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="currentColor"
      >
        <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.3c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.3 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3Z" />
      </svg>
    );
  if (type === 'linkedin')
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="currentColor"
      >
        <path d="M20.5 3H3.5A.5.5 0 0 0 3 3.5v17a.5.5 0 0 0 .5.5h17a.5.5 0 0 0 .5-.5v-17a.5.5 0 0 0-.5-.5ZM8.3 18H5.7V9.7h2.6V18ZM7 8.6a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3ZM18.3 18h-2.6v-4c0-1 0-2.2-1.4-2.2s-1.6 1-1.6 2.2v4h-2.6V9.7h2.5v1.1h.1c.3-.7 1.2-1.4 2.5-1.4 2.6 0 3.1 1.7 3.1 4V18Z" />
      </svg>
    );
  return <Mail aria-hidden="true" size={18} strokeWidth={1.8} />;
}

function ProjectCard({
  project,
  index,
  onSelect,
}: {
  project: Project;
  index: number;
  onSelect: (project: Project) => void;
}) {
  const openCase = (event: MouseEvent) => {
    // Ctrl, Cmd o Mayús conservan el comportamiento normal del enlace.
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    onSelect(project);
  };
  return (
    <article
      id={'caso-' + project.slug}
      className="project"
      data-reveal
      style={{ '--delay': `${(index % 2) * 90}ms` } as CSSProperties}
    >
      <a
        className="project-visual"
        href={caseHash(project)}
        onClick={openCase}
        aria-label={'Ver caso: ' + project.title}
      >
        {project.image ? (
          // oxlint-disable-next-line next/no-img-element -- Static export uses local, dimensioned portfolio captures.
          <img
            src={'/images/' + project.image}
            alt={project.alt}
            loading="lazy"
            width="1500"
            height="950"
          />
        ) : (
          <div className="sql-preview" aria-hidden="true">
            <span>VENTAS POR VENDEDOR / SQL SERVER</span>
            <code>{`SELECT u.nombre AS vendedor,
  COUNT(*) AS numventas,
  SUM(v.total) AS totalvendido
FROM Ventas v
JOIN Usuarios u
  ON v.UsuarioID = u.UsuarioID
GROUP BY u.nombre;`}</code>
            <small>Una de las 9 consultas del repositorio</small>
          </div>
        )}
      </a>
      <div className="project-copy">
        <p className="eyebrow">
          {project.tag} <span>/ {project.tool}</span>
        </p>
        <span className="project-status">{project.status}</span>
        <h3>{project.title}</h3>
        <p>{project.desc}</p>
        <div className="metrics">
          {project.metrics.map((metric) => (
            <span key={metric}>{metric}</span>
          ))}
        </div>
        <div className="project-links">
          <a
            className="text-link"
            href={caseHash(project)}
            onClick={openCase}
            aria-label={'Ver caso completo: ' + project.title}
          >
            Ver caso completo <i aria-hidden="true">↗</i>
          </a>
          <a
            href={github + project.repo}
            target="_blank"
            rel="noreferrer"
            aria-label={'Abrir repositorio de ' + project.title}
          >
            Repositorio <i aria-hidden="true">↗</i>
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Portfolio() {
  const [filter, setFilter] = useState('Todos');
  const [selected, setSelected] = useState<Project | null>(null);
  const [copied, setCopied] = useState(false);
  const caseTitle = useRef<HTMLHeadingElement>(null);
  const [activeSection, setActiveSection] = useState('');
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const revealItems = [
      ...document.querySelectorAll<HTMLElement>('[data-reveal]'),
    ];
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    let revealObserver: IntersectionObserver | undefined;
    if (reducedMotion || !('IntersectionObserver' in window))
      revealItems.forEach((item) => item.classList.add('is-visible'));
    else {
      revealObserver = new IntersectionObserver(
        (entries, observer) =>
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          }),
        { threshold: 0.12 },
      );
      revealItems.forEach((item) => revealObserver?.observe(item));
    }

    return () => revealObserver?.disconnect();
  }, [filter]);

  useEffect(() => {
    const sections = navItems
      .map(([, id]) => document.getElementById(id))
      .filter((item): item is HTMLElement => Boolean(item));
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] },
    );
    sections.forEach((section) => sectionObserver.observe(section));
    const onScroll = () =>
      setShowTop(window.scrollY > window.innerHeight * 1.5);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      sectionObserver.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Cada caso tiene su propia dirección: abrirla muestra el caso y «atrás» lo cierra.
  useEffect(() => {
    const syncCase = () => {
      setCopied(false);
      setSelected(caseFromHash());
    };
    syncCase();
    window.addEventListener('popstate', syncCase);
    window.addEventListener('hashchange', syncCase);
    return () => {
      window.removeEventListener('popstate', syncCase);
      window.removeEventListener('hashchange', syncCase);
    };
  }, []);

  const openCase = (project: Project) => {
    window.history.pushState(null, '', caseHash(project));
    setCopied(false);
    setSelected(project);
  };
  const closeCase = () => {
    window.history.replaceState(null, '', '#proyectos');
    setSelected(null);
  };
  const copyCaseLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const filteredProjects = projects.filter(
    (project) => filter === 'Todos' || project.type === filter,
  );

  return (
    <>
      <a className="skip" href="#contenido">
        Saltar al contenido
      </a>
      <header className="nav">
        <a className="brand" href="#contenido">
          <b aria-hidden="true">
            R<span>.</span>
          </b>
          <span className="brand-copy">
            <strong>Randy A. Medina</strong>
            <small>Analista de Datos</small>
          </span>
        </a>
        <a className="nav-contact" href="#contacto">
          <Mail aria-hidden="true" size={15} /> Contacto
        </a>
        <nav aria-label="Principal">
          {navItems.map(([label, id]) => (
            <a
              key={id}
              href={'#' + id}
              aria-current={activeSection === id ? 'location' : undefined}
            >
              {label}
            </a>
          ))}
          <a
            className="pill github-link"
            href={github}
            target="_blank"
            rel="noreferrer"
          >
            <SocialIcon type="github" /> GitHub <i aria-hidden="true">↗</i>
          </a>
        </nav>
      </header>

      <main id="contenido">
        <section className="hero" aria-labelledby="hero-title">
          <p className="eyebrow" data-reveal>
            ESTADÍSTICA · ANÁLISIS DE DATOS — SANTO DOMINGO, RD
          </p>
          <h1 id="hero-title" data-reveal>
            Datos que ayudan a<br />
            <em>entender y decidir.</em>
          </h1>
          <div className="hero-bottom" data-reveal>
            <p className="intro">
              Soy <strong>Randy A. Medina</strong>, analista de datos y
              estudiante de término de Estadística. En la Oficina Nacional de
              Estadística (ONE) actualizo inventarios de registros
              administrativos y evalúo la consistencia de indicadores
              nacionales. Aquí puedes revisar cómo trabajo con Power BI, Excel,
              SQL, Python y R.
            </p>
            <div className="hero-actions">
              <a href={cvFile} className="cv-button" download>
                <Download aria-hidden="true" size={17} /> Descargar CV
              </a>
              <a href="#proyectos" className="hero-link">
                Explorar mi trabajo <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <div className="process" aria-label="Proceso de trabajo">
            {processSteps.map(([number, name, actions], index) => (
              <div
                className="process-step"
                data-reveal
                style={{ '--delay': `${index * 90}ms` } as CSSProperties}
                key={number}
              >
                <span className="process-number">{number}</span>
                <b>{name}</b>
                <span>{actions}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="areas" className="section">
          <p className="eyebrow" data-reveal>
            01 / ÁREAS DE ENFOQUE
          </p>
          <SectionHeading description="Me interesa entender qué hay detrás de los números, trabajar con cuidado y explicar lo que los datos permiten decir.">
            La pregunta primero.
            <br />
            <em>Las herramientas después.</em>
          </SectionHeading>
          <div className="areas">
            {areas.map(([name, desc, num], index) => (
              <button
                key={name}
                className="area"
                data-reveal
                style={{ '--delay': `${index * 70}ms` } as CSSProperties}
                onClick={() => {
                  setFilter(name);
                  document
                    .getElementById('proyectos')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span className="number">{num}</span>
                <h3>{name}</h3>
                <p>{desc}</p>
                <span className="text-link">
                  Explorar proyectos <i aria-hidden="true">↗</i>
                </span>
              </button>
            ))}
          </div>
        </section>

        <section id="proyectos" className="section section-landmark">
          <p className="eyebrow" data-reveal>
            02 / TRABAJO
          </p>
          <SectionHeading description="Análisis, visualizaciones y código. Cada caso permite revisar el problema, los datos, el método y el resultado.">
            Preguntas concretas.
            <br />
            <em>Resultados verificables.</em>
          </SectionHeading>
          <div className="filters" aria-label="Filtrar proyectos" data-reveal>
            {['Todos', ...areas.map((area) => area[0])].map((name) => (
              <button
                key={name}
                aria-pressed={filter === name}
                className={filter === name ? 'active' : ''}
                onClick={() => setFilter(name)}
              >
                {name}
              </button>
            ))}
          </div>
          <div className="projects">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                project={project}
                index={index}
                onSelect={openCase}
                key={project.repo}
              />
            ))}
          </div>
        </section>

        <section id="trayectoria" className="section">
          <p className="eyebrow" data-reveal>
            03 / TRAYECTORIA LABORAL
          </p>
          <SectionHeading description="Precisión en el análisis, ética en el manejo de la información y claridad al compartir resultados.">
            Datos con
            <br />
            <em>responsabilidad.</em>
          </SectionHeading>
          <div className="timeline" data-reveal>
            <aside className="experience-meta">
              <div className="date">MAR 2025 — PRESENTE</div>
              <span className="experience-current">POSICIÓN ACTUAL</span>
              <p>
                Sistema Estadístico Nacional · Indicadores · Calidad del dato
              </p>
            </aside>
            <div className="experience-role">
              <p className="eyebrow">OFICINA NACIONAL DE ESTADÍSTICA</p>
              <h3>
                Técnico de levantamiento y análisis de operaciones estadísticas
              </h3>
              <p className="role-lead">
                Trabajo con el sector económico: 133 indicadores vinculados a 34
                instituciones productoras de información estadística y 44
                fuentes de datos.
              </p>
              <ol className="experience-list">
                <li>
                  <span>01</span>
                  <p>
                    Actualización de los inventarios de operaciones estadísticas
                    y registros administrativos de las instituciones del Sistema
                    Estadístico Nacional (SEN), con preparación y depuración de
                    sus bases de datos en Excel.
                  </p>
                </li>
                <li>
                  <span>02</span>
                  <p>
                    Seguimiento y actualización periódica de los indicadores
                    país de los Objetivos de Desarrollo Sostenible (ODS).
                  </p>
                </li>
                <li>
                  <span>03</span>
                  <p>
                    Evaluación de la factibilidad y consistencia de los
                    indicadores que demandan los ODS, el Plan Nacional
                    Plurianual del Sector Público, el Consenso de Montevideo y
                    la Estrategia Nacional de Desarrollo.
                  </p>
                </li>
                <li>
                  <span>04</span>
                  <p>
                    Elaboración de dashboards de indicadores, informes, manuales
                    metodológicos y manuales de uso.
                  </p>
                </li>
                <li>
                  <span>05</span>
                  <p>
                    Cruces de datos y análisis de indicadores y operaciones
                    estadísticas para dos publicaciones oficiales de 2026.
                  </p>
                </li>
              </ol>
            </div>
          </div>
        </section>

        <section id="formacion" className="section">
          <p className="eyebrow" data-reveal>
            04 / FORMACIÓN ACADÉMICA
          </p>
          <SectionHeading description="Formación universitaria y cursos enfocados en convertir fundamentos estadísticos en soluciones aplicadas.">
            Una base estadística.
            <br />
            <em>Aprendizaje continuo.</em>
          </SectionHeading>
          <div className="education-main" data-reveal>
            <span className="date">AGO 2022 — PRESENTE</span>
            <div>
              <span className="badge">ESTUDIANTE DE TÉRMINO</span>
              <h3>
                Licenciatura en Estadística
                <br />
                Mención Socioeconómica
              </h3>
              <p>Universidad Autónoma de Santo Domingo (UASD)</p>
              <p>
                Estadística descriptiva e inferencial, probabilidad y modelos de
                regresión.
              </p>
            </div>
          </div>
          <h3 className="subheading" data-reveal>
            Cursos y diplomados
          </h3>
          <div className="courses">
            {courses.map(
              ({ name, source, date, hours, file, verify }, index) => (
                <div
                  key={name}
                  data-reveal
                  style={
                    { '--delay': `${(index % 2) * 70}ms` } as CSSProperties
                  }
                >
                  <span className="course-meta">
                    {[date, hours].filter(Boolean).join(' · ')}
                  </span>
                  <h4>{name}</h4>
                  <p>{source}</p>
                  <div className="course-links">
                    <a
                      className="text-link"
                      href={'/certificados/' + file}
                      download={'Certificado-Randy-Medina-' + file}
                      aria-label={'Descargar certificado de ' + name}
                    >
                      Descargar certificado <i aria-hidden="true">↓</i>
                    </a>
                    {verify && (
                      <a
                        href={verify}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={
                          'Verificar en Udemy el certificado de ' + name
                        }
                      >
                        Verificar <i aria-hidden="true">↗</i>
                      </a>
                    )}
                  </div>
                </div>
              ),
            )}
          </div>
        </section>

        <section className="section" id="contribuciones">
          <p className="eyebrow" data-reveal>
            05 / CONTRIBUCIONES
          </p>
          <SectionHeading description="Dos publicaciones oficiales de la Oficina Nacional de Estadística para las que realicé cruces de datos y análisis de indicadores y operaciones estadísticas.">
            Herramientas al servicio
            <br />
            <em>de una contribución.</em>
          </SectionHeading>
          <div className="contributions">
            {contributions.map(
              ({ type, year, credit, title, desc, url }, index) => (
                <a
                  key={url}
                  className="contribution"
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  data-reveal
                  style={{ '--delay': `${index * 90}ms` } as CSSProperties}
                >
                  <span className="course-meta">
                    {type} · {year}
                  </span>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                  <span className="contribution-foot">
                    <span>{credit} · ONE</span>
                    <span className="text-link">
                      Ver publicación <i aria-hidden="true">↗</i>
                    </span>
                  </span>
                </a>
              ),
            )}
          </div>
          <h3 className="subheading" data-reveal>
            Capacidades
          </h3>
          <div className="stack">
            {capabilities.map(([name, description], index) => (
              <div
                key={name}
                data-reveal
                style={{ '--delay': `${index * 70}ms` } as CSSProperties}
              >
                <h4>{name}</h4>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contacto" className="section contact section-landmark">
          <p className="eyebrow" data-reveal>
            06 / CONVERSEMOS
          </p>
          <SectionHeading description="Disponible para conversar sobre análisis, estadística, visualización y sistemas de información.">
            La próxima buena pregunta
            <br />
            <em>puede empezar aquí.</em>
          </SectionHeading>
          <div className="contact-links" data-reveal>
            <a href="mailto:randymedinaa5@gmail.com">
              <span>
                <SocialIcon type="mail" /> Email
              </span>
              randymedinaa5@gmail.com <i aria-hidden="true">↗</i>
            </a>
            <a href={github} target="_blank" rel="noreferrer">
              <span>
                <SocialIcon type="github" /> GitHub
              </span>
              randymedina10 <i aria-hidden="true">↗</i>
            </a>
            <a href={linkedin} target="_blank" rel="noreferrer">
              <span>
                <SocialIcon type="linkedin" /> LinkedIn
              </span>
              randymedinaa5 <i aria-hidden="true">↗</i>
            </a>
            <a href={cvFile} download>
              <span>
                <Download aria-hidden="true" size={18} strokeWidth={1.8} /> CV
              </span>
              Descargar en PDF <i aria-hidden="true">↓</i>
            </a>
            <div>
              <span>Ubicación</span>Santo Domingo, República Dominicana
            </div>
          </div>
        </section>
      </main>

      <footer>
        <span>RANDY A. MEDINA · ANALISTA DE DATOS</span>
        <span>© 2026 · CURIOSIDAD CON MÉTODO</span>
      </footer>
      <button
        className={'back-to-top' + (showTop ? ' is-visible' : '')}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Volver arriba"
      >
        <ArrowUp aria-hidden="true" size={20} />
      </button>

      <Dialog
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) closeCase();
        }}
      >
        <DialogContent
          className="case-modal"
          showCloseButton={false}
          initialFocus={caseTitle}
        >
          {selected && (
            <>
              <p className="eyebrow">
                {selected.status} · {selected.tool}
              </p>
              <DialogTitle ref={caseTitle} tabIndex={-1} className="case-title">
                {selected.title}
              </DialogTitle>
              <DialogDescription className="case-description">
                {selected.desc}
              </DialogDescription>
              {selected.image && (
                // oxlint-disable-next-line next/no-img-element -- Static export uses a local, dimensioned case-study image.
                <img src={'/images/' + selected.image} alt={selected.alt} />
              )}
              <dl className="case-study-grid">
                <div>
                  <dt>Problema</dt>
                  <dd>{selected.problem}</dd>
                </div>
                <div>
                  <dt>Datos</dt>
                  <dd>{selected.data}</dd>
                </div>
                <div>
                  <dt>Método</dt>
                  <dd>{selected.method}</dd>
                </div>
                <div>
                  <dt>Hallazgo</dt>
                  <dd>{selected.finding}</dd>
                </div>
                <div>
                  <dt>Entregable</dt>
                  <dd>{selected.deliverable}</dd>
                </div>
                <div>
                  <dt>Limitación</dt>
                  <dd>{selected.limitation}</dd>
                </div>
                <div>
                  <dt>Tecnologías</dt>
                  <dd>{selected.technologies}</dd>
                </div>
              </dl>
              {'diagram' in selected && selected.diagram && (
                <SqlRelationshipDiagram />
              )}
              <div className="project-links">
                <a
                  className="text-link"
                  href={github + selected.repo}
                  target="_blank"
                  rel="noreferrer"
                >
                  Explorar repositorio <i aria-hidden="true">↗</i>
                </a>
                <button
                  type="button"
                  className="copy-link"
                  onClick={copyCaseLink}
                >
                  {copied ? (
                    <Check aria-hidden="true" size={15} />
                  ) : (
                    <Link2 aria-hidden="true" size={15} />
                  )}{' '}
                  <span aria-live="polite">
                    {copied ? 'Enlace copiado' : 'Copiar enlace'}
                  </span>
                </button>
                <DialogClose className="pill">Cerrar</DialogClose>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
