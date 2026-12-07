"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { FeaturedArticleSectionData } from "../../types";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function FeaturedArticle({
  data,
}: {
  data: FeaturedArticleSectionData;
}) {
  return (
    <section
      id={data.id}
      className="relative bg-[#F7F4ED] border-y border-[#173F40]/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
          {/* Left Monitor / OR Image with Diagonal Blend */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="lg:col-span-6 relative h-[280px] sm:h-[340px] lg:h-[390px] w-full overflow-hidden"
          >
            <Image
              src={data.image}
              alt={data.image_alt}
              fill
              sizes="(max-width: 1024px) 100vw, 52vw"
              className="object-cover object-center"
            />

            {/* Soft Diagonal Right Mask on Desktop */}
            <svg
              aria-hidden="true"
              viewBox="0 0 120 400"
              preserveAspectRatio="none"
              className="hidden lg:block pointer-events-none absolute inset-y-0 -right-px h-full w-24 z-10"
            >
              <polygon points="120,0 120,400 0,400 72,0" fill="#F7F4ED" />
            </svg>
          </motion.div>

          {/* Right Editorial Excerpt */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="lg:col-span-6 px-4 sm:px-6 lg:px-10 py-10 sm:py-12"
          >
            <div className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#3c5758] mb-3">
              <span>{data.eyebrow}</span>
              <span className="w-16 h-px bg-[#173F40]/25" />
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#122728] leading-[1.14]">
              {data.title}
            </h2>

            <p className="mt-3.5 text-sm sm:text-[15px] text-[#3f4c4a] leading-relaxed max-w-lg">
              {data.description}
            </p>

            <div className="mt-6">
              <Link
                href={`/blog/${data.slug}`}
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
