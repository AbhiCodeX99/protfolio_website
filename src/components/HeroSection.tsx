import React from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ArrowRight, Download, Mail, MapPin, Layers } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';
import { SocialBrandIcon, TechLogo } from './TechIcons';
import { SafeImage } from './SafeImage';
import { TiltCard } from './TiltCard';
import { LiveClock } from './LiveClock';

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 600], [0, prefersReducedMotion ? 0 : 72]);
  const cardParallaxY = useTransform(scrollY, [0, 600], [0, prefersReducedMotion ? 0 : -28]);

  const { personal, socials } = PORTFOLIO_CONFIG;

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-violet-100/70 dark:border-zinc-800/80 bg-lavender-glow bg-grid-pattern"
    >
      {/* Subtle Ambient Parallax Backdrop */}
      <motion.div
        style={{ y: parallaxY }}
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 w-[520px] h-[520px] rounded-full bg-violet-400/15 dark:bg-violet-500/15 blur-3xl"
      />
      <motion.div
        style={{ y: parallaxY }}
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-24 w-[420px] h-[420px] rounded-full bg-indigo-400/12 dark:bg-indigo-500/10 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Introduction & Actions */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-100/70 dark:bg-violet-950/70 border border-violet-200/60 dark:border-violet-800/60 text-violet-800 dark:text-violet-300 text-xs font-semibold mb-4 shadow-xs">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>{personal.availabilityLabel}</span>
            </div>

            <p className="text-xs sm:text-sm font-semibold tracking-wider text-slate-500 dark:text-slate-400 uppercase mb-1.5">
              {personal.greeting}
            </p>

            <h1 className="font-display font-bold tracking-tight text-slate-900 dark:text-slate-50 text-[clamp(2.35rem,4.6vw,3.75rem)] leading-[1.08] text-balance">
              {personal.name}
            </h1>

            <h2 className="mt-2.5 font-display font-semibold text-xl sm:text-2xl lg:text-3xl text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600 dark:from-violet-400 dark:via-indigo-300 dark:to-purple-400 tracking-tight">
              {personal.roleTitle}
            </h2>

            {/* Bio */}
            <p
              className="mt-4 text-sm sm:text-base text-justify leading-relaxed text-slate-600 dark:text-slate-400 max-w-2xl"
              style={{ textAlign: 'justify', textJustify: 'inter-word' }}
            >
              {personal.heroIntro}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white text-sm font-semibold transition-all duration-200 shadow-sm shadow-violet-500/25 hover:shadow-md hover:shadow-violet-500/35 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-violet-200/80 dark:border-zinc-700 bg-white/95 dark:bg-zinc-900 hover:bg-white dark:hover:bg-zinc-800 text-slate-900 dark:text-slate-100 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 shadow-xs hover:border-violet-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
              >
                <Mail className="w-4 h-4 text-violet-600 dark:text-violet-400" aria-hidden="true" />
                <span>Contact Me</span>
              </a>

              <a
                href={personal.resumePath}
                download={personal.resumeDownloadName}
                data-testid="download-resume-btn"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-violet-100 dark:border-zinc-800 bg-violet-50/60 dark:bg-zinc-900/70 hover:bg-violet-100/80 dark:hover:bg-zinc-800 text-violet-900 dark:text-slate-200 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
              >
                <Download className="w-4 h-4 text-violet-600 dark:text-violet-400" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social Links & Location */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2.5" aria-label="Social Media Links">
                {socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target={social.id === 'email' ? undefined : '_blank'}
                    rel={social.id === 'email' ? undefined : 'noopener noreferrer'}
                    aria-label={`${social.label} (${social.handle})`}
                    title={social.label}
                    className="w-10 h-10 rounded-xl border border-violet-100/90 dark:border-zinc-800 bg-white/95 dark:bg-zinc-900 hover:border-violet-300 dark:hover:border-violet-500 hover:text-violet-600 dark:hover:text-violet-400 hover:-translate-y-0.5 flex items-center justify-center transition-all duration-200 shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                  >
                    <SocialBrandIcon id={social.id} className="w-5 h-5" />
                  </a>
                ))}
              </div>

              <span className="hidden sm:inline text-violet-200 dark:text-zinc-700" aria-hidden="true">
                |
              </span>

              <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                <MapPin className="w-4 h-4 text-violet-600 dark:text-violet-400 shrink-0" aria-hidden="true" />
                <span>{personal.location}</span>
              </span>
            </div>

            {/* Live Date & Time Component */}
            <div className="mt-6">
              <LiveClock />
            </div>
          </motion.div>

          {/* Right Column: Profile Portrait + Subtle 3D Spatial Visual */}
          <motion.div
            style={{ y: cardParallaxY }}
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-md">
              <TiltCard maxTilt={4} className="relative">
                <div className="rounded-3xl border border-violet-100/80 dark:border-zinc-800 bg-white/95 dark:bg-zinc-900/95 p-3.5 shadow-xl shadow-violet-950/5 dark:shadow-black/40">
                  <div className="relative aspect-square overflow-hidden rounded-2xl bg-violet-50 dark:bg-zinc-800 ring-1 ring-violet-100/50">
                    <SafeImage
                      src={personal.profileImage}
                      alt={`${personal.name} — ${personal.roleTitle}`}
                      eager
                      className="w-full h-full object-cover"
                      fallbackTitle={personal.name}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-slate-950/30 via-transparent to-transparent"
                    />
                  </div>

                  {/* Clean Stack Bar under portrait */}
                  <div className="mt-3.5 px-3 py-2 rounded-xl bg-violet-50/50 dark:bg-zinc-950/50 border border-violet-100/50 dark:border-zinc-800 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                      <Layers className="w-4 h-4 text-violet-600 dark:text-violet-400" aria-hidden="true" />
                      <span>Core Technologies</span>
                    </div>
                    <div className="flex items-center gap-2" aria-label="Core technologies">
                      <TechLogo tech="react" className="w-4 h-4" />
                      <TechLogo tech="nextjs" className="w-4 h-4" />
                      <TechLogo tech="typescript" className="w-4 h-4" />
                      <TechLogo tech="nodejs" className="w-4 h-4" />
                      <TechLogo tech="docker" className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </TiltCard>

              {/* Subtle floating 3D geometric developer badge (GPU transform only) */}
              <motion.div
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        y: [0, -6, 0],
                      }
                }
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="hidden sm:flex items-center gap-3 absolute -bottom-5 -left-5 rounded-2xl border border-violet-100/90 dark:border-zinc-800 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md px-4 py-3 shadow-lg shadow-violet-950/5"
              >
                <div className="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-950/70 border border-violet-100/60 dark:border-zinc-800 flex items-center justify-center">
                  <TechLogo tech="typescript" className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                    Full Stack Development
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Frontend · Backend · APIs · Databases
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}