import { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, Globe, Layers } from 'lucide-react';
import { GitHubIcon } from '../components/BrandIcons';
import { usePortfolio } from '../context/PortfolioContext';
import { getProjectById } from '../services/projectService';
import { EDITORIAL_EASE, SkeletonCard } from '../components/MotionPrimitives';

export default function ProjectDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { projects } = usePortfolio();

  const [project, setProject] = useState(() => projects.find((p) => p.id === id) || null);
  const [loading, setLoading] = useState(!project);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    let active = true;

    const liveMatch = projects.find((p) => p.id === id);
    if (liveMatch) {
      setProject(liveMatch);
      setLoading(false);
    } else {
      setLoading(true);
      getProjectById(id)
        .then((fetched) => {
          if (active) {
            setProject(fetched);
            setLoading(false);
          }
        })
        .catch(() => {
          if (active) setLoading(false);
        });
    }

    return () => {
      active = false;
    };
  }, [id, projects]);

  if (loading) {
    return (
      <main className="min-h-screen pt-32 pb-24 bg-[#171717]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 space-y-6">
          <SkeletonCard className="h-10 w-40" />
          <SkeletonCard className="h-24 w-3/4" />
          <SkeletonCard className="h-96 w-full" />
        </div>
      </main>
    );
  }

  if (!project) {
    return (
      <main className="min-h-screen pt-36 pb-24 bg-[#171717] flex items-center justify-center px-5">
        <div className="max-w-lg text-center p-10 bg-[#222222] border border-white/10">
          <p className="font-display text-5xl text-white uppercase">PROJECT NOT FOUND</p>
          <p className="mt-3 text-sm text-zinc-400">
            This project may have been unpublished or moved.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-[#E86648] text-white text-xs font-semibold uppercase tracking-[0.18em]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portfolio</span>
          </Link>
        </div>
      </main>
    );
  }

  const gallery = Array.isArray(project.galleryImages) ? project.galleryImages : [];

  return (
    <motion.main
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
      className="min-h-screen pt-28 pb-24 bg-[#171717]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Back Button */}
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400 hover:text-[#E86648] transition-colors mb-10 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Works</span>
        </button>

        {/* Header */}
        <div className="border-b border-white/10 pb-8 mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#E86648]">
              <Layers className="w-3.5 h-3.5" />
              {project.category}
            </span>
            {project.status && (
              <span className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest bg-[#222222] text-zinc-300 border border-white/10">
                {project.status}
              </span>
            )}
          </div>

          <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl text-white uppercase leading-[0.9] tracking-tight">
            {project.name}
          </h1>

          <p className="mt-6 max-w-3xl text-base sm:text-lg text-zinc-300 leading-relaxed">
            {project.shortDescription}
          </p>

          {/* Action Links */}
          <div className="mt-8 flex flex-wrap gap-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#E86648] hover:bg-[#F27A5E] text-white text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
              >
                <Globe className="w-4 h-4" />
                <span>Live Deployment</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {project.appUrl && project.appUrl !== project.liveUrl && (
              <a
                href={project.appUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#222222] hover:border-[#E86648] border border-white/15 text-white text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
              >
                <span>Open Application</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#222222] hover:border-[#E86648] border border-white/15 text-white text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
              >
                <GitHubIcon className="w-4 h-4" />
                <span>Source Code</span>
              </a>
            )}
          </div>
        </div>

        {/* Hero Visual */}
        {project.thumbnailUrl && (
          <div className="mb-12 border border-white/10 bg-[#222222] overflow-hidden">
            <img
              src={project.thumbnailUrl}
              alt={project.name}
              className="w-full max-h-[540px] object-cover"
            />
          </div>
        )}

        {/* Details & Tech Stack */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 p-6 sm:p-8 bg-[#222222] border border-white/10">
            <h2 className="font-display text-3xl text-white uppercase tracking-wide mb-4">
              OVERVIEW &amp; ARCHITECTURE
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed whitespace-pre-line">
              {project.detailedDescription || project.shortDescription}
            </p>
          </div>

          <aside className="lg:col-span-4 p-6 sm:p-8 bg-[#222222] border border-white/10 self-start">
            <h2 className="font-display text-3xl text-white uppercase tracking-wide mb-4">
              TECH STACK
            </h2>
            <div className="flex flex-wrap gap-2">
              {(project.techStack || []).map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 text-xs font-medium bg-[#171717] text-zinc-200 border border-white/10"
                >
                  {tech}
                </span>
              ))}
            </div>
          </aside>
        </div>

        {/* Gallery */}
        {gallery.length > 0 && (
          <div className="mt-14">
            <h2 className="font-display text-3xl text-white uppercase tracking-wide mb-6">
              PROJECT GALLERY
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {gallery.map((imgUrl, idx) => (
                <div
                  key={imgUrl + idx}
                  className="border border-white/10 bg-[#222222] overflow-hidden"
                >
                  <img
                    src={imgUrl}
                    alt={`${project.name} screenshot ${idx + 1}`}
                    loading="lazy"
                    className="w-full h-72 object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.main>
  );
}
