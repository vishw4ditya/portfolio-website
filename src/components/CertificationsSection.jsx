import { motion } from 'framer-motion';
import { Award, ExternalLink, FileText } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { EDITORIAL_EASE, SectionHeading, WaveText } from './MotionPrimitives';

export default function CertificationsSection() {
  const { certifications } = usePortfolio();

  return (
    <section id="certifications" className="py-24 sm:py-32 bg-[#171717] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="06 / CREDENTIALS"
          title="CERTIFICATIONS"
          rightElement={
            <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">
              Verified Technical Learning
            </span>
          }
        />

        {certifications.length === 0 ? (
          <div className="p-10 text-center border border-white/10 bg-[#222222] text-zinc-400">
            No certifications published yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certifications.map((cert, idx) => (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: (idx % 2) * 0.08, ease: EDITORIAL_EASE }}
                className="group p-6 sm:p-7 bg-[#222222] border border-white/10 hover:border-[#E86648] transition-colors flex flex-col justify-between gap-5"
              >
                <div className="flex items-start gap-4">
                  {cert.imageUrl ? (
                    <img
                      src={cert.imageUrl}
                      alt={cert.title}
                      loading="lazy"
                      className="w-16 h-16 object-cover bg-[#171717] border border-white/10 shrink-0"
                    />
                  ) : (
                    <div className="w-12 h-12 flex items-center justify-center bg-[#171717] border border-white/10 text-[#E86648] shrink-0">
                      <Award className="w-6 h-6" />
                    </div>
                  )}

                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-3 mb-1.5">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E86648]">
                        {cert.issuer}
                      </span>
                      {cert.issueDate && (
                        <span className="text-xs text-zinc-400">{cert.issueDate}</span>
                      )}
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl text-white uppercase tracking-wide leading-tight group-hover:text-[#E86648] transition-colors">
                      <WaveText text={cert.title} />
                    </h3>
                  </div>
                </div>

                {(cert.credentialUrl || cert.pdfUrl) && (
                  <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-4">
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-200 hover:text-[#E86648] transition-colors"
                      >
                        <span>Verify Credential</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {cert.pdfUrl && (
                      <a
                        href={cert.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-200 hover:text-[#E86648] transition-colors"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>View PDF</span>
                      </a>
                    )}
                  </div>
                )}
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
