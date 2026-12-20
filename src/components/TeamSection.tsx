import { motion } from 'framer-motion';
import { CheckCircle2, MapPin } from 'lucide-react';
import { COMPANY_INFO, FOUNDERS } from '../config/siteConfig';

export function TeamSection() {
  return (
    <section id="team" className="bg-white py-20 sm:py-24 border-t border-[#E6EEEA] scroll-mt-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Mission & location intro */}
          <div className="lg:col-span-5">
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.75rem,2.7vw,2.2rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#101A18]">
              Built in Addis Ababa by Founders Who Understand Local Business.
            </h2>

            <p className="mt-4 text-[15px] leading-[1.68] text-[#455650]">
              {COMPANY_INFO.positioning}
            </p>

            <div className="mt-6 rounded-2xl border border-[#D4ECDF] bg-[#EEF9F3] p-5">
              <p className="text-[12.5px] font-bold text-[#123D32]">Our Mission</p>
              <p className="mt-1.5 text-[14px] leading-[1.62] text-[#1D4336]">
                {COMPANY_INFO.mission}
              </p>
            </div>

            <div className="mt-5 flex items-center gap-2 text-[13.5px] font-semibold text-[#52625C]">
              <MapPin className="h-4 w-4 text-[#16A378]" aria-hidden="true" />
              <span>{COMPANY_INFO.location}</span>
            </div>
          </div>

          {/* Founding Team Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {FOUNDERS.map((founder, idx) => (
              <motion.article
                key={founder.name}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col rounded-2xl border border-[#E2EAE6] bg-[#F8FAF9] p-6"
              >
                {/* Clean editorial portrait placeholder */}
                <div className="flex items-center gap-4">
                  <div
                    className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#123D32] to-[#16A378] font-[family-name:var(--font-display)] text-[20px] font-extrabold text-white shadow-sm"
                    aria-label={`Portrait placeholder for ${founder.name}`}
                  >
                    {founder.initials}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-[family-name:var(--font-display)] text-[18px] font-extrabold text-[#123D32]">
                      {founder.name}
                    </h3>
                    <p className="text-[13px] font-semibold text-[#16A378]">{founder.role}</p>
                    <p className="text-[12px] text-[#5C6B66]">{founder.focus}</p>
                  </div>
                </div>

                <ul className="mt-5 flex-1 space-y-2.5 border-t border-[#E2EAE6] pt-4">
                  {founder.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-[13.5px] leading-[1.5] text-[#455650]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#16A378]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 text-[11.5px] text-[#6B7A74]">
                  Portrait placeholder — official photo coming soon
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
