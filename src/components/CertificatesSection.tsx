import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { X } from 'lucide-react';
import { CertificateItem, PORTFOLIO_CONFIG } from '../data/portfolio';
import { TECH_META, TechLogo, TechKey } from './TechIcons';
import { SafeImage } from './SafeImage';
import { TiltCard } from './TiltCard';

function resolveToolKey(label: string): TechKey | null {
  const normalized = (label || '').trim().toLowerCase();
  if (!normalized) return null;

  if (normalized in TECH_META) {
    return normalized as TechKey;
  }

  const keys = Object.keys(TECH_META) as TechKey[];
  for (const key of keys) {
    const metaLabel = TECH_META[key]?.label?.toLowerCase() || '';
    if (
      normalized === metaLabel ||
      normalized.includes(key.toLowerCase()) ||
      (metaLabel && normalized.includes(metaLabel))
    ) {
      return key;
    }
  }

  if (/react|next/i.test(normalized)) return keys.find((k) => /react/i.test(k)) || null;
  if (/node|express/i.test(normalized)) return keys.find((k) => /node/i.test(k)) || null;
  if (/docker|container/i.test(normalized)) return keys.find((k) => /docker/i.test(k)) || null;
  if (/sql|postgres|mysql|mongo|database/i.test(normalized)) {
    return keys.find((k) => /sql|mongo|postgres|db/i.test(k)) || null;
  }
  if (/figma|ui|ux|design/i.test(normalized)) return keys.find((k) => /figma/i.test(k)) || null;
  if (/git|github/i.test(normalized)) return keys.find((k) => /git/i.test(k)) || null;
  if (/ts|typescript/i.test(normalized)) return keys.find((k) => /ts|type/i.test(k)) || null;
  if (/js|javascript/i.test(normalized)) return keys.find((k) => /js|java/i.test(k)) || null;
  if (/python/i.test(normalized)) return keys.find((k) => /py/i.test(k)) || null;

  return null;
}

export function CertificatesSection() {
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!activeCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCert]);

  const certificates = Array.isArray(PORTFOLIO_CONFIG?.certificates)
    ? PORTFOLIO_CONFIG.certificates
    : [];

  return (
    <section
      id="certificates"
      className="py-16 sm:py-24 bg-white dark:bg-[#0C0D14] border-b border-violet-100/70 dark:border-zinc-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-100/70 dark:bg-violet-950/70 border border-violet-200/60 dark:border-violet-800/60 text-xs font-semibold text-violet-700 dark:text-violet-300 tracking-wide uppercase mb-2">
            <span>Verified Learning</span>
          </div>
          <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-slate-900 dark:text-slate-50 text-balance">
            Certifications
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed text-justify [text-align-last:auto] [hyphens:none]">
            A collection of certificates highlighting my learning journey, knowledge, and skills across various fields.
          </p>
        </div>

        <div
          data-testid="certificates-grid"
          className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {certificates.map((cert, idx) => {
            const rawTools = Array.isArray(cert.tools) && cert.tools.length > 0
              ? cert.tools
              : Array.isArray(cert.topics)
              ? cert.topics
              : [];

            return (
              <motion.article
                key={cert.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.4, delay: (idx % 3) * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="flex"
              >
                <TiltCard maxTilt={3} className="w-full flex">
                  <div className="group w-full rounded-3xl border border-violet-100/90 dark:border-zinc-800 bg-white dark:bg-zinc-900/95 overflow-hidden flex flex-col shadow-sm shadow-violet-950/3 transition-all duration-300 hover:border-violet-300 dark:hover:border-violet-600/60 hover:shadow-xl hover:shadow-violet-950/6 dark:hover:shadow-black/40">
                    {/* Certificate Image Thumbnail */}
                    <button
                      type="button"
                      onClick={() => setActiveCert(cert)}
                      aria-label={`Open ${cert.title}`}
                      className="group/btn relative aspect-[4/3] w-full overflow-hidden bg-violet-50/40 dark:bg-zinc-800 border-b border-violet-100/70 dark:border-zinc-800 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                    >
                      <SafeImage
                        src={cert.image}
                        alt={cert.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover/btn:scale-105"
                        fallbackTitle={cert.title}
                      />
                    </button>

                    <div className="p-5 sm:p-6 flex-1 flex flex-col">
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-300 truncate">
                          <TechLogo tech={cert.iconKey} className="w-4 h-4 shrink-0" />
                          <span className="truncate">{cert.issuer}</span>
                        </span>
                        <span className="font-mono tabular-nums shrink-0 px-2 py-0.5 rounded-md bg-violet-50 dark:bg-zinc-800 text-violet-700 dark:text-violet-300 font-medium">
                          {cert.date}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display font-bold text-base sm:text-lg text-slate-900 dark:text-slate-50 leading-snug tracking-tight">
                        {cert.title}
                      </h3>

                      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-1 text-justify [text-align-last:auto] [hyphens:none]">
                        {cert.shortDescription}
                      </p>

                      {/* Tools Logos */}
                      {rawTools.length > 0 && (
                        <div className="mt-4 pt-3.5 border-t border-violet-100/60 dark:border-zinc-800 flex flex-wrap items-center gap-2">
                          {rawTools.map((tool) => {
                            const matchedKey = resolveToolKey(tool);
                            return (
                              <span
                                key={tool}
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-violet-50/70 dark:bg-zinc-800/90 border border-violet-100 dark:border-zinc-700/80 text-xs font-medium text-slate-700 dark:text-slate-200"
                              >
                                {matchedKey ? (
                                  <TechLogo tech={matchedKey} className="w-3.5 h-3.5 shrink-0" />
                                ) : (
                                  <span className="w-1.5 h-1.5 rounded-full bg-violet-500 shrink-0" />
                                )}
                                <span>{matchedKey ? TECH_META[matchedKey].label : tool}</span>
                              </span>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                </TiltCard>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Certificate Modal Preview */}
      <AnimatePresence>
        {activeCert && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveCert(null)}
              className="fixed inset-0 bg-slate-950/65 backdrop-blur-sm"
            />
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border border-violet-100/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl shadow-violet-950/15"
            >
              <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-violet-100/80 dark:border-zinc-800">
                <div>
                  <p className="text-xs font-semibold text-violet-600 dark:text-violet-400">
                    {activeCert.issuer} · {activeCert.date}
                  </p>
                  <h3
                    id="cert-modal-title"
                    className="font-display font-bold text-lg text-slate-900 dark:text-slate-50"
                  >
                    {activeCert.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  aria-label="Close certificate preview"
                  className="w-9 h-9 rounded-xl border border-violet-100 dark:border-zinc-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-violet-50 dark:hover:bg-zinc-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 space-y-5">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-violet-100/80 dark:border-zinc-800 bg-[#FAF9FE] dark:bg-zinc-950">
                  <SafeImage
                    src={activeCert.image}
                    alt={activeCert.title}
                    className="w-full h-full object-contain"
                    fallbackTitle={activeCert.title}
                  />
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed text-justify [text-align-last:auto] [hyphens:none]">
                  {activeCert.shortDescription}
                </p>
                {Array.isArray(activeCert.topics) && activeCert.topics.length > 0 && (
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 pt-3 border-t border-violet-100/80 dark:border-zinc-800">
                    Topics: {activeCert.topics.join(' · ')}
                  </p>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}