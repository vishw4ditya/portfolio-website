import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Award } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { EDITORIAL_EASE, SectionHeading } from './MotionPrimitives';

export default function EducationSection() {
  const { education } = usePortfolio();

  return (
    <section id="education" className="py-24 sm:py-32 bg-[#191919] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading eyebrow="05 / ACADEMIC FOUNDATION" title="EDUCATION" />

        {education.length === 0 ? (
          <div className="p-10 text-center border border-white/10 bg-[#222222] text-zinc-400">
            No education records published yet.
          </div>
        ) : (
          <div className="relative pl-6 sm:pl-10 border-l border-white/15 space-y-8">
            {education.map((edu, idx) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: EDITORIAL_EASE }}
                className="relative p-6 sm:p-8 bg-[#222222] border border-white/10 hover:border-[#E86648]/60 transition-colors"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] sm:-left-[47px] top-8 w-3.5 h-3.5 rounded-full bg-[#E86648] ring-4 ring-[#191919]"
                />

                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 flex items-center justify-center bg-[#171717] border border-white/10 text-[#E86648] shrink-0">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-display text-3xl sm:text-4xl text-white uppercase tracking-wide">
                        {edu.institution}
                      </h3>
                      <p className="text-base text-zinc-200 font-medium mt-1">
                        {edu.degree}
                        {edu.specialization ? ` in ${edu.specialization}` : ''}
                      </p>
                      {edu.grade && (
                        <p className="mt-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#E86648]">
                          <Award className="w-3.5 h-3.5" />
                          <span>{edu.grade}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#171717] border border-white/10 text-xs font-medium uppercase tracking-widest text-zinc-300 self-start">
                    <Calendar className="w-3.5 h-3.5 text-[#E86648]" />
                    <span>
                      {edu.startDate} – {edu.endDate}
                    </span>
                  </div>
                </div>

                {Array.isArray(edu.highlights) && edu.highlights.length > 0 && (
                  <ul className="mt-5 pt-5 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {edu.highlights.map((item, hIdx) => (
                      <li key={hIdx} className="text-sm text-zinc-400 flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 bg-[#E86648] mt-2 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
