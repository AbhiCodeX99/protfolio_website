import React from 'react';
import { TechKey } from '../data/portfolio';

interface IconProps {
  className?: string;
}

export const TECH_META: Record<TechKey, { label: string; colorClass: string }> = {
  html5: { label: 'HTML5', colorClass: 'text-[#E34F26]' },
  css3: { label: 'CSS3', colorClass: 'text-[#1572B6]' },
  javascript: { label: 'JavaScript', colorClass: 'text-[#F7DF1E]' },
  react: { label: 'React', colorClass: 'text-[#61DAFB]' },
  nextjs: { label: 'Next.js', colorClass: 'text-zinc-900 dark:text-white' },
  tailwind: { label: 'Tailwind CSS', colorClass: 'text-[#06B6D4]' },
  typescript: { label: 'TypeScript', colorClass: 'text-[#3178C6]' },
  nodejs: { label: 'Node.js', colorClass: 'text-[#339933]' },
  expressjs: { label: 'Express.js', colorClass: 'text-zinc-800 dark:text-zinc-200' },
  python: { label: 'Python', colorClass: 'text-[#3776AB]' },
  java: { label: 'Java', colorClass: 'text-[#ED8B00]' },
firebase: { label: 'Firebase', colorClass: 'text-[#FFA000]' },
  mongodb: { label: 'MongoDB', colorClass: 'text-[#47A248]' },
  sql: { label: 'SQL', colorClass: 'text-[#336791]' },
  database: { label: 'Database Management', colorClass: 'text-[#2563EB]' },
mysql: { label: 'MySQL', colorClass: 'text-[#4479A1]' },
  git: { label: 'Git', colorClass: 'text-[#F05032]' },
  github: { label: 'GitHub', colorClass: 'text-zinc-900 dark:text-white' },
  docker: { label: 'Docker', colorClass: 'text-[#2496ED]' },
jupyter: { label: 'Jupyter', colorClass: 'text-[#F37626]' },
  kalilinux: { label: 'Kali Linux', colorClass: 'text-[#367BF0]' },
word: { label: 'Microsoft Word', colorClass: 'text-[#2B579A]' },
  powerpoint: { label: 'PowerPoint', colorClass: 'text-[#D24726]' },
  excel: { label: 'Microsoft Excel', colorClass: 'text-[#217346]' },
colab: { label: 'Google Colab', colorClass: 'text-[#F9AB00]' },
  photoshop: { label: 'Adobe Photoshop', colorClass: 'text-[#31A8FF]' },
  illustrator: { label: 'Adobe Illustrator', colorClass: 'text-[#FF9A00]' },
  canva: { label: 'Canva', colorClass: 'text-[#00C4CC]' },
vmware: { label: 'VMware', colorClass: 'text-[#607078]' },
  chatgpt: { label: 'ChatGPT', colorClass: 'text-[#10A37F]' },
  gemini: { label: 'Gemini', colorClass: 'text-[#4796EC]' },
jsp: { label: 'JSP', colorClass: 'text-[#E76F00]' },
};

