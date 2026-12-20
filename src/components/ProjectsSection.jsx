import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Layers } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { usePortfolio } from '../context/PortfolioContext';
import { EDITORIAL_EASE, SectionHeading, SkeletonCard, WaveText } from './MotionPrimitives';

export default function ProjectsSection() {
  const { projects, loading } = usePortfolio();

  return (
    <section id="works" className="py-24 sm:py-32 bg-[#191919] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="03 / SELECTED WORKS"
          title="FEATURED PROJECTS"
          rightElement={
            <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">
              {projects.length} Published {projects.length === 1 ? 'Project' : 'Projects'}
            </span>
          }
        />

        {loading && projects.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <SkeletonCard key={i} className="h-[420px]" />
            ))}
          </div>
        ) : projects.length === 0 ? (
          <div className="p-12 text-center border border-white/10 bg-[#222222] text-zinc-400">
            No published projects available yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {projects.map((project, index) => {
              const num = String(index + 1).padStart(2, '0');
              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.6, delay: (index % 2) * 0.1, ease: EDITORIAL_EASE }}
                  className="group relative flex flex-col bg-[#222222] border border-white/10 hover:border-[#E86648] transition-colors duration-300 overflow-hidden"
                >
                  {/* Thumbnail / Visual Header with Reveal + Hover Zoom */}
                  <Link
                    to={`/projects/${project.id}`}
                    data-cursor="VIEW"
                    className="relative block aspect-[16/10] overflow-hidden bg-[#171717] border-b border-white/10"
                  >
                    {project.thumbnailUrl ? (
                      <motion.img
                        src={project.thumbnailUrl}
                        alt={project.name}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    ) : (
                      /* Clean Editorial Cover when no thumbnail image is uploaded yet */
                      <div className="w-full h-full p-8 flex flex-col justify-between bg-gradient-to-br from-[#232323] via-[#1B1B1B] to-[#141414] transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                            <Layers className="w-3.5 h-3.5 text-[#E86648]" />
                            {project.category}
                          </span>
                          <span className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest bg-[#E86648]/15 text-[#E86648] border border-[#E86648]/30">
                            {project.status || 'Published'}
                          </span>
                        </div>
                        <div className="font-display text-5xl sm:text-6xl text-white/15 group-hover:text-white/25 transition-colors uppercase leading-none select-none">
                          {project.name}
                        </div>
                      </div>
                    )}

                    {/* Animated Project Number Badge */}
                    <span className="absolute top-4 left-4 px-3 py-1 bg-[#171717]/90 border border-white/10 font-display text-xl tracking-wider text-white group-hover:text-[#E86648] transition-colors">
                      {num}
                    </span>
                  </Link>

                  {/* Card Body */}
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-2">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E86648]">
                          {project.category}
                        </span>
                        {project.featured && (
                          <span className="text-[10px] uppercase tracking-widest text-zinc-400">
                            Featured
                          </span>
                        )}
                      </div>

                      <Link to={`/projects/${project.id}`}>
                        <h3 className="font-display text-3xl sm:text-4xl text-zinc-200 uppercase tracking-wide group-hover:text-[#E86648] transition-colors">
                          <WaveText text={project.name} />
                        </h3>
                      </Link>

                      <p className="mt-3 text-sm text-zinc-400 leading-relaxed line-clamp-3">
                        {project.shortDescription}
                      </p>

                      {/* Tech Stack */}
                      <div className="mt-5 flex flex-wrap gap-2">
                        {(project.techStack || []).slice(0, 6).map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 text-[11px] font-medium bg-[#171717] text-zinc-300 border border-white/10"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="pt-5 border-t border-white/10 flex items-center justify-between gap-4">
                      <Link
                        to={`/projects/${project.id}`}
                        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:text-[#E86648] transition-colors"
                      >
                        <span>View Project</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>

                      <div className="flex items-center gap-3">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.name} GitHub Repository`}
                            className="p-2 bg-[#171717] border border-white/10 text-zinc-300 hover:text-white hover:border-[#E86648] transition-colors"
                          >
                            <GitHubIcon className="w-4 h-4" />
                          </a>
                        )}
                        {(project.liveUrl || project.appUrl) && (
                          <a
                            href={project.liveUrl || project.appUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.name} Live Demo`}
                            className="p-2 bg-[#171717] border border-white/10 text-zinc-300 hover:text-white hover:border-[#E86648] transition-colors"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
