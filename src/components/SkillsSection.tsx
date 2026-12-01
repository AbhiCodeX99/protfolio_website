import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';
import { TechLogo } from './TechIcons';
import { TiltCard } from './TiltCard';

export function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="py-16 sm:py-24 bg-[#F5F5FA] border-b border-[#E5E5EF]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8E4FF] border border-[#7C6CF2]/20 text-xs font-semibold text-[#7C6CF2] tracking-wide uppercase mb-2">
            <span>Technologies & Creative Tools</span>
          </div>
          <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-[#1C1C2E] text-balance">
            Technologies &amp; Creative Tools
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#77788B] leading-relaxed">
            Organized across frontend development, backend technologies, databases, developer tools, and creative design.
          </p>
        </div>

        <div className="mt-12 space-y-12">
          {PORTFOLIO_CONFIG.skillCategories.map((category, catIdx) => (
            <motion.div
              key={category.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: catIdx * 0.05, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3.5 border-b border-[#E5E5EF]">
                <h3 className="font-display font-bold text-lg sm:text-xl text-[#1C1C2E]">
                  {category.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#77788B]">
                  {category.description}
                </p>
              </div>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-4 items-stretch">
                {category.items.map((skill) => (
                  <TiltCard key={skill.name} maxTilt={3}>
                    <div className="group h-full rounded-2xl border border-[#E5E5EF] bg-white hover:border-[#7C6CF2]/30 p-3.5 sm:p-4 flex items-center gap-3 sm:gap-3.5 shadow-xs hover:shadow-md hover:shadow-[#7C6CF2]/8 transition-all duration-200 hover:-translate-y-0.5">
                      <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#F5F5FA] border border-[#E5E5EF] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                        <TechLogo tech={skill.techKey} className="w-5 h-5 sm:w-6 sm:h-6" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="text-sm font-semibold text-[#1C1C2E] leading-snug">
                          {skill.name}
                        </h4>
                        <p className="text-[11.5px] sm:text-xs text-[#77788B] leading-snug sm:leading-relaxed mt-0.5">
                          {skill.subtitle}
                        </p>
                      </div>
                    </div>
                  </TiltCard>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}