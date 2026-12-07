"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, type PanInfo } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { LatestBlogSectionData } from "../../types";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function LatestBlog({ data }: { data: LatestBlogSectionData }) {
  const items = data.items;
  const total = items.length;

  const [cardsPerView, setCardsPerView] = useState(3);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const updateViewport = () => {
      if (window.innerWidth < 768) {
        setCardsPerView(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
    };
    updateViewport();
    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  const shouldSlide = total > cardsPerView;
  const maxIndex = shouldSlide ? Math.max(0, total - cardsPerView) : 0;
  const clampedIndex = Math.min(currentIndex, maxIndex);

  const nextSlide = useCallback(() => {
    if (!shouldSlide) return;
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [shouldSlide, maxIndex]);

  const prevSlide = useCallback(() => {
    if (!shouldSlide) return;
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [shouldSlide, maxIndex]);

  useEffect(() => {
    if (!shouldSlide || isPaused || data.autoplay_ms <= 0) return;
    const timer = window.setInterval(() => {
      nextSlide();
    }, data.autoplay_ms);
    return () => window.clearInterval(timer);
  }, [shouldSlide, isPaused, data.autoplay_ms, nextSlide]);

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (!shouldSlide) return;
    if (info.offset.x < -40 || info.velocity.x < -250) {
      nextSlide();
    } else if (info.offset.x > 40 || info.velocity.x > 250) {
      prevSlide();
    }
  };

  return (
    <section id={data.id} className="py-14 sm:py-16 bg-[#F7F4ED] overflow-hidden">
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

        {/* Responsive Auto-Slide Blog Track */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          <div className="overflow-hidden -mx-3 py-2">
            <motion.div
              animate={{
                x: shouldSlide
                  ? `-${clampedIndex * (100 / cardsPerView)}%`
                  : "0%",
              }}
              transition={{ duration: 0.7, ease: EASE }}
              drag={shouldSlide ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.08}
              onDragEnd={handleDragEnd}
              className={`flex ${
                shouldSlide
                  ? "touch-pan-y cursor-grab active:cursor-grabbing"
                  : ""
              }`}
            >
              {items.map((item, idx) => (
                <div
                  key={item.slug}
                  className="shrink-0 w-full md:w-1/2 lg:w-1/3 px-3"
                >
                  <motion.article
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-20px" }}
                    transition={{
                      duration: 0.45,
                      delay: Math.min(idx, 2) * 0.06,
                      ease: EASE,
                    }}
                    whileHover={{ y: -4 }}
                    className="h-full group rounded-xl bg-white border border-[#173F40]/12 hover:border-[#173F40]/35 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col select-none"
                  >
                    <Link
                      href={`/blog/${item.slug}`}
                      draggable={false}
                      className="flex flex-col flex-1"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#A8BDB0]">
                        <Image
                          src={item.image}
                          alt={item.image_alt}
                          fill
                          draggable={false}
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>

                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <h3 className="font-serif text-xl font-semibold text-[#122728] group-hover:text-[#173F40] transition-colors leading-snug">
                          {item.title}
                        </h3>

                        <div className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#173F40]">
                          <span>{data.read_more_text}</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                        </div>
                      </div>
                    </Link>
                  </motion.article>
                </div>
              ))}
            </motion.div>
          </div>

          {shouldSlide && (
            <div className="mt-6 flex items-center justify-between gap-4">
              <div className="flex items-center gap-1.5">
                {Array.from({ length: maxIndex + 1 }).map((_, dotIdx) => {
                  const isActive = dotIdx === clampedIndex;
                  return (
                    <button
                      key={dotIdx}
                      type="button"
                      onClick={() => setCurrentIndex(dotIdx)}
                      aria-label={items[dotIdx]?.title}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        isActive
                          ? "w-7 bg-[#173F40]"
                          : "w-2 bg-[#173F40]/20 hover:bg-[#173F40]/50"
                      }`}
                    />
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label={data.prev_aria}
                  className="w-9 h-9 rounded-full bg-white border border-[#173F40]/15 text-[#173F40] hover:bg-[#173F40] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label={data.next_aria}
                  className="w-9 h-9 rounded-full bg-white border border-[#173F40]/15 text-[#173F40] hover:bg-[#173F40] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
