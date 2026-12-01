import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Briefcase, ExternalLink, Eye, X, CheckCircle2 } from 'lucide-react';
import { ClientProject, PORTFOLIO_CONFIG } from '../data/portfolio';
import { TECH_META, TechLogo } from './TechIcons';
import { SafeImage } from './SafeImage';

function getCleanPreviewText(text: string, maxChars: number): string {
  const normalized = (text || '').replace(/\s+/g, ' ').trim();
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
  text?: string;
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

export function ClientWorkSection() {
  const [selectedClientProject, setSelectedClientProject] = useState<ClientProject | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const clientProjects = Array.isArray(PORTFOLIO_CONFIG?.clientProjects)
    ? PORTFOLIO_CONFIG.clientProjects
    : [];

  const isFirstClientProject =
    selectedClientProject !== null &&
    clientProjects[0]?.id === selectedClientProject.id;

  useEffect(() => {
    if (!selectedClientProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedClientProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedClientProject]);

  return (
    <section
      id="client-work"
      className="py-12 sm:py-20 bg-[#FAF9FE] dark:bg-[#0C0D14] border-b border-violet-100/70 dark:border-zinc-800/80 overflow-x-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-100/70 dark:bg-violet-950/70 border border-violet-200/60 dark:border-violet-800/60 text-xs font-semibold text-violet-700 dark:text-violet-300 tracking-wide uppercase mb-2">
            <span>Delivered Solutions</span>
          </div>
          <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-slate-900 dark:text-slate-50 text-balance">
            Client Projects
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed text-justify [text-align-last:auto] [hyphens:none]">
            Real-world web applications designed, developed, and delivered to meet client requirements, showcasing my full-stack development experience and practical problem-solving skills.
          </p>
        </div>

        <div
          data-testid="client-projects-grid"
          className="mt-6 sm:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
        >
          {clientProjects.map((project, index) => {
            const showLiveLink = index === 0 && Boolean(project.liveUrl);
            const techList = Array.isArray(project.technologies) ? project.technologies : [];

            return (
              <motion.article
                key={project.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.35, delay: (index % 3) * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className={`flex min-w-0 ${index === 0 ? 'md:col-span-2 lg:col-span-2' : ''}`}
              >
                <div className="group w-full min-w-0 rounded-3xl border border-violet-100/90 dark:border-zinc-800 bg-white dark:bg-zinc-900/95 overflow-hidden flex flex-col shadow-sm shadow-violet-950/3 transition-all duration-300 hover:border-violet-300 dark:hover:border-violet-600/60 hover:shadow-lg hover:shadow-violet-950/6 dark:hover:shadow-black/40">
                  <div
                    className={`w-full overflow-hidden bg-zinc-950 border-b border-violet-100/70 dark:border-zinc-800 ${
                      index === 0 ? 'aspect-video sm:aspect-[21/10]' : 'aspect-video'
                    }`}
                  >
                    <SafeImage
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      fallbackTitle={project.title}
                    />
                  </div>

                  <div className="p-5 sm:p-6 flex-1 flex flex-col min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-semibold bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 border border-violet-200/50 dark:border-violet-800/60">
                        <Briefcase className="w-3 h-3" aria-hidden="true" />
                        <span>{project.clientLabel}</span>
                      </span>
                      <span className="text-slate-500 dark:text-slate-400 font-medium">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display font-bold text-lg sm:text-xl text-slate-900 dark:text-slate-50 leading-snug tracking-tight text-justify [text-align-last:auto] [hyphens:none] break-words">
                      {project.title}
                    </h3>

                    <div className="mt-2.5 flex-1 min-w-0">
                      <ExpandableParagraph text={project.shortDescription} charLimit={120} />
                    </div>

                    <div className="mt-4 pt-4 border-t border-violet-100/60 dark:border-zinc-800 flex flex-wrap items-center gap-2">
                      {techList.map((tech) => (
                        <span
                          key={tech}
                          title={TECH_META[tech]?.label || tech}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-violet-50/50 dark:bg-zinc-800/70 border border-violet-100/60 dark:border-zinc-700/60 text-xs font-medium text-slate-700 dark:text-slate-300"
                        >
                          <TechLogo tech={tech} className="w-3.5 h-3.5 shrink-0" />
                          <span className="inline">{TECH_META[tech]?.label || tech}</span>
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 pt-4 border-t border-violet-100/60 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2.5">
                      <div className="flex flex-wrap items-center gap-2">
                        {showLiveLink && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white text-xs font-semibold shadow-xs shadow-violet-500/20 transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                          >
                            <span>Live Website</span>
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedClientProject(project)}
                        aria-label={`View case study details for ${project.title}`}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-violet-700 dark:text-violet-300 hover:bg-violet-50 dark:hover:bg-violet-950/50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                      >
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>View Details</span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Client Case Study Modal */}
      <AnimatePresence>
        {selectedClientProject && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="client-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-hidden"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedClientProject(null)}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
            />
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-3xl border border-violet-100/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl shadow-violet-950/15"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border-b border-violet-100/80 dark:border-zinc-800">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-violet-600 dark:text-violet-400">
                    {selectedClientProject.clientLabel} · {selectedClientProject.category}
                  </p>
                  <h3
                    id="client-modal-title"
                    className="font-display font-bold text-lg sm:text-xl text-slate-900 dark:text-slate-50 truncate"
                  >
                    {selectedClientProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedClientProject(null)}
                  aria-label="Close client case study"
                  className="w-9 h-9 shrink-0 rounded-xl border border-violet-100 dark:border-zinc-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-violet-50 dark:hover:bg-zinc-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                <div className="aspect-video rounded-2xl overflow-hidden border border-violet-100/80 dark:border-zinc-800 bg-zinc-950">
                  <SafeImage
                    src={selectedClientProject.image}
                    alt={selectedClientProject.title}
                    className="w-full h-full object-cover object-center"
                    fallbackTitle={selectedClientProject.title}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                  <div className="rounded-2xl border border-violet-100/70 dark:border-zinc-800 bg-[#FAF9FE] dark:bg-zinc-950/60 p-4 min-w-0">
                    <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      My Role
                    </h4>
                    <p className="mt-1.5 text-sm font-semibold text-slate-900 dark:text-slate-100 text-justify [text-align-last:auto] [hyphens:none] break-words">
                      {selectedClientProject.role}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-violet-100/70 dark:border-zinc-800 bg-[#FAF9FE] dark:bg-zinc-950/60 p-4 min-w-0">
                    <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Project Delivery
                    </h4>
                    <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-300 text-justify [text-align-last:auto] [hyphens:none] break-words">
                      {selectedClientProject.delivery}
                    </p>
                  </div>
                </div>

                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-1.5">
                    Client Project Overview
                  </h4>
                  <ExpandableParagraph text={selectedClientProject.overview} charLimit={180} />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                  <div className="rounded-2xl border border-violet-100/80 dark:border-zinc-800 bg-[#FAF9FE] dark:bg-zinc-950/60 p-4 min-w-0">
                    <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-2">
                      Client Requirement
                    </h4>
                    <ExpandableParagraph text={selectedClientProject.clientRequirement} charLimit={110} />
                  </div>
                  <div className="rounded-2xl border border-violet-100/80 dark:border-zinc-800 bg-[#FAF9FE] dark:bg-zinc-950/60 p-4 min-w-0">
                    <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-2">
                      Project Objective
                    </h4>
                    <ExpandableParagraph text={selectedClientProject.objective} charLimit={110} />
                  </div>
                </div>

                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    Features Developed
                  </h4>
                  <ul className="mt-2.5 space-y-2">
                    {(Array.isArray(selectedClientProject.features) ? selectedClientProject.features : []).map(
                      (feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-violet-600 dark:text-violet-400 mt-1 shrink-0"
                            aria-hidden="true"
                          />
                          <span className="min-w-0 text-justify [text-align-last:auto] [hyphens:none] break-words">
                            {feature}
                          </span>
                        </li>
                      )
                    )}
                  </ul>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                  <div className="rounded-2xl border border-violet-100/80 dark:border-zinc-800 bg-[#FAF9FE] dark:bg-zinc-950/60 p-4 min-w-0">
                    <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-2">
                      Challenges
                    </h4>
                    <ExpandableParagraph text={selectedClientProject.challenges} charLimit={110} />
                  </div>
                  <div className="rounded-2xl border border-violet-100/80 dark:border-zinc-800 bg-[#FAF9FE] dark:bg-zinc-950/60 p-4 min-w-0">
                    <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-2">
                      Solution
                    </h4>
                    <ExpandableParagraph text={selectedClientProject.solution} charLimit={110} />
                  </div>
                </div>

                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-2.5">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2.5">
                    {(Array.isArray(selectedClientProject.technologies)
                      ? selectedClientProject.technologies
                      : []
                    ).map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-violet-100/90 dark:border-zinc-800 bg-[#FAF9FE] dark:bg-zinc-950/60 text-xs font-semibold text-slate-800 dark:text-slate-200"
                      >
                        <TechLogo tech={tech} className="w-4 h-4" />
                        <span>{TECH_META[tech]?.label || tech}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {isFirstClientProject && selectedClientProject.liveUrl && (
                  <div className="pt-4 border-t border-violet-100/80 dark:border-zinc-800 flex flex-wrap items-center gap-3">
                    <a
                      href={selectedClientProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white text-sm font-semibold shadow-sm shadow-violet-500/25 transition-all"
                    >
                      <span>Visit Live Website</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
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