import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';

type EducationEntry = {
  id: string;
  degree: string;
  department?: string;
  college: string;
  startYear: string | number;
  graduationYear: string | number;
  status?: string;
  scoreLabel: string;
  scoreValue: string;
  location: string;
  logo?: string;
};

const TENTH_STANDARD_EDUCATION: EducationEntry = {
  id: 'edu-10th',
  degree: 'SSC (10th Standard)',
  department: 'Secondary School Certificate',
  college: 'Your High School Name',
  startYear: '2018',
  graduationYear: '2019',
  status: 'Completed',
  scoreLabel: 'Percentage',
  scoreValue: 'XX.XX%',
  location: 'Mumbai, Maharashtra, India',
  logo: '/images/p3.jpeg',
};

function resolveEducationLogo(edu: EducationEntry): string | undefined {
  const text = `${edu.id || ''} ${edu.degree || ''} ${edu.department || ''}`.toLowerCase();

  // 10th / SSC -> /images/p3.jpeg
  if (edu.id === 'edu-10th' || /\b10th\b|\bssc\b|secondary school/.test(text)) {
    return '/images/p3.jpeg';
  }

  // 12th / HSC -> /images/p2.jpeg
  if (
    edu.id === 'edu-12th' ||
    /\b12th\b|\bhsc\b|\bxii\b|higher secondary|junior college/.test(text)
  ) {
    return '/images/p2.jpeg';
  }

  // Final / Degree / B.E. / B.Tech -> /images/P1.jpeg
  if (
    /final|b\.?e\b|b\.?tech|bachelor|degree|engineering|graduation|college/.test(text)
  ) {
    return '/images/P1.jpeg';
  }

  return edu.logo?.trim() || undefined;
}

function EducationLogoBadge({
  logoSrc,
  alt,
}: {
  logoSrc?: string;
  alt: string;
}) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [logoSrc]);

  if (logoSrc && !imgError) {
    return (
      <div className="w-12 h-12 rounded-2xl bg-white border border-[#E5E5EF] flex items-center justify-center shrink-0 overflow-hidden p-1 shadow-2xs">
        <img
          src={logoSrc}
          alt={alt}
          onError={() => setImgError(true)}
          className="w-full h-full object-contain rounded-xl"
        />
      </div>
    );
  }

  return (
    <div className="w-12 h-12 rounded-2xl bg-[#E8E4FF] border border-[#7C6CF2]/20 flex items-center justify-center shrink-0">
      <GraduationCap className="w-5 h-5 text-[#7C6CF2]" aria-hidden="true" />
    </div>
  );
}

export function EducationSection() {
  const prefersReducedMotion = useReducedMotion();

  const rawEducation = Array.isArray(PORTFOLIO_CONFIG?.education)
    ? (PORTFOLIO_CONFIG.education as EducationEntry[])
    : [];

  const hasTenthAlready = rawEducation.some(
    (item) =>
      item.id === 'edu-10th' ||
      /\b10th\b|\bssc\b|secondary school/i.test(`${item.degree || ''} ${item.department || ''}`)
  );

  const educationList = hasTenthAlready
    ? rawEducation.map((item) =>
        item.id === 'edu-10th' ||
        /\b10th\b|\bssc\b|secondary school/i.test(`${item.degree || ''} ${item.department || ''}`)
          ? { ...item, logo: '/images/p3.jpeg' }
          : item
      )
    : [...rawEducation, TENTH_STANDARD_EDUCATION];

  return (
    <section
      id="education"
      className="py-16 sm:py-24 bg-[#F5F5FA] border-b border-[#E5E5EF]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8E4FF] border border-[#7C6CF2]/20 text-xs font-semibold text-[#7C6CF2] tracking-wide uppercase mb-2">
            <span>Academic Background</span>
          </div>
          <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-[#1C1C2E] text-balance">
            Education
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#77788B] leading-relaxed text-justify [text-align-last:auto] [hyphens:none]">
A record of my academic journey, educational qualifications, and achievements throughout my studies.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {educationList.map((edu, idx) => {
            const logoSrc = resolveEducationLogo(edu);
            return (
              <motion.article
                key={edu.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-3xl border border-[#E5E5EF] bg-white p-6 sm:p-7 flex flex-col justify-between shadow-sm shadow-[#7C6CF2]/3 hover:border-[#7C6CF2]/30 hover:shadow-lg hover:shadow-[#7C6CF2]/6 transition-all duration-200"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <EducationLogoBadge
                      logoSrc={logoSrc}
                      alt={`${edu.college || edu.degree} logo`}
                    />
                    <div className="text-right font-mono tabular-nums text-xs text-[#77788B]">
                      <p className="inline-flex items-center gap-1.5 font-medium">
                        <Calendar className="w-3.5 h-3.5 text-[#7C6CF2]" aria-hidden="true" />
                        <span>
                          {edu.startYear} — {edu.graduationYear}
                        </span>
                      </p>
                      {edu.status && (
                        <p className="mt-1 font-sans font-semibold text-[#7C6CF2]">
                          {edu.status}
                        </p>
                      )}
                    </div>
                  </div>

                  <h3 className="mt-5 font-display font-bold text-lg sm:text-xl text-[#1C1C2E]">
                    {edu.degree}
                  </h3>
                  {edu.department && (
                    <p className="mt-1 text-sm font-semibold text-[#1C1C2E]">
                      {edu.department}
                    </p>
                  )}
                  <p className="mt-1 text-sm text-[#77788B]">{edu.college}</p>

                  <div className="mt-4 pt-4 border-t border-[#E5E5EF] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#77788B]">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200/70 text-emerald-800">
                      <Award className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                      <span>
                        {edu.scoreLabel}:{' '}
                        <strong className="font-mono tabular-nums font-bold">
                          {edu.scoreValue}
                        </strong>
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#77788B]">
                      <MapPin className="w-3.5 h-3.5 text-[#7C6CF2]" aria-hidden="true" />
                      <span>{edu.location}</span>
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}