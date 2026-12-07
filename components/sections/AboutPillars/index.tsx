"use client";

import { motion } from "framer-motion";
import { BookOpen, HeartHandshake, ShieldCheck } from "lucide-react";
import type { MeetShohiniSectionData } from "../../types";

const EASE = [0.22, 1, 0.36, 1] as const;

function getPillarIcon(icon: string) {
  switch (icon) {
    case "heart":
      return <HeartHandshake className="w-6 h-6" />;
    case "shield":
      return <ShieldCheck className="w-6 h-6" />;
    case "book":
    default:
      return <BookOpen className="w-6 h-6" />;
  }
}

export default function AboutPillars({ data }: { data: MeetShohiniSectionData }) {
  return (
    <section className="py-14 sm:py-18 bg-[#F7F4ED]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#3c5758] mb-3">
            <span className="w-10 h-px bg-[#173F40]/25" />
            <span>{data.pillars_eyebrow}</span>
            <span className="w-10 h-px bg-[#173F40]/25" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#173F40]">
            {data.pillars_title}
          </h2>

          <p className="mt-3 text-sm sm:text-base text-[#354645] leading-relaxed">
            {data.pillars_subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.pillars.map((pillar, idx) => (
            <motion.article
              key={pillar.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
              whileHover={{ y: -4 }}
              className="group relative overflow-hidden rounded-2xl bg-[#fbfaf7] border border-[#173F40]/12 hover:border-[#173F40]/35 p-6 sm:p-7 shadow-xs hover:shadow-md transition-all"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-3 -right-3 w-24 h-14 rounded-tl-[48px] bg-[#A8BDB0]/35 group-hover:bg-[#A8BDB0]/55 transition-colors"
              />

              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-[#A8BDB0]/30 text-[#173F40] flex items-center justify-center mb-5">
                  {getPillarIcon(pillar.icon)}
                </div>

                <h3 className="font-serif text-xl font-semibold text-[#173F40]">
                  {pillar.title}
                </h3>

                <p className="mt-2.5 text-xs sm:text-sm text-[#4b5856] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