export function TechLogo({ tech, className = 'w-5 h-5' }: { tech: TechKey; className?: string }) {
  switch (tech) {
    case 'html5':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#E34F26" d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3z" />
          <path fill="#EF652A" d="M12 3.5v16.9l6-1.5 1.3-15.4H12z" />
          <path fill="#FFFFFF" d="M12 9.4H8.6l-.2-2.2H12V5H6.1l.6 6.6H12V9.4zm0 5.9l-2.5-.7-.2-1.8H7.1l.3 3.5 4.6 1.3v-2.3z" />
          <path fill="#EBEBEB" d="M12 9.4v2.2h3.1l-.3 3-2.8.7v2.3l4.6-1.3.6-6.9H12zm0-4.4v2.2h5.7l.2-2.2H12z" />
        </svg>
      );
    case 'css3':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#1572B6" d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3z" />
          <path fill="#33A9DC" d="M12 3.5v16.9l6-1.5 1.3-15.4H12z" />
          <path fill="#FFFFFF" d="M12 9.4H6.7l.2 2.2H12V9.4zm0-4.4H6.1l.2 2.2H12V5zm0 10.3l-2.6-.7-.2-1.8H7l.3 3.5 4.7 1.3v-2.3z" />
          <path fill="#EBEBEB" d="M12 9.4v2.2h3.1l-.3 3-2.8.7v2.3l4.6-1.3.7-7.1H12zm0-4.4v2.2h5.7l.2-2.2H12z" />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="3" fill="#F7DF1E" />
          <path
            fill="#18181B"
            d="M11.1 17.6c0 1.4-.8 2.2-2.2 2.2-.9 0-1.6-.4-2-1l1.2-.8c.2.4.5.6.9.6.4 0 .7-.2.7-.8v-4.6h1.4v4.4zm2.6.8c.5.7 1.1 1.1 2.1 1.1 1.2 0 2-.6 2-1.6 0-.9-.6-1.3-1.6-1.7l-.5-.2c-.6-.2-.9-.4-.9-.8 0-.3.3-.6.7-.6.4 0 .7.2.9.6l1.1-.7c-.4-.8-1.1-1.2-2-1.2-1.1 0-1.9.7-1.9 1.6 0 .9.5 1.4 1.5 1.8l.5.2c.6.3 1 .5 1 .9 0 .4-.4.6-.9.6-.6 0-1-.3-1.3-.8l-1.2.8z"
          />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="3" fill="#3178C6" />
          <path
            fill="#FFFFFF"
            d="M11.6 12.6H9.7v6.6H8v-6.6H6.1V11h5.5v1.6zm1.5 6.3v-1.7c.5.4 1.2.7 1.9.7.8 0 1.2-.3 1.2-.8 0-.5-.4-.7-1.3-1.1-1.2-.5-1.9-1.1-1.9-2.2 0-1.3 1-2.2 2.6-2.2.8 0 1.4.2 1.9.4v1.6c-.5-.3-1-.5-1.7-.5-.7 0-1.1.3-1.1.7 0 .5.3.7 1.3 1.1 1.2.5 2 1.1 2 2.3 0 1.4-1 2.3-2.7 2.3-.9 0-1.7-.2-2.2-.6z"
          />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <g fill="none" stroke="#61DAFB" strokeWidth="1.4">
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
          </g>
        </svg>
      );
    case 'nextjs':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="10" className="fill-zinc-900 dark:fill-white" />
          <path
            className="fill-white dark:fill-zinc-900"
            d="M9 16.5V8h1.5l5.4 7.3V8h1.3v8.5h-1.4L10.3 9.4v7.1H9z"
          />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#06B6D4"
            d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3.9.9 2 2 4.3 2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3-.9-.9-2-2-4.3-2zm-5 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3.9.9 2 2 4.3 2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3-.9-.9-2-2-4.3-2z"
          />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#339933"
            d="M12 2L3.5 6.9v9.8L12 22l8.5-5.3V6.9L12 2zm0 2.3l6.5 4v7.4L12 19.7l-6.5-4V8.3l6.5-4z"
          />
          <path
            fill="#339933"
            d="M12 7.4c-2.4 0-4 1.2-4 2.8 0 1.4 1.1 2.1 3.3 2.5l1.1.2c1.2.2 1.6.5 1.6 1 0 .6-.7 1-1.8 1-1.3 0-2-.4-2.3-1.2l-1.5.6c.4 1.3 1.7 2.1 3.8 2.1 2.2 0 3.7-1 3.7-2.7 0-1.4-1-2.1-3.2-2.5l-1.1-.2c-1.1-.2-1.6-.4-1.6-.9 0-.6.7-1 1.7-1 1 0 1.7.3 2 .9l1.4-.6c-.5-1.1-1.6-2-3.1-2z"
          />
        </svg>
      );
    case 'expressjs':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect
            x="2"
            y="4"
            width="20"
            height="16"
            rx="4"
            className="fill-zinc-900 dark:fill-zinc-100"
          />
          <text
            x="12"
            y="15.5"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="monospace"
            className="fill-white dark:fill-zinc-900"
          >
            ex
          </text>
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#3776AB"
            d="M11.9 2C8.7 2 8.9 3.4 8.9 3.4v2.3h3.1v.7H6.7S4 6.1 4 9.5c0 3.4 2.4 3.3 2.4 3.3h1.4v-1.7s-.1-2.4 2.3-2.4h3.9s2.2 0 2.2-2.1V4.1S16.5 2 11.9 2zm-1.6 1.3c.4 0 .7.3.7.7s-.3.7-.7.7-.7-.3-.7-.7.3-.7.7-.7z"
          />
          <path
            fill="#FFD43B"
            d="M12.1 22c3.2 0 3-1.4 3-1.4v-2.3H12v-.7h5.3s2.7.3 2.7-3.1c0-3.4-2.4-3.3-2.4-3.3h-1.4v1.7s.1 2.4-2.3 2.4h-3.9s-2.2 0-2.2 2.1v2.5S7.5 22 12.1 22zm1.6-1.3c-.4 0-.7-.3-.7-.7s.3-.7.7-.7.7.3.7.7-.3.7-.7.7z"
          />
        </svg>
      );
    case 'java':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#EA2D2E"
            d="M12.3 2.5c1.1 1.6-1 2.8-1 4.2 0 1 1 1.6 1.5 2.3-.7-.2-2.3-1.1-2.3-2.7 0-1.6 1.8-2.6 1.8-3.8zm2.4 2.1c.9 1.2-.8 2.2-.8 3.3 0 .8.8 1.3 1.2 1.8-.6-.2-1.9-.9-1.9-2.2 0-1.3 1.5-2 1.5-2.9z"
          />
          <path
            fill="#007396"
            d="M7.8 13.3s-.9.5.6.7c1.9.2 2.9.2 5-.2 0 0 .5.3 1.3.6-4.7 2-10.6-.1-6.9-1.1zm-.6 2.5s-1 .7.5.9c2.1.2 3.8.2 6.7-.3 0 0 .4.4 1 .6-5.7 1.7-12 .1-8.2-1.2zm10.1-2.9c1.6 0 2.5 1.1 2.5 2.2 0 1.4-1.5 2.4-3.1 2.6-.1 0-.2-.2-.1-.3 1.2-.4 2-1.2 2-2.2 0-.8-.5-1.4-1.3-1.4-.4 0-.8.2-1 .4v-1c.3-.2.7-.3 1-.3zM6.2 19.6c3.8.6 8.6.5 11.4-.2 0 0 .5.4 1 .7-4.3 1.4-10.4 1.3-13.7.1.3-.3.8-.5 1.3-.6z"
          />
        </svg>
      );

