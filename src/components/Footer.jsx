import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const FOOTER_NAV = [
  { label: 'Works', target: 'works' },
  { label: 'About', target: 'about' },
  { label: 'Experience', target: 'experience' },
  { label: 'Contact', target: 'contact' },
];

export default function Footer() {
  const { profile, socialLinks, siteSettings } = usePortfolio();
  const location = useLocation();
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();

  const handleNav = (targetId) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#141414] border-t border-white/10 py-14">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b border-white/10">
          <div>
            <p className="font-display text-4xl sm:text-5xl text-white tracking-wider uppercase">
              {profile?.fullName || 'ADITYA VISHWAKARMA'}
            </p>
            <p className="mt-2 text-xs uppercase tracking-[0.2em] text-zinc-500">
              {siteSettings?.availabilityText || 'AVAILABLE FOR FULL-STACK ROLES & FREELANCE'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            {FOOTER_NAV.map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => handleNav(item.target)}
                className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-400 hover:text-[#E86648] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2.5 bg-[#222222] border border-white/10 hover:border-[#E86648] text-xs font-semibold uppercase tracking-[0.18em] text-zinc-200 hover:text-white transition-colors cursor-pointer"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#E86648]" />
          </button>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <p>
            &copy; {currentYear} {profile?.fullName || 'Aditya Vishwakarma'}.{' '}
            {siteSettings?.footerText || 'All rights reserved.'}
          </p>

          <div className="flex flex-wrap items-center gap-5">
            {socialLinks.map((link) => (
              <a
                key={link.id || link.platform}
                href={link.url}
                target={link.url?.startsWith('http') ? '_blank' : undefined}
                rel={link.url?.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="uppercase tracking-[0.16em] text-zinc-400 hover:text-[#E86648] transition-colors"
              >
                {link.platform}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
