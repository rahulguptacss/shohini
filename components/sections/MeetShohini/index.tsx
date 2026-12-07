"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { MeetShohiniSectionData } from "../../types";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function MeetShohini({ data }: { data: MeetShohiniSectionData }) {
  return (
    <section
      id={data.id}
      className="relative bg-gradient-to-r from-[#ecebe5] via-[#A8BDB0] to-[#d8e5dd] border-t border-[#173F40]/10 overflow-hidden"
    >
      {/* Subtle Bottom-Right ECG Pulse Graphic */}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 70"
        fill="none"
        stroke="#173F40"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="pointer-events-none hidden sm:block absolute bottom-3 right-0 w-48 h-16 opacity-35"
      >
        <path d="M0 42h46l10-14 12 30 14-48 12 42 8-10h118" />
      </svg>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
          {/* Left Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="lg:col-span-5 relative pt-8 lg:pt-6 flex justify-center lg:justify-start"
          >
            <div className="relative w-full max-w-[340px] aspect-[4/3.6] overflow-hidden rounded-t-2xl lg:rounded-none">
              <Image
                src={data.image}
                alt={data.image_alt}
                fill
                sizes="(max-width: 1024px) 90vw, 360px"
                className="object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[#e4ece7] to-transparent"
              />
            </div>
          </motion.div>

          {/* Right Bio Copy */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="lg:col-span-7 py-8 lg:py-12"
          >
            <div className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#3c5758] mb-2.5">
              <span>{data.eyebrow}</span>
              <span className="w-16 h-px bg-[#173F40]/25" />
            </div>

            <h2 className="font-serif text-3xl sm:text-[34px] font-semibold text-[#122728] leading-[1.16]">
              {data.title}
            </h2>

            <p className="mt-3 text-sm sm:text-[15px] text-[#3f4c4a] leading-relaxed max-w-xl">
              {data.description}
            </p>

            <div className="mt-6">
              <Link
                href={data.button_href}
                className="inline-flex items-center gap-2.5 rounded-lg bg-[#173F40] hover:bg-[#102e2f] text-white px-6 py-3 text-xs sm:text-[13px] font-semibold shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>{data.button_text}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
