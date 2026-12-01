import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Compass } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';
import { SafeImage } from './SafeImage';

export function AboutSection() {
  const [isExpanded, setIsExpanded] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { personal, about } = PORTFOLIO_CONFIG;

  return (
    <section id="about" className="py-16 sm:py-24 bg-white border-b border-[#E5E5EF] overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Profile Image & Highlights */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 min-w-0"
          >
            <div className="rounded-3xl border border-[#E5E5EF] bg-[#F5F5FA] p-4 shadow-sm shadow-[#7C6CF2]/5">
              <div className="aspect-square rounded-2xl overflow-hidden bg-[#E8E4FF] ring-1 ring-[#E5E5EF]">
                <SafeImage
                  src={personal.aboutImage}
                  alt={`About ${personal.name}`}
                  className="w-full h-full object-cover"
                  fallbackTitle={personal.name}
                />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {about.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl bg-white border border-[#E5E5EF] p-3.5 shadow-xs hover:border-[#7C6CF2]/30 transition-colors"
                  >
                    <p className="text-[11px] font-semibold text-[#77788B] uppercase tracking-wider">
                      {item.label}
                    </p>
                    <p className="mt-1 text-xs sm:text-sm font-bold text-[#1C1C2E]">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Text & Read More / Read Less */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 min-w-0 flex flex-col items-start text-left"
          >
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#E8E4FF] border border-[#7C6CF2]/20 text-[11px] font-bold text-[#7C6CF2] tracking-wider uppercase">
              <span>About Me</span>
            </div>

            <h2 className="mt-3.5 font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-[#1C1C2E] leading-[1.2] w-full max-w-2xl text-left">
              {about.heading}
            </h2>

            <p className="mt-4 w-full max-w-2xl text-[15px] sm:text-[16px] text-[#77788B] leading-[1.65] text-justify hyphens-auto break-words">
              {about.shortBio}
            </p>

            {/* Always visible on large screens (lg:block), toggled via Read more on small screens */}
            <div
              id="about-extended-content"
              className={`${
                isExpanded ? 'block' : 'hidden'
              } lg:block mt-4 w-full max-w-2xl space-y-4 text-[15px] sm:text-[16px] text-[#77788B] leading-[1.65] text-justify hyphens-auto break-words`}
            >
              {about.extendedBio.map((paragraph, idx) => (
                <p key={idx} className="w-full text-justify hyphens-auto break-words">
                  {paragraph}
                </p>
              ))}

              <div className="pt-4 border-t border-[#E5E5EF] text-left">
                <p className="text-xs font-bold text-[#1C1C2E] uppercase tracking-wider flex items-center gap-2 mb-3">
                  <Compass className="w-4 h-4 text-[#7C6CF2]" aria-hidden="true" />
                  <span>Interests &amp; Focus Areas</span>
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#77788B]">
                  {about.interests.map((interest) => (
                    <li key={interest} className="flex items-center gap-2.5">
                      <span className="w-2 h-2 rounded-full bg-[#7C6CF2] shrink-0" aria-hidden="true" />
                      <span className="font-medium text-[#1C1C2E]">{interest}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Inline Read more / Read less with small filled triangle — visible on < lg */}
            <button
              type="button"
              onClick={() => setIsExpanded((prev) => !prev)}
              aria-expanded={isExpanded}
              aria-controls="about-extended-content"
              data-testid="about-read-more-btn"
              className="lg:hidden group mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#7C6CF2] hover:text-[#5e4fe6] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C6CF2] rounded"
            >
              <span>{isExpanded ? 'Read less' : 'Read more'}</span>
              <svg
                viewBox="0 0 8 6"
                fill="currentColor"
                aria-hidden="true"
                className={`w-2 h-1.5 translate-y-[1px] transition-transform duration-200 ${
                  isExpanded ? 'rotate-180' : ''
                }`}
              >
                <path d="M0 0.5H8L4 5.5L0 0.5Z" />
              </svg>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}