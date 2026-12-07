"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
} from "lucide-react";
import { CategoryIcon } from "../Categories";
import type {
  ArticleData,
  CategoryItem,
  LatestBlogSectionData,
} from "../../types";

const EASE = [0.22, 1, 0.36, 1] as const;
const PER_PAGE = 9;

export default function BlogList({
  blogData,
  categories,
  articles,
}: {
  blogData: LatestBlogSectionData;
  categories: CategoryItem[];
  articles: ArticleData[];
}) {
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category");
  const [sortBy, setSortBy] = useState<"latest" | "oldest" | "title">("latest");
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(1);

  const labels = blogData.list_labels;
  const sortOptions: { value: "latest" | "oldest" | "title"; label: string }[] = [
    { value: "latest", label: labels.sort_latest },
    { value: "oldest", label: labels.sort_oldest },
    { value: "title", label: labels.sort_title },
  ];
  const activeSortLabel =
    sortOptions.find((o) => o.value === sortBy)?.label ?? labels.sort_latest;

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setSortOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSortOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const filtered = useMemo(() => {
    const base = activeCategory
      ? articles.filter((a) => a.category === activeCategory)
      : articles;

    const list = [...base];
    if (sortBy === "latest") {
      list.sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
      );
    } else if (sortBy === "oldest") {
      list.sort(
        (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
      );
    } else {
      list.sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }, [activeCategory, articles, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice(
    (currentPage - 1) * PER_PAGE,
    currentPage * PER_PAGE
  );

  const recentItems = useMemo(
    () =>
      [...articles]
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 3),
    [articles]
  );

  return (
    <section className="py-10 sm:py-12 bg-[#F7F4ED]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 8-Column Grid + Sort Header + Pagination */}
          <div className="lg:col-span-8">
            {/* Count & Sort Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <h1 className="font-serif text-xl sm:text-2xl text-[#173F40]">
                <span className="font-bold">
                  {filtered.length} {labels.articles_word}
                </span>{" "}
                <span className="font-normal text-[#354645]">
                  {activeCategory
                    ? labels.in_category_suffix
                    : labels.all_categories_suffix}
                </span>
              </h1>

              <div className="inline-flex items-center gap-2.5 text-xs text-[#354645]">
                <span>{labels.sort_label}</span>
                <div ref={sortRef} className="relative">
                  <button
                    type="button"
                    onClick={() => setSortOpen((prev) => !prev)}
                    aria-haspopup="listbox"
                    aria-expanded={sortOpen}
                    aria-label={labels.sort_label}
                    className={`rounded-lg bg-[#fbfaf7] border px-3.5 py-2 text-xs font-semibold text-[#173F40] inline-flex items-center justify-between gap-2.5 min-w-[126px] transition-colors cursor-pointer ${
                      sortOpen
                        ? "border-[#173F40]"
                        : "border-[#173F40]/18 hover:border-[#173F40]/45"
                    }`}
                  >
                    <span>{activeSortLabel}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-[#173F40] transition-transform duration-200 ${
                        sortOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {sortOpen && (
                      <motion.div
                        role="listbox"
                        initial={{ opacity: 0, y: -6, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -6, scale: 0.98 }}
                        transition={{ duration: 0.16 }}
                        className="absolute right-0 mt-1.5 w-40 z-30 rounded-xl bg-[#fbfaf7] border border-[#173F40]/18 shadow-xl p-1.5 space-y-1"
                      >
                        {sortOptions.map((opt) => {
                          const isSelected = sortBy === opt.value;
                          return (
                            <button
                              key={opt.value}
                              type="button"
                              role="option"
                              aria-selected={isSelected}
                              onClick={() => {
                                setSortBy(opt.value);
                                setPage(1);
                                setSortOpen(false);
                              }}
                              className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                isSelected
                                  ? "bg-[#173F40] text-white font-semibold"
                                  : "text-[#122728] hover:bg-[#A8BDB0]/25"
                              }`}
                            >
                              <span>{opt.label}</span>
                              {isSelected && (
                                <Check className="w-3.5 h-3.5 text-white shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* 3-Column Article Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {pageItems.map((item, idx) => (
                <motion.article
                  key={item.slug}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.04, ease: EASE }}
                  whileHover={{ y: -4 }}
                  className="group rounded-xl bg-white border border-[#173F40]/12 hover:border-[#173F40]/35 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col"
                >
                  <Link
                    href={`/blog/${item.slug}`}
                    className="flex flex-col flex-1"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#A8BDB0]/25">
                      <Image
                        src={item.image}
                        alt={item.image_alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <h2 className="font-serif text-[17px] font-semibold text-[#173F40] leading-snug">
                          {item.title}
                        </h2>
                        {item.excerpt && (
                          <p className="mt-2 text-xs text-[#4b5856] leading-relaxed line-clamp-3">
                            {item.excerpt}
                          </p>
                        )}
                      </div>

                      <div className="mt-4 pt-3 border-t border-[#173F40]/10 flex items-center justify-between gap-2 text-[11px] text-[#4b5856]">
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            <span>{item.date}</span>
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            <span>{item.read_time}</span>
                          </span>
                        </div>
                        <span className="w-6 h-6 rounded-full bg-[#A8BDB0]/30 group-hover:bg-[#173F40] text-[#173F40] group-hover:text-white flex items-center justify-center transition-colors shrink-0">
                          <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="mt-8 flex items-center justify-center gap-2">
                <button
                  type="button"
                  disabled={currentPage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="w-8 h-8 rounded-lg border border-[#173F40]/15 bg-white text-[#173F40] disabled:opacity-40 flex items-center justify-center hover:border-[#173F40]/40 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {Array.from({ length: totalPages }).map((_, i) => {
                  const num = i + 1;
                  const isCurr = num === currentPage;
                  return (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setPage(num)}
                      className={`w-8 h-8 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        isCurr
                          ? "bg-[#173F40] text-white"
                          : "bg-white border border-[#173F40]/15 text-[#173F40] hover:border-[#173F40]/40"
                      }`}
                    >
                      {num}
                    </button>
                  );
                })}

                <button
                  type="button"
                  disabled={currentPage >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="w-8 h-8 rounded-lg border border-[#173F40]/15 bg-white text-[#173F40] disabled:opacity-40 flex items-center justify-center hover:border-[#173F40]/40 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Right 4-Column Sticky Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-[88px] space-y-6">
            {/* All Categories Card */}
            <div className="rounded-2xl bg-[#fbfaf7] border border-[#173F40]/12 p-5 shadow-xs">
              <h2 className="font-serif text-xl font-semibold text-[#173F40] pb-3 border-b border-[#173F40]/10">
                {labels.all_categories_title}
              </h2>

              <div className="mt-3 space-y-1.5">
                {categories.map((cat) => {
                  const isActive = activeCategory === cat.title;
                  return (
                    <Link
                      key={cat.id}
                      href={
                        isActive
                          ? "/blog"
                          : `/blog?category=${encodeURIComponent(cat.title)}`
                      }
                      onClick={() => setPage(1)}
                      className={`group px-3.5 py-2.5 rounded-xl flex items-center justify-between gap-3 text-xs font-semibold transition-all ${
                        isActive
                          ? "bg-[#173F40] text-white shadow-sm"
                          : "text-[#173F40] hover:bg-[#A8BDB0]/25"
                      }`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span
                          className={`scale-75 origin-left shrink-0 ${
                            isActive ? "[&>svg]:text-white" : ""
                          }`}
                        >
                          <CategoryIcon icon={cat.icon} />
                        </span>
                        <span className="truncate">{cat.title}</span>
                      </span>
                      <ArrowRight
                        className={`w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 ${
                          isActive ? "text-white" : "text-[#173F40]/60"
                        }`}
                      />
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Popular in this Category Card */}
            <div className="rounded-2xl bg-[#fbfaf7] border border-[#173F40]/12 p-5 shadow-xs">
              <h2 className="font-serif text-xl font-semibold text-[#173F40] pb-3 border-b border-[#173F40]/10">
                {labels.popular_category_title}
              </h2>

              <div className="mt-3 divide-y divide-[#173F40]/10">
                {recentItems.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="group py-3 flex items-center gap-3.5"
                  >
                    <div className="relative w-16 h-12 rounded-lg overflow-hidden shrink-0 bg-[#A8BDB0]/25">
                      <Image
                        src={post.image}
                        alt={post.image_alt}
                        fill
                        sizes="64px"
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-serif text-sm font-semibold text-[#173F40] group-hover:underline leading-snug line-clamp-2">
                        {post.title}
                      </h3>
                      <div className="mt-1 inline-flex items-center gap-1.5 text-[11px] text-[#4b5856]">
                        <Calendar className="w-3 h-3" />
                        <span>{post.date}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