case 'firebase':
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path d="M4.8 18.2L7.7 3.4C7.85 2.65 8.82 2.45 9.22 3.1L12.1 7.8L4.8 18.2Z" fill="#FFA000" />
      <path d="M4.8 18.2L12.1 7.8L15.4 14.1L4.8 18.2Z" fill="#F57C00" />
      <path d="M12.9 9.1L15.1 6.8C15.55 6.32 16.34 6.55 16.46 7.2L19.2 18.2L12.9 9.1Z" fill="#FFC107" />
      <path d="M4.8 18.2L19.2 18.2L15.4 14.1L4.8 18.2Z" fill="#FFCA28" />
    </svg>
  );

    case 'mongodb':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#47A248"
            d="M12 2.2c-.3.9-.8 1.5-1.5 2.3C8.2 7.1 7 9.6 7 12.6c0 3.7 2.2 6.5 4.5 7.9l.5 1.7.5-1.7c2.3-1.4 4.5-4.2 4.5-7.9 0-3-1.2-5.5-3.5-8.1-.7-.8-1.2-1.4-1.5-2.3z"
          />
          <path fill="#B8E986" d="M12 4.5v16c0-5.4.1-10.6 0-16z" opacity="0.5" />
        </svg>
      );
    case 'sql':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7.5" ry="3" fill="#336791" />
          <path fill="#336791" d="M4.5 6v4.5c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6c0 1.7-3.4 3-7.5 3S4.5 7.7 4.5 6z" opacity="0.85" />
          <path fill="#2563EB" d="M4.5 11.5V16c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-4.5c0 1.7-3.4 3-7.5 3s-7.5-1.3-7.5-3z" />
        </svg>
      );
    case 'database':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="3" y="4" width="18" height="5" rx="2" fill="#2563EB" />
          <rect x="3" y="10.5" width="18" height="5" rx="2" fill="#3B82F6" />
          <rect x="3" y="17" width="18" height="4" rx="2" fill="#60A5FA" />
          <circle cx="6.5" cy="6.5" r="1" fill="#FFFFFF" />
          <circle cx="6.5" cy="13" r="1" fill="#FFFFFF" />
        </svg>
      );

