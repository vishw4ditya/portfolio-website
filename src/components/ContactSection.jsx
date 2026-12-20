import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  Download,
  Send,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { usePortfolio } from '../context/PortfolioContext';
import { submitContactMessage } from '../services/contactService';
import { MagneticWrap, RevealSection, SectionHeading } from './MotionPrimitives';

export default function ContactSection() {
  const { profile, socialLinks } = usePortfolio();

  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [submitting, setSubmitting] = useState(false);
  const [resumeNotice, setResumeNotice] = useState('');

  const findLink = (platformName) =>
    socialLinks.find((s) => s.platform?.toLowerCase() === platformName.toLowerCase());

  const githubLink = findLink('github')?.url || 'https://github.com/vishw4ditya';
  const linkedinLink =
    findLink('linkedin')?.url || 'https://linkedin.com/in/aditya-vishwakarma-288511292';
  const emailAddress = profile?.email || 'aditya7526089488@gmail.com';
  const phoneNumber = profile?.phone || '+91 9519761670';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: 'idle', text: '' });

    try {
      const result = await submitContactMessage(form);
      setStatus({
        type: 'success',
        text:
          result.mode === 'firebase'
            ? 'Thank you! Your message has been delivered successfully.'
            : 'Message validated and recorded in local preview mode. Connect Firebase .env to persist to Firestore.',
      });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus({
        type: 'error',
        text: err.message || 'Failed to send message. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleResumeDownload = () => {
    if (profile?.resumeUrl) {
      window.open(profile.resumeUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setResumeNotice(
      'Resume PDF will be linked automatically once uploaded from the Admin Dashboard.'
    );
    setTimeout(() => setResumeNotice(''), 4000);
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#171717] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="08 / GET IN TOUCH"
          title="LET'S WORK TOGETHER"
          rightElement={
            <MagneticWrap strength={0.2}>
              <button
                type="button"
                onClick={handleResumeDownload}
                className="inline-flex items-center gap-2.5 px-5 py-3 bg-[#E86648] hover:bg-[#F27A5E] text-white text-xs font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </button>
            </MagneticWrap>
          }
        />

        {resumeNotice && (
          <div className="mb-8 p-4 bg-[#222222] border border-[#E86648]/50 text-xs text-zinc-200 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-[#E86648] shrink-0" />
            <span>{resumeNotice}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Contact Channels */}
          <RevealSection className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <h3 className="font-display text-3xl sm:text-4xl text-white uppercase tracking-wide">
                HAVE A PROJECT OR ROLE IN MIND?
              </h3>
              <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
                I&apos;m open to Full-Stack Developer roles, product engineering collaborations,
                and freelance web applications. Reach out directly or send a message using the form.
              </p>

              <div className="mt-8 space-y-4">
                <a
                  href={`mailto:${emailAddress}`}
                  className="group flex items-center justify-between p-4 bg-[#222222] border border-white/10 hover:border-[#E86648] transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <Mail className="w-4 h-4 text-[#E86648] shrink-0" />
                    <span className="text-sm text-zinc-200 truncate">{emailAddress}</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-[#E86648] shrink-0" />
                </a>

                <a
                  href={`tel:${phoneNumber.replace(/\s+/g, '')}`}
                  className="group flex items-center justify-between p-4 bg-[#222222] border border-white/10 hover:border-[#E86648] transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <Phone className="w-4 h-4 text-[#E86648] shrink-0" />
                    <span className="text-sm text-zinc-200">{phoneNumber}</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-[#E86648] shrink-0" />
                </a>

                <div className="grid grid-cols-2 gap-4 pt-2">
                  <a
                    href={linkedinLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between p-4 bg-[#222222] border border-white/10 hover:border-[#E86648] transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <LinkedInIcon className="w-4 h-4 text-[#E86648]" />
                      <span className="text-xs font-semibold uppercase tracking-wider text-zinc-200">
                        LinkedIn
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-[#E86648]" />
                  </a>

                  <a
                    href={githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between p-4 bg-[#222222] border border-white/10 hover:border-[#E86648] transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <GitHubIcon className="w-4 h-4 text-[#E86648]" />
                      <span className="text-xs font-semibold uppercase tracking-wider text-zinc-200">
                        GitHub
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-[#E86648]" />
                  </a>
                </div>
              </div>
            </div>
          </RevealSection>

          {/* Right Contact Form */}
          <RevealSection delay={0.12} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 sm:p-8 bg-[#222222] border border-white/10 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-400 mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Aditya Vishwakarma"
                    className="w-full px-4 py-3 bg-[#171717] border border-white/10 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#E86648] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-400 mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 bg-[#171717] border border-white/10 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#E86648] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-400 mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Full-Stack Opportunity / Project Inquiry"
                  className="w-full px-4 py-3 bg-[#171717] border border-white/10 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#E86648] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-400 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project, timeline, or role..."
                  className="w-full px-4 py-3 bg-[#171717] border border-white/10 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#E86648] transition-colors resize-y"
                />
              </div>

              {status.type !== 'idle' && (
                <div
                  role="alert"
                  className={`p-4 border text-xs flex items-start gap-2.5 ${
                    status.type === 'success'
                      ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
                      : 'bg-red-950/40 border-red-500/40 text-red-200'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  )}
                  <span>{status.text}</span>
                </div>
              )}

              <motion.button
                type="submit"
                disabled={submitting}
                whileTap={{ scale: 0.99 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#E86648] hover:bg-[#F27A5E] disabled:opacity-60 text-white text-xs font-semibold uppercase tracking-[0.2em] transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? 'Sending...' : 'Send Message'}</span>
              </motion.button>
            </form>
          </RevealSection>
        </div>
      </div>
    </section>
  );
}
