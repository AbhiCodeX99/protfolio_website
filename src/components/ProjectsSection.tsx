import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Eye, X, CheckCircle2 } from 'lucide-react';
import { FeaturedProject, PORTFOLIO_CONFIG } from '../data/portfolio';
import { filterItemsByCategory } from '../utils/portfolioHelpers';
import { TECH_META, TechLogo } from './TechIcons';
import { SafeImage } from './SafeImage';
import { TiltCard } from './TiltCard';

const CATEGORIES = ['All', 'Full Stack', 'Frontend', 'Backend & API', 'Game Development'];

function getTechLabel(rawTech: string): string {
  const metaMap = TECH_META as Record<string, { label?: string } | undefined>;
  const normalized = (rawTech || '').trim().toLowerCase();
  return metaMap[rawTech]?.label || metaMap[normalized]?.label || rawTech;
}

function getCleanPreviewText(text: string, maxChars: number): string {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (normalized.length <= maxChars) return normalized;

  const sliced = normalized.slice(0, maxChars);
  const lastSpace = sliced.lastIndexOf(' ');
  const cleanCut = lastSpace > 40 ? sliced.slice(0, lastSpace) : sliced;
  return `${cleanCut.trimEnd()}...`;
}

function ExpandableParagraph({
  text,
  charLimit = 140,
  className = '',
}: {
  text: string;
  charLimit?: number;
  className?: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const safeText = (text || '').replace(/\s+/g, ' ').trim();
  const canToggle = safeText.length > charLimit;
  const previewText = canToggle ? getCleanPreviewText(safeText, charLimit) : safeText;

  return (
    <div className="min-w-0">
      <p
        className={`text-sm text-slate-600 dark:text-slate-300 leading-relaxed tracking-normal text-justify [text-align-last:auto] [hyphens:none] break-words ${className}`}
      >
        {expanded || !canToggle ? safeText : previewText}
      </p>
      {canToggle && (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="mt-2 inline-flex items-center text-xs font-semibold text-violet-600 dark:text-violet-400 hover:text-violet-700 dark:hover:text-violet-300 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded"
        >
          {expanded ? 'Read less' : 'Read more'}
        </button>
      )}
    </div>
  );
}

function ProjectCard({
  project,
  index,
  isHeroProject,
  prefersReducedMotion,
  onSelectProject,
}: {
  project: FeaturedProject;
  index: number;
  isHeroProject: boolean;
  prefersReducedMotion: boolean | null;
  onSelectProject: (project: FeaturedProject) => void;
}) {
  const techList = Array.isArray(project.technologies) ? project.technologies : [];

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.35, delay: (index % 3) * 0.04, ease: [0.16, 1, 0.3, 1] }}
      className={`flex min-w-0 ${isHeroProject ? 'md:col-span-2 xl:col-span-2' : ''}`}
    >
      <TiltCard maxTilt={3} className="w-full h-full flex min-w-0">
        <div className="group w-full h-full min-w-0 rounded-3xl border border-violet-100/90 dark:border-zinc-800 bg-white dark:bg-zinc-900/95 overflow-hidden flex flex-col shadow-sm shadow-violet-950/3 transition-all duration-300 hover:border-violet-300 dark:hover:border-violet-600/60 hover:shadow-xl hover:shadow-violet-950/6 dark:hover:shadow-black/40">
          {/* Thumbnail */}
          <div
            className={`w-full overflow-hidden bg-violet-50/50 dark:bg-zinc-800 border-b border-violet-100/70 dark:border-zinc-800 ${
              isHeroProject ? 'aspect-video sm:aspect-[21/10]' : 'aspect-video'
            }`}
          >
            <SafeImage
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              fallbackTitle={project.title}
            />
          </div>

          {/* Body */}
          <div className="p-5 sm:p-6 flex-1 flex flex-col min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full font-semibold bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 border border-violet-200/50 dark:border-violet-800/60">
                {project.category}
              </span>
              {project.featured && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full font-medium bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-200/50 dark:border-amber-800/50">
                  Featured
                </span>
              )}
            </div>

            <h3 className="mt-3 font-display font-bold text-lg sm:text-xl text-slate-900 dark:text-slate-50 leading-snug tracking-tight text-justify [text-align-last:auto] [hyphens:none] break-words">
              {project.title}
            </h3>

            {/* Card Description: Read more / Read less across phone, tablet, and laptop */}
            <div className="mt-2.5 flex-1 min-w-0">
              <ExpandableParagraph text={project.shortDescription} charLimit={120} />
            </div>

            {/* Colorful Tech Icons */}
            <div className="mt-4 pt-4 pb-4 border-t border-violet-100/60 dark:border-zinc-800/80 flex flex-wrap items-center gap-2">
              {techList.map((tech) => {
                const label = getTechLabel(tech);
                return (
                  <span
                    key={tech}
                    title={label}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-violet-50/50 dark:bg-zinc-800/70 border border-violet-100/60 dark:border-zinc-700/60 text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    <TechLogo tech={tech as never} className="w-3.5 h-3.5 shrink-0" />
                    <span className="inline">{label}</span>
                  </span>
                );
              })}
            </div>

            {/* Action Row */}
            <div className="mt-auto pt-5 border-t border-violet-100/60 dark:border-zinc-800/80 flex flex-wrap items-center justify-between gap-2.5">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`GitHub repository for ${project.title}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-violet-200/80 dark:border-zinc-700 bg-white dark:bg-zinc-800/60 hover:bg-violet-50/60 dark:hover:bg-zinc-800 text-slate-800 dark:text-slate-100 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                >
                  <TechLogo tech="github" className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
              )}

              <button
                type="button"
                onClick={() => onSelectProject(project)}
                aria-label={`View details for ${project.title}`}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-violet-700 dark:text-violet-300 hover:bg-violet-50 dark:hover:bg-violet-950/50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
              >
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                <span>View Details</span>
              </button>
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.article>
  );
}

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<FeaturedProject | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const allProjects = Array.isArray(PORTFOLIO_CONFIG?.featuredProjects)
    ? PORTFOLIO_CONFIG.featuredProjects
    : [];
  const filteredProjects = filterItemsByCategory(allProjects, selectedCategory);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject]);

  return (
    <section
      id="projects"
      className="py-10 sm:py-20 bg-white dark:bg-[#0C0D14] border-b border-violet-100/70 dark:border-zinc-800/80 overflow-x-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-100/70 dark:bg-violet-950/70 border border-violet-200/60 dark:border-violet-800/60 text-xs font-semibold text-violet-700 dark:text-violet-300 tracking-wide uppercase mb-2">
              <span>My Projects</span>
            </div>
            <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-slate-900 dark:text-slate-50 text-balance">
              Featured Projects
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed text-justify [text-align-last:auto] [hyphens:none]">
              Explore my projects, showcasing my full-stack development skills, creativity, and passion for building modern, interactive, and real-world applications.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex items-center gap-1.5 sm:gap-2 p-1.5 sm:p-2 pr-3 sm:pr-4 after:content-[''] after:w-2 after:shrink-0 rounded-2xl bg-violet-50/90 dark:bg-zinc-900 border border-violet-100/80 dark:border-zinc-800 w-full sm:w-auto max-w-full overflow-x-auto self-start lg:self-end shadow-xs [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-2.5 sm:px-3.5 py-1.5 rounded-xl text-[11px] sm:text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
                    active
                      ? 'bg-white dark:bg-zinc-800 text-violet-700 dark:text-violet-300 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Project Cards */}
        <div
          data-testid="featured-projects-grid"
          className="mt-6 sm:mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6"
        >
          {filteredProjects.map((project, index) => {
            const isHeroProject = selectedCategory === 'All' && index === 0;
            return (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                isHeroProject={isHeroProject}
                prefersReducedMotion={prefersReducedMotion}
                onSelectProject={setActiveProject}
              />
            );
          })}
        </div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {activeProject && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-hidden"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveProject(null)}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
            />
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-3xl max-h-[88vh] flex flex-col overflow-hidden rounded-3xl border border-violet-100/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl shadow-violet-950/15"
            >
              <div className="shrink-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border-b border-violet-100/80 dark:border-zinc-800">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-violet-600 dark:text-violet-400">
                    {activeProject.category}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="font-display font-bold text-lg sm:text-xl text-slate-900 dark:text-slate-50 truncate"
                  >
                    {activeProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project details"
                  className="w-9 h-9 shrink-0 rounded-xl border border-violet-100 dark:border-zinc-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-violet-50 dark:hover:bg-zinc-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 space-y-6 overflow-y-auto [scrollbar-gutter:stable]">
                <div className="w-full max-h-[420px] flex items-center justify-center overflow-hidden rounded-2xl border border-violet-100/80 dark:border-zinc-800 bg-violet-50/50 dark:bg-zinc-950/70 p-2 sm:p-3">
                  <SafeImage
                    src={activeProject.image}
                    alt={activeProject.title}
                    className="max-h-[396px] w-auto max-w-full object-contain rounded-xl"
                    fallbackTitle={activeProject.title}
                  />
                </div>

                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-1.5">
                    Overview &amp; Objective
                  </h4>
                  <ExpandableParagraph
                    text={`${activeProject.detailedDescription || ''} ${activeProject.objective || ''}`}
                    charLimit={180}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                  <div className="rounded-2xl border border-violet-100/80 dark:border-zinc-800 bg-[#FAF9FE] dark:bg-zinc-950/60 p-4 min-w-0">
                    <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-2">
                      Key Challenges
                    </h4>
                    <ExpandableParagraph text={activeProject.challenges} charLimit={110} />
                  </div>
                  <div className="rounded-2xl border border-violet-100/80 dark:border-zinc-800 bg-[#FAF9FE] dark:bg-zinc-950/60 p-4 min-w-0">
                    <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-2">
                     Solutions
                    </h4>
                    <ExpandableParagraph text={activeProject.solutions} charLimit={110} />
                  </div>
                </div>

                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    Key Features Implemented
                  </h4>
                  <ul className="mt-2.5 space-y-2">
                    {(Array.isArray(activeProject.features) ? activeProject.features : []).map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-violet-600 dark:text-violet-400 mt-1 shrink-0"
                          aria-hidden="true"
                        />
                        <span className="min-w-0 text-justify [text-align-last:auto] [hyphens:none] break-words">
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-2.5">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2.5">
                    {(Array.isArray(activeProject.technologies) ? activeProject.technologies : []).map(
                      (tech) => {
                        const label = getTechLabel(tech);
                        return (
                          <span
                            key={tech}
                            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-violet-100/90 dark:border-zinc-800 bg-[#FAF9FE] dark:bg-zinc-950/60 text-xs font-semibold text-slate-800 dark:text-slate-200"
                          >
                            <TechLogo tech={tech as never} className="w-4 h-4" />
                            <span>{label}</span>
                          </span>
                        );
                      }
                    )}
                  </div>
                </div>

                {activeProject.githubUrl && (
                  <div className="pt-4 border-t border-violet-100/80 dark:border-zinc-800 flex flex-wrap items-center gap-3">
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-violet-200/80 dark:border-zinc-700 hover:bg-violet-50 dark:hover:bg-zinc-800 text-slate-800 dark:text-slate-100 text-sm font-semibold transition-colors"
                    >
                      <TechLogo tech="github" className="w-4 h-4" />
                      <span>View GitHub Source</span>
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}