import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Calendar, MapPin } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';
import { TECH_META, TechLogo } from './TechIcons';

function isImagePath(value?: string): boolean {
  if (!value) return false;
  const trimmed = value.trim();
  return (
    trimmed.startsWith('/') ||
    trimmed.startsWith('./') ||
    trimmed.startsWith('../') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    /\.(png|jpe?g|webp|gif|svg)$/i.test(trimmed)
  );
}

function getFallbackInitials(company: string, logoInitials?: string): string {
  if (logoInitials && !isImagePath(logoInitials)) {
    return logoInitials.trim().slice(0, 3).toUpperCase();
  }
  const words = (company || '')
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (words.length === 0) return 'EX';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

function CompanyBadge({
  logoInitials,
  company,
  className = '',
}: {
  logoInitials?: string;
  logoAccent?: string;
  company: string;
  className?: string;
}) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [logoInitials]);

  if (isImagePath(logoInitials) && !imgError) {
    return (
      <img
        src={logoInitials}
        alt={`${company} logo`}
        onError={() => setImgError(true)}
        className={`rounded-xl object-contain bg-white p-1 border border-[#E5E5EF] overflow-hidden ${className}`}
      />
    );
  }

  return (
    <span
      className={`rounded-xl font-display font-bold text-xs flex items-center justify-center bg-white text-[#1C1C2E] border border-[#E5E5EF] overflow-hidden select-none ${className}`}
    >
      {getFallbackInitials(company, logoInitials)}
    </span>
  );
}

function getCleanPreviewText(text: string, maxChars: number): string {
  const normalized = (text || '').replace(/\s+/g, ' ').trim();
  if (normalized.length <= maxChars) return normalized;

  const sliced = normalized.slice(0, maxChars);
  const lastSpace = sliced.lastIndexOf(' ');
  const cleanCut = lastSpace > 40 ? sliced.slice(0, lastSpace) : sliced;
  return `${cleanCut.trimEnd()}...`;
}

