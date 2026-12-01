import React from 'react';
import { Mail } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';
import { NAV_ITEMS } from './Navbar';
import { SocialBrandIcon } from './TechIcons';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { personal, socials } = PORTFOLIO_CONFIG;

  return (
    <footer className="bg-white dark:bg-[#0C0D14] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-violet-100/80 dark:border-zinc-800">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/images/logo.png"
                alt={`${personal.name} logo`}
                className="w-10 h-10 rounded-xl object-contain shrink-0"
              />
              <div>
                <p className="font-display font-bold text-base text-slate-900 dark:text-slate-100">
                  {personal.name}
                </p>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {personal.roleTitle}
                </p>
              </div>
            </div>
            <a
              href={`mailto:${personal.email}`}
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" aria-hidden="true" />
              <span>{personal.email}</span>
            </a>
          </div>

          {/* Quick Navigation Links */}
          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Social Links */}
          <div className="flex items-center gap-2.5">
            {socials.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target={social.id === 'email' ? undefined : '_blank'}
                rel={social.id === 'email' ? undefined : 'noopener noreferrer'}
                aria-label={social.label}
                className="w-9 h-9 rounded-xl border border-violet-100/90 dark:border-zinc-800 bg-[#FAF9FE] dark:bg-zinc-900 hover:border-violet-300 dark:hover:border-violet-500 hover:bg-white flex items-center justify-center transition-all"
              >
                <SocialBrandIcon id={social.id} className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>
            © <span data-testid="copyright-year">{currentYear}</span> {personal.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}