case 'mysql':
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <ellipse cx="12" cy="6.2" rx="7.5" ry="2.8" fill="#4479A1" />
      <path
        fill="#4479A1"
        d="M4.5 6.2v4.3c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V6.2c0 1.5-3.4 2.8-7.5 2.8S4.5 7.7 4.5 6.2z"
        opacity="0.88"
      />
      <path
        fill="#00758F"
        d="M4.5 11.7V16c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-4.3c0 1.5-3.4 2.8-7.5 2.8s-7.5-1.3-7.5-2.8z"
      />
    </svg>
  );

    case 'git':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#F05032"
            d="M21.4 11.1l-8.5-8.5c-.5-.5-1.3-.5-1.8 0L9.3 4.4l2.2 2.2c.5-.2 1.1-.1 1.5.3.4.4.5 1 .3 1.5l2.1 2.1c.5-.2 1.1-.1 1.5.3.6.6.6 1.6 0 2.2-.6.6-1.6.6-2.2 0-.4-.4-.5-1.1-.3-1.6l-2-2v5.2c.1.1.3.2.4.3.6.6.6 1.6 0 2.2-.6.6-1.6.6-2.2 0-.6-.6-.6-1.6 0-2.2.2-.2.4-.3.6-.4V9.3c-.2-.1-.4-.2-.6-.4-.4-.4-.5-1.1-.3-1.6L8.2 5.5 2.6 11.1c-.5.5-.5 1.3 0 1.8l8.5 8.5c.5.5 1.3.5 1.8 0l8.5-8.5c.5-.5.5-1.3 0-1.8z"
          />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" className={`${className} fill-zinc-900 dark:fill-white`} aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.55-1.14-4.55-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.35 9.35 0 015 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.6.69.49A10.22 10.22 0 0022 12.23C22 6.58 17.52 2 12 2z" />
        </svg>
      );
    case 'docker':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#2496ED"
            d="M13 6h2.2v2.1H13V6zm-3 0h2.2v2.1H10V6zm-3 0h2.2v2.1H7V6zm0 2.7h2.2v2.1H7V8.7zm3 0h2.2v2.1H10V8.7zm3 0h2.2v2.1H13V8.7zm3 0h2.2v2.1H16V8.7zM10 3.3h2.2v2.1H10V3.3zm11.4 7.3c-.6-.4-1.9-.6-2.9-.4-.2-.9-.9-1.7-1.7-2.2l-.4-.3-.3.4c-.5.7-.6 1.8-.3 2.7.2.4.5.8.9 1.1H2.4l-.1.6c-.2 1.9.3 3.9 1.5 5.4 1.3 1.5 3.3 2.3 5.8 2.3 5.2 0 9.1-2.5 10.9-7 .7 0 2.2 0 2.9-1.4.1-.1.3-.6.3-.8l-.3-.4z"
          />
        </svg>
      );

case 'jupyter':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="none"
            stroke="#F37626"
            strokeWidth="2.4"
            strokeLinecap="round"
            d="M3.5 10.5c5.2 3.2 11.8 3.2 17 0M3.5 14.5c5.2-3.2 11.8-3.2 17 0"
          />
          <circle cx="6.2" cy="4.8" r="1.5" fill="#767677" />
          <circle cx="18.2" cy="6.2" r="1.9" fill="#9E9E9E" />
          <circle cx="17.4" cy="19.2" r="1.3" fill="#616161" />
        </svg>
      );
    case 'colab':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#F9AB00"
            d="M8.4 6.5A6.2 6.2 0 003.2 12a6.2 6.2 0 005.2 5.5l1.4-2.4A3.5 3.5 0 016 12a3.5 3.5 0 013.8-3.1L8.4 6.5z"
          />
          <path
            fill="#E37400"
            d="M15.6 6.5l-1.4 2.4A3.5 3.5 0 0118 12a3.5 3.5 0 01-3.8 3.1l1.4 2.4A6.2 6.2 0 0020.8 12a6.2 6.2 0 00-5.2-5.5z"
          />
          <circle cx="12" cy="12" r="1.7" fill="#F9AB00" />
        </svg>
      );

case 'jsp':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="3" width="20" height="18" rx="4" fill="#E76F00" />
          <text
            x="12"
            y="14.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="7.5"
            fontWeight="700"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            JSP
          </text>
        </svg>
      );

    case 'kalilinux':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M12 2.5C7.2 4.3 4.5 8.5 5.2 13.4c.5 3.4 2.7 6.3 5.8 7.8l-1.5-4.3c-1.8-1.4-2.7-3.6-2.3-5.9.4-2.8 2.5-5 5.2-5.7-1.6 1.8-2.1 4.3-1.2 6.6.7 1.8 2.2 3.1 4.1 3.5l2.7 2.2c1.6-2.3 2.3-5.2 1.7-8.1-.7-3.4-3.3-6.2-6.7-7.2l-1.8-.1Z"
            fill="#367BF0"
          />
        </svg>
      );

