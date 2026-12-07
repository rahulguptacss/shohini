"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import type { FaqSectionData } from "../../types";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function FaqSection({ data }: { data: FaqSectionData }) {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <section className="py-14 sm:py-18 bg-[#F7F4ED]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#3c5758] mb-3">
            <span className="w-10 h-px bg-[#173F40]/25" />
            <span>{data.eyebrow}</span>
            <span className="w-10 h-px bg-[#173F40]/25" />
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#122728]">
            {data.title}{" "}
            <span className="italic font-medium text-[#173F40]">
              {data.title_highlight}
            </span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#3f4c4a] leading-relaxed">
            {data.subtitle}
          </p>
        </div>

        <div className="space-y-3">
          {data.items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.question}
                className={`rounded-xl border transition-colors overflow-hidden ${
                  isOpen
                    ? "bg-white border-[#173F40]/30 shadow-sm"
                    : "bg-[#fbfaf7] border-[#173F40]/12 hover:border-[#173F40]/28"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-serif text-lg sm:text-xl font-semibold text-[#122728] leading-snug">
                    {item.question}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? "bg-[#173F40] text-white"
                        : "bg-[#A8BDB0] text-[#173F40]"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-5 pt-2 border-t border-[#173F40]/10 text-sm text-[#3f4c4a] leading-relaxed">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