function ExpandableSummary({
  text,
  charLimit = 150,
}: {
  text?: string;
  charLimit?: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const safeText = (text || '').replace(/\s+/g, ' ').trim();
  const canToggle = safeText.length > charLimit;
  const previewText = canToggle ? getCleanPreviewText(safeText, charLimit) : safeText;

  return (
    <div className="mt-4 min-w-0">
      <p className="text-sm sm:text-base text-[#77788B] leading-relaxed tracking-normal text-justify [text-align-last:auto] [hyphens:none] break-words">
        {expanded || !canToggle ? safeText : previewText}
      </p>
      {canToggle && (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="mt-2 inline-flex items-center text-xs font-semibold text-[#7C6CF2] hover:text-[#6058d8] underline-offset-2 hover:underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C6CF2] rounded"
        >
          {expanded ? 'Read Less' : 'Read More'}
        </button>
      )}
    </div>
  );
}

export function ExperienceSection() {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const prefersReducedMotion = useReducedMotion();

  const experiences = (Array.isArray(PORTFOLIO_CONFIG?.experiences)
    ? PORTFOLIO_CONFIG.experiences
    : []
  ).filter((_, idx) => idx !== 2);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="experience"
      className="py-16 sm:py-24 bg-white border-b border-[#E5E5EF]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8E4FF] border border-[#7C6CF2]/20 text-xs font-semibold text-[#7C6CF2] tracking-wide uppercase mb-2">
            <span>Experience</span>
          </div>
          <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-[#1C1C2E] text-balance">
            Internships & Work Experience
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#77788B] leading-relaxed text-justify [text-align-last:auto] [hyphens:none]">
            My journey includes working on real-world projects, developing web applications, implementing new features, and gaining hands-on experience in full-stack development.
          </p>
        </div>

        {/* Vertical Timeline on Desktop / Stacked Cards on Mobile */}
        <div className="mt-12 relative">
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-6 top-2 bottom-2 w-0.5 bg-gradient-to-b from-[#7C6CF2] via-[#8BB8FF] to-transparent"
          />

          <div data-testid="experience-timeline" className="space-y-8">
            {experiences.map((exp, idx) => {
              const isExpanded = Boolean(expandedIds[exp.id]);
              return (
                <motion.article
                  key={exp.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="relative md:pl-16"
                >
                  {/* Timeline Node */}
                  <div
                    aria-hidden="true"
                    className="hidden md:flex absolute left-0 top-6 w-12 h-12 rounded-2xl border border-[#E5E5EF] bg-white items-center justify-center shadow-sm shadow-[#7C6CF2]/5"
                  >
                    <CompanyBadge
                      logoInitials={exp.logoInitials}
                      logoAccent={exp.logoAccent}
                      company={exp.company}
                      className="w-9 h-9"
                    />
                  </div>

                  <div className="rounded-3xl border border-[#E5E5EF] bg-[#F5F5FA]/55 p-5 sm:p-7 shadow-xs transition-all duration-200 hover:border-[#7C6CF2]/30 hover:bg-white hover:shadow-md hover:shadow-[#7C6CF2]/5">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <CompanyBadge
                          logoInitials={exp.logoInitials}
                          logoAccent={exp.logoAccent}
                          company={exp.company}
                          className="md:hidden w-10 h-10 shrink-0"
                        />
                        <div>
                          <h3 className="font-display font-bold text-lg sm:text-xl text-[#1C1C2E]">
                            {exp.role}
                          </h3>
                          <p className="text-sm font-semibold text-[#7C6CF2] mt-0.5">
                            {exp.company}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#77788B] font-mono tabular-nums bg-white border border-[#E5E5EF] px-3 py-1.5 rounded-xl self-start">
                        <span className="inline-flex items-center gap-1.5 font-medium">
                          <Calendar className="w-3.5 h-3.5 text-[#7C6CF2]" aria-hidden="true" />
                          <span>
                            {exp.startDate} — {exp.endDate}
                          </span>
                        </span>
                        <span className="text-[#E5E5EF]" aria-hidden="true">·</span>
                        <span>{exp.duration}</span>
                        <span className="text-[#E5E5EF]" aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 font-sans font-medium">
                          <MapPin className="w-3.5 h-3.5 text-[#7C6CF2]" aria-hidden="true" />
                          <span>{exp.location}</span>
                        </span>
                      </div>
                    </div>

                    {/* Line-to-line Summary with Read More / Read Less */}
                    <ExpandableSummary text={exp.summary} charLimit={150} />

                    {/* Tech Stack Icons */}
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-[#E5E5EF] text-xs font-medium text-[#1C1C2E]"
                        >
                          <TechLogo tech={tech} className="w-3.5 h-3.5 shrink-0" />
                          <span>{TECH_META[tech].label}</span>
                        </span>
                      ))}
                    </div>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          id={`exp-details-${exp.id}`}
                          initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                          className="mt-5 pt-5 border-t border-[#E5E5EF] grid grid-cols-1 lg:grid-cols-3 gap-6 text-sm"
                        >
                          <div>
                            <h4 className="font-bold text-xs uppercase tracking-wider text-[#1C1C2E] mb-2.5">
                              Responsibilities
                            </h4>
                            <ul className="space-y-2 text-[#77788B]">
                              {exp.responsibilities.map((item) => (
                                <li key={item} className="flex items-start gap-2">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#7C6CF2] mt-2 shrink-0" />
                                  <span className="text-justify [text-align-last:auto] [hyphens:none] break-words">
                                    {item}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h4 className="font-bold text-xs uppercase tracking-wider text-[#1C1C2E] mb-2.5">
                              Key Contributions
                            </h4>
                            <ul className="space-y-2 text-[#77788B]">
                              {exp.keyContributions.map((item) => (
                                <li key={item} className="flex items-start gap-2">
                                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                                  <span className="text-justify [text-align-last:auto] [hyphens:none] break-words">
                                    {item}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h4 className="font-bold text-xs uppercase tracking-wider text-[#1C1C2E] mb-2.5">
                              Learnings
                            </h4>
                            <ul className="space-y-2 text-[#77788B]">
                              {exp.learnings.map((item) => (
                                <li key={item} className="flex items-start gap-2">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#8BB8FF] mt-2 shrink-0" />
                                  <span className="text-justify [text-align-last:auto] [hyphens:none] break-words">
                                    {item}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Clean text-link Show More / Show Less details */}
                    <button
                      type="button"
                      onClick={() => toggleExpand(exp.id)}
                      aria-expanded={isExpanded}
                      aria-controls={`exp-details-${exp.id}`}
                      className="mt-5 text-xs font-semibold text-[#7C6CF2] hover:text-[#6058d8] underline-offset-2 hover:underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C6CF2] rounded"
                    >
                      {isExpanded ? 'Hide Details' : 'Show Details'}
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}