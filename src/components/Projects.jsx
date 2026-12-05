import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { projectFilters, projectsData } from '../data/projects';
import { BlueprintFrame, BlueprintTypewriter, SectionEyebrow } from './BlueprintPrimitives';

const EASE = [0.22, 1, 0.36, 1];

function ProjectBrowserFrame({ project, activeImageSrc, activeAlt }) {
  const imageSrc = activeImageSrc || project.coverImage;
  const altText = activeAlt || `${project.title} preview`;

  return (
    <div className="w-full aspect-[16/10] rounded-xl bg-[#070708] border border-[var(--border)] overflow-hidden flex flex-col shadow-2xl">
      {/* macOS Top Bar */}
      <div className="h-8 px-3.5 bg-[#0d0d10] border-b border-[var(--border)] flex items-center justify-between shrink-0">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-[#e32b3c]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#34d399]" />
        </div>
        <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#a09c9a] truncate">
          {project.frameLabel}
        </span>
      </div>

      {/* Real Screenshot Preview */}
      <div className="relative flex-1 overflow-hidden bg-[#060608]">
        <img
          src={imageSrc}
          alt={altText}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-top"
        />
      </div>
    </div>
  );
}

function ProjectModal({ project, motionEnabled, onClose }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    setActiveSlide(0);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  const gallery = project?.gallery || [];
  const currentShot = gallery[activeSlide] || {
    src: project?.coverImage,
    caption: project?.title,
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={onClose}
          initial={motionEnabled ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          exit={motionEnabled ? { opacity: 0 } : undefined}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[220] bg-[#020203]/88 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={motionEnabled ? { opacity: 0, y: 18, scale: 0.97 } : false}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={motionEnabled ? { opacity: 0, y: 12, scale: 0.97 } : undefined}
            transition={{ duration: 0.28, ease: EASE }}
            className="w-full max-w-[820px] bg-[#101012] border border-[var(--border-strong)] rounded-[20px] p-5 sm:p-7 max-h-[90vh] overflow-y-auto shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[0.72rem] font-bold uppercase tracking-[0.1em] bg-[#f2efeb]/[0.05] border border-[var(--border)] text-[#d6d2ce]">
                  {project.category} · {project.year}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-3 font-display-anton text-[clamp(2rem,4vw,2.75rem)] leading-none text-[#f2efeb]"
                >
                  {project.displayTitle}
                </h3>
                <p className="mt-1 text-sm text-[#ff6b78] font-semibold">{project.subtitle}</p>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="w-11 h-11 rounded-full bg-[#16161a] border border-[var(--border-strong)] inline-flex items-center justify-center text-[#f2efeb] hover:border-[#e32b3c] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Primary Gallery Preview */}
            <div className="mt-5">
              <ProjectBrowserFrame
                project={project}
                activeImageSrc={currentShot.src}
                activeAlt={`${project.title} — ${currentShot.caption}`}
              />
              {currentShot.caption && (
                <p className="mt-2 text-xs text-[#a09c9a] text-center">{currentShot.caption}</p>
              )}

              {/* Interactive Screenshot Switcher */}
              {gallery.length > 1 && (
                <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1">
                  {gallery.map((shot, idx) => {
                    const selected = idx === activeSlide;
                    return (
                      <button
                        key={shot.src}
                        type="button"
                        onClick={() => setActiveSlide(idx)}
                        aria-label={`View screenshot: ${shot.caption}`}
                        className={`relative shrink-0 w-28 sm:w-32 aspect-[16/10] rounded-lg overflow-hidden border transition-all cursor-pointer ${
                          selected
                            ? 'border-[#e32b3c] ring-2 ring-[#e32b3c]/40'
                            : 'border-[var(--border)] opacity-65 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={shot.src}
                          alt={shot.caption}
                          loading="lazy"
                          className="w-full h-full object-cover object-top"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <p className="text-[0.72rem] font-bold uppercase tracking-[0.14em] text-[#a09c9a]">
                  ROLE
                </p>
                <p className="mt-1 text-[0.98rem] text-[#f2efeb] font-medium">{project.role}</p>
              </div>

              <div>
                <p className="text-[0.72rem] font-bold uppercase tracking-[0.14em] text-[#a09c9a]">
                  OVERVIEW
                </p>
                <p className="mt-1 text-[0.96rem] text-[#d6d2ce] leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div>
                <p className="text-[0.72rem] font-bold uppercase tracking-[0.14em] text-[#a09c9a] mb-2">
                  KEY HIGHLIGHTS
                </p>
                <ul className="grid sm:grid-cols-2 gap-2.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs sm:text-sm text-[#d6d2ce] bg-[#16161a] border border-[var(--border)] rounded-xl px-3.5 py-2.5"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#e32b3c] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-[0.72rem] font-bold uppercase tracking-[0.14em] text-[#a09c9a] mb-2.5">
                  STACK &amp; TOOLS
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tech) => (
                    <span
                      key={tech}
                      className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#f2efeb]/[0.04] border border-[var(--border)] text-[#f2efeb]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {(project.liveUrl || project.sourceUrl) && (
                <div className="pt-4 border-t border-[var(--border)] flex flex-wrap items-center gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary-pill px-5 text-sm"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Live Site</span>
                    </a>
                  )}
                  {project.sourceUrl && (
                    <a
                      href={project.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline-pill px-5 text-sm"
                    >
                      <Github className="w-4 h-4" />
                      <span>View Repository</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Projects({ motionEnabled }) {
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [query, setQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);
  const returnFocusRef = useRef(null);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projectsData.filter((project) => {
      const matchesFilter = activeFilter === 'ALL' || project.category === activeFilter;
      if (!matchesFilter) return false;
      if (!q) return true;

      const searchable = [
        project.title,
        project.subtitle,
        project.role,
        project.description,
        ...project.tools,
      ]
        .join(' ')
        .toLowerCase();
      return searchable.includes(q);
    });
  }, [activeFilter, query]);

  const openModal = (project, triggerEl) => {
    returnFocusRef.current = triggerEl || document.activeElement;
    setSelectedProject(project);
  };

  const closeModal = () => {
    setSelectedProject(null);
    setTimeout(() => {
      returnFocusRef.current?.focus?.();
    }, 0);
  };

  const resetFilters = () => {
    setActiveFilter('ALL');
    setQuery('');
  };

  return (
    <section id="work" className="py-20 sm:py-24 relative z-10">
      <div className="site-container">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
          <div>
            <SectionEyebrow>SELECTED WORK</SectionEyebrow>
            <h2 className="font-display-anton text-[clamp(2.25rem,5vw,3.65rem)] leading-[0.96] text-[#f2efeb]">
              <BlueprintTypewriter
                text="WORK THAT"
                accentText="SPEAKS."
                motionEnabled={motionEnabled}
                label="TEXT"
                speed={26}
              />
            </h2>
          </div>
          <p className="max-w-[440px] text-[0.95rem] text-[#a09c9a] leading-relaxed">
            Real-world systems shipped and presented—from Smart India Hackathon mandi automation to
            a live exam preparation platform.
          </p>
        </div>

        {/* Filter Pills & Search Input */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap items-center gap-2">
            {projectFilters.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`min-h-[44px] px-4 rounded-full text-[0.76rem] font-bold uppercase tracking-[0.09em] transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#e32b3c]/15 border border-[#e32b3c] text-[#f2efeb]'
                      : 'bg-[#101012] border border-[var(--border)] text-[#a09c9a] hover:text-[#f2efeb] hover:border-[var(--border-strong)]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-[300px]">
            <Search
              className="w-4 h-4 text-[#a09c9a] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, stack, or role..."
              aria-label="Search projects"
              className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-full bg-[#101012] border border-[var(--border)] text-sm text-[#f2efeb] placeholder:text-[#a09c9a] focus:outline-none focus:border-[#e32b3c] transition-colors"
            />
          </div>
        </div>

        {/* 2-Column Projects Grid or Empty State */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-[20px] border border-dashed border-[var(--border-strong)] bg-[#101012]/70 p-10 text-center">
            <Sparkles className="w-6 h-6 text-[#e32b3c] mx-auto mb-2" />
            <p className="text-base font-semibold text-[#f2efeb]">No matching projects found</p>
            <p className="text-sm text-[#a09c9a] mt-1">
              Try clearing your search or switching back to all categories.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 btn-outline-pill px-5 text-xs uppercase tracking-wider cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((project, idx) => (
              <article
                key={project.id}
                className="group surface-card overflow-hidden transition-transform duration-200 hover:-translate-y-[3px] hover:border-[var(--border-strong)] flex flex-col"
              >
                {/* Top Media Frame */}
                <div className="relative p-4 sm:p-5 bg-[radial-gradient(circle_at_20%_15%,rgba(37,99,235,0.14),transparent_60%),radial-gradient(circle_at_85%_80%,rgba(227,43,60,0.14),transparent_60%),#09090b] border-b border-[var(--border)]">
                  <BlueprintFrame label="IMAGE" motionEnabled={motionEnabled} delay={idx * 0.08}>
                    <div className="transition-transform duration-300 group-hover:scale-[1.015]">
                      <ProjectBrowserFrame project={project} />
                    </div>
                  </BlueprintFrame>
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <div className="flex items-center justify-between gap-3 text-[0.8rem] text-[#a09c9a]">
                      <span>{project.role}</span>
                      <span className="font-semibold text-[#d6d2ce]">
                        {project.year} • {project.gallery.length} Screens
                      </span>
                    </div>

                    <div className="mt-2.5">
                      <BlueprintFrame
                        label="FRAME"
                        motionEnabled={motionEnabled}
                        delay={0.1 + idx * 0.08}
                        wipe="horizontal"
                        className="inline-block"
                      >
                        <h3 className="font-display-anton text-[clamp(1.75rem,2.7vw,2.15rem)] leading-none text-[#f2efeb]">
                          {project.displayTitle}
                        </h3>
                      </BlueprintFrame>
                    </div>

                    <p className="mt-2.5 text-[0.92rem] text-[#a09c9a] leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {project.tools.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-full text-[0.76rem] font-semibold bg-[#f2efeb]/[0.04] border border-[var(--border)] text-[#d6d2ce]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={(e) => openModal(project, e.currentTarget)}
                        className="btn-outline-pill px-4 text-[0.82rem] cursor-pointer"
                      >
                        <span>Project Details &amp; Gallery</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary-pill px-4 text-[0.82rem]"
                        >
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Live Site</span>
                        </a>
                      )}

                      {project.sourceUrl && (
                        <a
                          href={project.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-outline-pill px-4 text-[0.82rem]"
                        >
                          <Github className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        motionEnabled={motionEnabled}
        onClose={closeModal}
      />
    </section>
  );
}
