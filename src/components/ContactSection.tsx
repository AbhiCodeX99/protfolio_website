import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  AlertCircle,
  CheckCircle2,
  Copy,
  Check,
} from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';
import { SocialBrandIcon } from './TechIcons';
import {
  buildMailtoHref,
  ContactFormValues,
  ContactValidationErrors,
  hasValidationErrors,
  validateContactForm,
} from '../utils/portfolioHelpers';

const GOOGLE_MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=Thane,Maharashtra,India&t=&z=12&ie=UTF8&iwloc=&output=embed';

const EMPTY_FORM_VALUES: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection() {
  const prefersReducedMotion = useReducedMotion();
  const { personal, socials } = PORTFOLIO_CONFIG;

  const [values, setValues] = useState<ContactFormValues>(EMPTY_FORM_VALUES);
  const [draftValues, setDraftValues] = useState<ContactFormValues | null>(null);
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);

  const handleChange = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (preparedMailto) {
      setPreparedMailto(null);
      setDraftValues(null);
    }
  };

  const triggerMailClient = (href: string) => {
    try {
      const link = document.createElement('a');
      link.href = href;
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      window.location.href = href;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateContactForm(values);
    setErrors(validationErrors);
    if (hasValidationErrors(validationErrors)) {
      setPreparedMailto(null);
      setDraftValues(null);
      return;
    }

    const submittedSnapshot: ContactFormValues = {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    };

    const mailtoHref = buildMailtoHref(personal.email, submittedSnapshot);
    setDraftValues(submittedSnapshot);
    setPreparedMailto(mailtoHref);
    setValues(EMPTY_FORM_VALUES);
    setErrors({});

    if (mailtoHref) {
      triggerMailClient(mailtoHref);
    }
  };

  const handleOpenGmailClick = () => {
    setPreparedMailto(null);
    setDraftValues(null);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const activeDraft = draftValues ?? EMPTY_FORM_VALUES;
  const gmailComposeHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    personal.email
  )}&su=${encodeURIComponent(activeDraft.subject)}&body=${encodeURIComponent(
    `Name: ${activeDraft.name}\nEmail: ${activeDraft.email}\n\n${activeDraft.message}`
  )}`;

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 bg-[#FAF9FE] dark:bg-[#0C0D14] border-b border-violet-100/70 dark:border-zinc-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-100/70 dark:bg-violet-950/70 border border-violet-200/60 dark:border-violet-800/60 text-xs font-semibold text-violet-700 dark:text-violet-300 tracking-wide uppercase mb-2">
            <span>Get In Touch</span>
          </div>
          <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-slate-900 dark:text-slate-50 text-balance">
            Let&apos;s Build Something Together
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            Open to internships, full-time graduate opportunities, and freelance full-stack development projects. Feel free to reach out via email or through the contact form below.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Contact Info Cards + Socials + Google Map */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="grid grid-cols-1 gap-3.5">
              {/* Email Card */}
              <div className="rounded-2xl border border-violet-100/90 dark:border-zinc-800 bg-white dark:bg-zinc-900/95 p-4 flex items-center justify-between gap-3 shadow-xs hover:border-violet-200 dark:hover:border-zinc-700 transition-colors">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-violet-50 dark:bg-violet-950/60 border border-violet-100/60 dark:border-violet-800/60 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-violet-600 dark:text-violet-400" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Email</p>
                    <a
                      href={`mailto:${personal.email}`}
                      className="text-sm font-bold text-slate-900 dark:text-slate-100 hover:text-violet-600 dark:hover:text-violet-400 truncate block transition-colors"
                    >
                      {personal.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="px-3 py-1.5 rounded-xl border border-violet-200/80 dark:border-zinc-700 bg-violet-50/50 dark:bg-zinc-800 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-violet-100/60 dark:hover:bg-zinc-700 inline-flex items-center gap-1.5 shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone Card */}
              <div className="rounded-2xl border border-violet-100/90 dark:border-zinc-800 bg-white dark:bg-zinc-900/95 p-4 flex items-center gap-3.5 shadow-xs hover:border-violet-200 dark:hover:border-zinc-700 transition-colors">
                <div className="w-11 h-11 rounded-xl bg-violet-50 dark:bg-violet-950/60 border border-violet-100/60 dark:border-violet-800/60 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-violet-600 dark:text-violet-400" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Phone</p>
                  <a
                    href={`tel:${personal.phone.replace(/\s+/g, '')}`}
                    className="text-sm font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
                  >
                    {personal.phone}
                  </a>
                </div>
              </div>

              {/* Location Card */}
              <div className="rounded-2xl border border-violet-100/90 dark:border-zinc-800 bg-white dark:bg-zinc-900/95 p-4 flex items-center gap-3.5 shadow-xs hover:border-violet-200 dark:hover:border-zinc-700 transition-colors">
                <div className="w-11 h-11 rounded-xl bg-violet-50 dark:bg-violet-950/60 border border-violet-100/60 dark:border-violet-800/60 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-violet-600 dark:text-violet-400" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Location</p>
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {personal.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="rounded-2xl border border-violet-100/90 dark:border-zinc-800 bg-white dark:bg-zinc-900/95 p-4 shadow-xs">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-3">
                Connect Online
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target={social.id === 'email' ? undefined : '_blank'}
                    rel={social.id === 'email' ? undefined : 'noopener noreferrer'}
                    className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-violet-100/80 dark:border-zinc-800 bg-[#FAF9FE] dark:bg-zinc-950/60 hover:bg-white dark:hover:bg-zinc-800 hover:border-violet-300 dark:hover:border-violet-500 text-xs font-semibold text-slate-800 dark:text-slate-200 transition-all"
                  >
                    <SocialBrandIcon id={social.id} className="w-4 h-4 shrink-0" />
                    <span className="truncate">{social.label}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Google Map Embed: Thane, Maharashtra */}
            <div className="rounded-3xl border border-violet-100/90 dark:border-zinc-800 bg-white dark:bg-zinc-900/95 overflow-hidden shadow-sm shadow-violet-950/3">
              <div className="px-4 py-3 border-b border-violet-100/80 dark:border-zinc-800 flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  Thane, Maharashtra, India
                </span>
              </div>
              <div className="aspect-[16/10] w-full bg-violet-50/40 dark:bg-zinc-800">
                <iframe
                  title="Google Map of Thane, Maharashtra, India"
                  src={GOOGLE_MAPS_EMBED_URL}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
            </div>
          </motion.div>

          {/* Right Column: Validated Mailto Contact Form */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              data-testid="contact-form"
              className="rounded-3xl border border-violet-100/90 dark:border-zinc-800 bg-white dark:bg-zinc-900/95 p-6 sm:p-8 space-y-5 shadow-sm shadow-violet-950/3"
            >
              <div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-900 dark:text-slate-50">
                  Send a Direct Message
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  Have a question or project in mind? Send me a message using the form below. I&apos;d be happy to hear from you!
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder=""
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    className={`w-full rounded-xl border px-4 py-3 text-sm bg-[#FAF9FE]/60 dark:bg-zinc-950 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:bg-white dark:focus:bg-zinc-950 focus:outline-none focus:ring-2 transition-all ${
                      errors.name
                        ? 'border-red-400 dark:border-red-500 focus:ring-red-500/20 focus:border-red-500'
                        : 'border-violet-200/80 dark:border-zinc-700 focus:ring-violet-500/25 focus:border-violet-500'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="error-name"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600 dark:text-red-400"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder=""
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={`w-full rounded-xl border px-4 py-3 text-sm bg-[#FAF9FE]/60 dark:bg-zinc-950 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:bg-white dark:focus:bg-zinc-950 focus:outline-none focus:ring-2 transition-all ${
                      errors.email
                        ? 'border-red-400 dark:border-red-500 focus:ring-red-500/20 focus:border-red-500'
                        : 'border-violet-200/80 dark:border-zinc-700 focus:ring-violet-500/25 focus:border-violet-500'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="error-email"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600 dark:text-red-400"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  placeholder=""
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                  className={`w-full rounded-xl border px-4 py-3 text-sm bg-[#FAF9FE]/60 dark:bg-zinc-950 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:bg-white dark:focus:bg-zinc-950 focus:outline-none focus:ring-2 transition-all ${
                    errors.subject
                      ? 'border-red-400 dark:border-red-500 focus:ring-red-500/20 focus:border-red-500'
                      : 'border-violet-200/80 dark:border-zinc-700 focus:ring-violet-500/25 focus:border-violet-500'
                  }`}
                />
                {errors.subject && (
                  <p
                    id="error-subject"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600 dark:text-red-400"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder=""
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  className={`w-full rounded-xl border px-4 py-3 text-sm bg-[#FAF9FE]/60 dark:bg-zinc-950 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:bg-white dark:focus:bg-zinc-950 focus:outline-none focus:ring-2 resize-y transition-all ${
                    errors.message
                      ? 'border-red-400 dark:border-red-500 focus:ring-red-500/20 focus:border-red-500'
                      : 'border-violet-200/80 dark:border-zinc-700 focus:ring-violet-500/25 focus:border-violet-500'
                  }`}
                />
                {errors.message && (
                  <p
                    id="error-message"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600 dark:text-red-400"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              {preparedMailto && (
                <div
                  role="status"
                  data-testid="mailto-ready-banner"
                  className="rounded-2xl border border-emerald-200 dark:border-emerald-900/70 bg-emerald-50 dark:bg-emerald-950/40 p-4 text-xs sm:text-sm text-emerald-900 dark:text-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                    <span>Your message is ready to send!</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <a
                      href={gmailComposeHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={handleOpenGmailClick}
                      className="px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold whitespace-nowrap transition-colors"
                    >
                      Open in Gmail
                    </a>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  data-testid="contact-submit-btn"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white text-sm font-semibold shadow-sm shadow-violet-500/25 hover:shadow-md hover:shadow-violet-500/35 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-900"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Compose Email</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}