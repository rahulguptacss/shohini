"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { CategoriesSectionData } from "../../types";

const EASE = [0.22, 1, 0.36, 1] as const;

export function CategoryIcon({ icon }: { icon: string }) {
  const cls = "w-9 h-9 text-[#173F40] shrink-0";
  switch (icon) {
    case "ot-light":
      return (
        <svg className={cls} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 4v6" />
          <ellipse cx="20" cy="18" rx="14" ry="7" />
          <circle cx="20" cy="18" r="2.2" />
          <circle cx="12" cy="17" r="1.4" />
          <circle cx="28" cy="17" r="1.4" />
          <circle cx="15" cy="21" r="1.4" />
          <circle cx="25" cy="21" r="1.4" />
        </svg>
      );
    case "book":
      return (
        <svg className={cls} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 11c-3.5-2.5-8.5-3-13-2v21c4.5-1 9.5-.5 13 2 3.5-2.5 8.5-3 13-2V9c-4.5-1-9.5-.5-13 2z" />
          <path d="M20 11v21" />
        </svg>
      );
    case "heart-hand":
      return (
        <svg className={cls} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22.5 19.5c3.5-2.8 6-5.2 6-8a4 4 0 0 0-7-2.6A4 4 0 0 0 14.5 11.5c0 2.8 2.5 5.2 6 8z" />
          <path d="M6 27h7l5 2.5h9.5a2.2 2.2 0 0 1 0 4.4H17l-6-2.4H6" />
          <path d="M6 25v9" />
        </svg>
      );
    case "notes":
      return (
        <svg className={cls} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="7" y="8" width="21" height="24" rx="2" />
          <path d="M12 14h10M12 19h8M12 24h6" />
          <path d="M25 27l8-8 3 3-8 8-4 1 1-4z" />
        </svg>
      );
    case "coffee":
      return (
        <svg className={cls} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 17h18v7a8 8 0 0 1-8 8h-2a8 8 0 0 1-8-8v-7z" />
          <path d="M27 19h3a3 3 0 0 1 0 6h-3" />
          <path d="M7 33h22" />
          <path d="M14 12c0-2 2-2.5 2-4.5M19 12c0-2 2-2.5 2-4.5M24 12c0-2 2-2.5 2-4.5" />
        </svg>
      );
    case "flask":
    default:
      return (
        <svg className={cls} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 7h8M17 7v7l-8 14a3 3 0 0 0 2.6 4.5h16.8A3 3 0 0 0 31 28L23 14V7" />
          <path d="M12 24h16" />
          <circle cx="17" cy="28" r="1" fill="currentColor" />
          <circle cx="22" cy="27" r="1" fill="currentColor" />
        </svg>
      );
  }
}

export default function Categories({
  data,
}: {
  data: CategoriesSectionData;
}) {
  return (
    <section id={data.id} className="py-14 sm:py-16 bg-[#F7F4ED]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header with Hairline Rules */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ duration: 0.45, ease: EASE }}
          className="flex items-center justify-center gap-4 mb-9 sm:mb-10"
        >
          <span className="h-px flex-1 max-w-[160px] bg-[#173F40]/20" />
          <h2 className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#173F40] text-center">
            {data.eyebrow}
          </h2>
          <span className="h-px flex-1 max-w-[160px] bg-[#173F40]/20" />
        </motion.div>

        {/* 3x2 Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {data.items.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE }}
              whileHover={{ y: -3 }}
            >
              <Link
                href={`/blog?category=${encodeURIComponent(item.title)}`}
                className="group relative overflow-hidden rounded-xl border border-[#173F40]/12 bg-[#fbfaf7] hover:border-[#173F40]/35 px-5 py-5 flex items-center gap-4 shadow-xs hover:shadow-md transition-all"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2 -right-2 w-24 h-12 rounded-tl-[48px] bg-[#A8BDB0]/75 group-hover:bg-[#cfddd3] transition-colors"
                />

                <div className="relative z-10 flex items-center gap-4 w-full">
                  <CategoryIcon icon={item.icon} />
                  <span className="font-serif text-[17px] sm:text-lg font-semibold text-[#122728] leading-snug">
                    {item.title}
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
