"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { HeroSectionData } from "../../types";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero({ data }: { data: HeroSectionData }) {
  return (
    <section
      id={data.id}
      className="relative bg-[#F7F4ED] overflow-hidden border-b border-[#173F40]/10"
    >
      <div className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center min-h-[430px] sm:min-h-[480px]">
          {/* Left Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="lg:col-span-6 relative z-20 px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20"
          >
            <div className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4b5856] mb-4">
              <span>{data.eyebrow}</span>
              <span className="w-16 h-px bg-[#173F40]/25" />
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[52px] font-semibold leading-[1.08] text-[#122728]">
              <span className="block">{data.title_line_1}</span>
              <span className="block italic font-medium text-[#173F40]">
                {data.title_line_2}
              </span>
            </h1>

            <p className="mt-4 text-sm sm:text-[15px] text-[#3f4c4a] leading-relaxed max-w-md">
              {data.description}
            </p>

            <div className="mt-7">
              <Link
                href={data.button_href}
                className="inline-flex items-center gap-2.5 rounded-lg bg-[#173F40] hover:bg-[#102e2f] text-white px-6 py-3 text-xs sm:text-[13px] font-semibold shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>{data.button_text}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          {/* Right Operating Theatre Visual with Curved Sage/Cream Sweep */}
          <motion.div
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, ease: EASE }}
            className="lg:col-span-6 relative h-[300px] sm:h-[380px] lg:h-[490px] w-full overflow-hidden"
          >
            <Image
              src={data.image}
              alt={data.image_alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover object-center"
            />

            {/* Soft Organic Curved Diagonal Mask on Desktop Left Edge */}
            <svg
              aria-hidden="true"
              viewBox="0 0 180 500"
              preserveAspectRatio="none"
              className="hidden lg:block pointer-events-none absolute inset-y-0 -left-px h-full w-36 z-10"
            >
              <path
                d="M0,0 L115,0 C75,140 50,330 165,500 L0,500 Z"
                fill="#F7F4ED"
              />
              <path
                d="M115,0 C75,140 50,330 165,500 L180,500 C82,340 96,150 132,0 Z"
                fill="#A8BDB0"
                opacity="0.7"
              />
            </svg>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