case 'word':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="3" y="2.5" width="18" height="19" rx="3" fill="#2B579A" />
          <path
            fill="#FFFFFF"
            d="M6.4 8.2h1.8l1.1 5.1 1.3-5.1h1.7l1.3 5.1 1.1-5.1h1.8l-2 8h-1.7l-1.3-4.9-1.3 4.9H8.4l-2-8z"
          />
        </svg>
      );
    case 'powerpoint':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="3" y="2.5" width="18" height="19" rx="3" fill="#D24726" />
          <path
            fill="#FFFFFF"
            d="M8.5 7.5h4.2c2.1 0 3.4 1.2 3.4 3s-1.3 3-3.4 3h-2.3v3H8.5v-9zm1.9 1.7v2.7h2.1c1 0 1.6-.5 1.6-1.35s-.6-1.35-1.6-1.35h-2.1z"
          />
        </svg>
      );
    case 'excel':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="3" y="2.5" width="18" height="19" rx="3" fill="#217346" />
          <path
            fill="#FFFFFF"
            d="M7.6 8.2h2l2.4 3.4 2.4-3.4h2l-3.3 4.5 3.4 4.6h-2l-2.5-3.5-2.5 3.5h-2l3.4-4.6-3.3-4.5z"
          />
        </svg>
      );

case 'vmware':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="8" width="10" height="10" rx="2" stroke="#607078" strokeWidth="2.2" />
          <rect x="9" y="5" width="10" height="10" rx="2" stroke="#E59A16" strokeWidth="2.2" />
          <rect x="11" y="10" width="8" height="8" rx="1.6" stroke="#0091DA" strokeWidth="2.2" />
        </svg>
      );
    case 'chatgpt':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#10A37F" />
          <path
            d="M12 6.8a3.1 3.1 0 0 1 2.7 1.6l1.7 1a3.1 3.1 0 0 1 1.4 2.6v1.9a3.1 3.1 0 0 1-1.4 2.6l-1.7 1a3.1 3.1 0 0 1-2.7 1.6 3.1 3.1 0 0 1-2.7-1.6l-1.7-1a3.1 3.1 0 0 1-1.4-2.6V12a3.1 3.1 0 0 1 1.4-2.6l1.7-1A3.1 3.1 0 0 1 12 6.8Z"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="2.1" fill="#FFFFFF" />
        </svg>
      );
    case 'gemini':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="geminiGrad" x1="3" y1="21" x2="21" y2="3" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1C73E8" />
              <stop offset="50%" stopColor="#8E5AF7" />
              <stop offset="100%" stopColor="#D96570" />
            </linearGradient>
          </defs>
          <path
            d="M12 2.5C12 8.2 15.8 12 21.5 12C15.8 12 12 15.8 12 21.5C12 15.8 8.2 12 2.5 12C8.2 12 12 8.2 12 2.5Z"
            fill="url(#geminiGrad)"
          />
        </svg>
      );

    case 'photoshop':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#001E36" />
          <text x="12" y="15.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#31A8FF" fontFamily="sans-serif">
            Ps
          </text>
        </svg>
      );
    case 'illustrator':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#330000" />
          <text x="12" y="15.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FF9A00" fontFamily="sans-serif">
            Ai
          </text>
        </svg>
      );
    case 'canva':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#00C4CC" />
          <path
            fill="#FFFFFF"
            d="M14.7 14.3c-.6.8-1.5 1.3-2.5 1.3-1.8 0-3-1.3-3-3.3 0-2.2 1.5-4 3.4-4 1.1 0 1.9.5 2.2 1.2l-1.3.7c-.2-.4-.5-.6-.9-.6-1.1 0-1.8 1.2-1.8 2.6 0 1.2.6 2 1.6 2 .6 0 1.1-.3 1.4-.8l.9.9z"
          />
        </svg>
      );
  }
}

export function SocialBrandIcon({ id, className = 'w-5 h-5' }: { id: string } & IconProps) {
  switch (id) {
    case 'github':
      return <TechLogo tech="github" className={className} />;
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#0A66C2" />
          <path
            fill="#FFFFFF"
            d="M7.5 10v7.5H5.2V10h2.3zM6.35 6.3a1.35 1.35 0 110 2.7 1.35 1.35 0 010-2.7zM18.8 13.1v4.4h-2.3v-4c0-1-.4-1.7-1.3-1.7-.7 0-1.1.5-1.3 1-.1.2-.1.4-.1.7v4h-2.3s0-6.8 0-7.5h2.3v1.1c.3-.5.9-1.2 2.2-1.2 1.6 0 2.8 1 2.8 3.2z"
          />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="igGrad" x1="0" y1="24" x2="24" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F58529" />
              <stop offset="50%" stopColor="#DD2A7B" />
              <stop offset="100%" stopColor="#515BD4" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="20" height="20" rx="5.5" fill="url(#igGrad)" />
          <circle cx="12" cy="12" r="4.2" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
          <circle cx="17.2" cy="6.8" r="1.1" fill="#FFFFFF" />
        </svg>
      );
    case 'email':
    default:
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="4" width="20" height="16" rx="3" fill="#EA4335" />
          <path fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M4 6.5l8 6 8-6" />
        </svg>
      );
  }
}
