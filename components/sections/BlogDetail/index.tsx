"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bookmark,
  Calendar,
  Check,
  Clock,
  Info,
  Share2,
} from "lucide-react";
import { CategoryIcon } from "../Categories";
import type {
  ArticleData,
  BlogDetailLabels,
  CategoryItem,
  MeetShohiniSectionData,
} from "../../types";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function BlogDetail({
  article,
  related,
  popular,
  categories,
  author,
  disclaimerTitle,
  disclaimerText,
  labels,
}: {
  article: ArticleData;
  related: ArticleData[];
  popular: ArticleData[];
  categories: CategoryItem[];
  author: MeetShohiniSectionData;
  disclaimerTitle: string;
  disclaimerText: string;
  labels: BlogDetailLabels;
}) {
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard not available
    }
  };

  return (
    <div className="py-10 sm:py-12 bg-[#F7F4ED]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Main Article Column */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="lg:col-span-8"
          >
            {/* Category Pill Badge */}
            <Link
              href={`/blog?category=${encodeURIComponent(article.category)}`}
              className="inline-block rounded-full bg-[#173F40] text-white px-3.5 py-1 text-[11px] font-medium tracking-wide hover:bg-[#102e2f] transition-colors"
            >
              {article.category}
            </Link>

            {/* Editorial Title */}
            <h1 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#173F40] leading-[1.12]">
              {article.title}
            </h1>

            {/* Author & Meta Bar */}
            <div className="mt-4 pb-4 border-b border-[#173F40]/12 flex flex-wrap items-center justify-between gap-4 text-xs text-[#4b5856]">
              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <div className="flex items-center gap-2">
                  <div className="relative w-7 h-7 rounded-full overflow-hidden border border-[#173F40]/20 shrink-0">
                    <Image
                      src={author.image}
                      alt={author.image_alt}
                      fill
                      sizes="28px"
                      className="object-cover object-top"
                    />
                  </div>
                  <span className="font-medium text-[#173F40]">
                    {labels.by_prefix} {article.author}
                  </span>
                </div>

                <span aria-hidden="true" className="text-[#173F40]/25">
                  |
                </span>

                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#173F40]/70" />
                  <span>{article.date}</span>
                </span>

                <span aria-hidden="true" className="text-[#173F40]/25">
                  |
                </span>

                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#173F40]/70" />
                  <span>{article.read_time}</span>
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleShare}
                  aria-label={labels.share_aria}
                  title={copied ? labels.copied_label : labels.share_aria}
                  className="inline-flex items-center gap-1.5 p-2 rounded-lg hover:bg-[#A8BDB0]/25 text-[#173F40] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-[#173F40]" />
                  ) : (
                    <Share2 className="w-4 h-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setSaved((prev) => !prev)}
                  aria-label={labels.bookmark_aria}
                  className="p-2 rounded-lg hover:bg-[#A8BDB0]/25 text-[#173F40] transition-colors cursor-pointer"
                >
                  <Bookmark
                    className={`w-4 h-4 ${saved ? "fill-[#173F40]" : ""}`}
                  />
                </button>
              </div>
            </div>

            {/* Hero Article Image */}
            <div className="relative my-6 aspect-[16/9] w-full rounded-xl overflow-hidden border border-[#173F40]/12 bg-[#A8BDB0]/20 shadow-sm">
              <Image
                src={article.image}
                alt={article.image_alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover"
              />
            </div>

            {/* Italic Serif Lead Paragraph */}
            <p className="font-serif italic text-base sm:text-[17.5px] text-[#173F40] leading-relaxed mb-5">
              {article.lead_quote}
            </p>

            {/* Body Paragraphs */}
            <div className="space-y-4 text-sm sm:text-[15px] text-[#354645] leading-[1.75]">
              {article.full_content.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Sage-Tinted Callout Box */}
            <div className="mt-8 rounded-xl bg-[#A8BDB0]/25 border-l-4 border-[#173F40] px-5 py-4">
              <p className="font-serif italic font-semibold text-base sm:text-[17px] text-[#173F40]">
                {article.callout_title}
              </p>
              <p className="mt-1 font-serif italic text-sm text-[#354645]">
                {article.callout_text}
              </p>
            </div>
          </motion.article>

          {/* Right Sticky Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-[88px] space-y-6">
            {/* 1. About the Author Card */}
            <div className="rounded-2xl bg-[#A8BDB0]/25 border border-[#173F40]/12 p-5">
              <div className="flex items-start gap-4">
                <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-white shadow-sm shrink-0 bg-[#F7F4ED]">
                  <Image
                    src={author.image}
                    alt={author.image_alt}
                    fill
                    sizes="80px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-medium text-[#3c5758]">
                    {labels.about_author_label}
                  </div>
                  <h2 className="font-serif text-xl font-semibold text-[#173F40] leading-tight mt-0.5">
                    {labels.author_name}
                  </h2>
                  <div className="text-[11px] font-medium text-[#3c5758] mt-0.5">
                    {labels.author_degree}
                  </div>
                  <p className="mt-1.5 text-xs text-[#354645] leading-relaxed">
                    {author.description}
                  </p>
                  <Link
                    href={author.button_href}
                    className="mt-3.5 inline-flex items-center gap-2 rounded-lg bg-[#173F40] hover:bg-[#102e2f] text-white px-4 py-2 text-xs font-semibold transition-colors"
                  >
                    <span>{author.button_text}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* 2. Categories Card */}
            <div className="rounded-2xl bg-[#fbfaf7] border border-[#173F40]/12 p-5 shadow-xs">
              <h2 className="font-serif text-xl font-semibold text-[#173F40] pb-3 border-b border-[#173F40]/10">
                {labels.categories_title}
              </h2>
              <div className="mt-3 divide-y divide-[#173F40]/10">
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/blog?category=${encodeURIComponent(cat.title)}`}
                    className="group py-2.5 flex items-center justify-between gap-3 text-xs font-semibold text-[#173F40] hover:text-[#102e2f]"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <span className="scale-75 origin-left shrink-0">
                        <CategoryIcon icon={cat.icon} />
                      </span>
                      <span className="truncate">{cat.title}</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#173F40]/60 group-hover:translate-x-0.5 transition-transform shrink-0" />
                  </Link>
                ))}
              </div>
            </div>

            {/* 3. Popular Posts Card */}
            <div className="rounded-2xl bg-[#fbfaf7] border border-[#173F40]/12 p-5 shadow-xs">
              <h2 className="font-serif text-xl font-semibold text-[#173F40] pb-3 border-b border-[#173F40]/10">
                {labels.popular_posts_title}
              </h2>
              <div className="mt-3 divide-y divide-[#173F40]/10">
                {popular.map((post) => (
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

            {/* 4. Medical Disclaimer Card */}
            <div className="rounded-2xl bg-[#A8BDB0]/20 border border-[#173F40]/12 p-5">
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-[#173F40] shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-serif text-lg font-semibold text-[#173F40]">
                    {disclaimerTitle}
                  </h2>
                  <p className="mt-2 text-xs text-[#354645] leading-relaxed">
                    {disclaimerText}
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Articles Grid */}
        {related.length > 0 && (
          <div className="mt-12 pt-8 border-t border-[#173F40]/12">
            <h2 className="font-serif text-2xl sm:text-[26px] font-semibold text-[#173F40] mb-6">
              {labels.related_articles_title}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/blog/${rel.slug}`}
                  className="group rounded-xl bg-white border border-[#173F40]/12 hover:border-[#173F40]/35 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#A8BDB0]/25">
                    <Image
                      src={rel.image}
                      alt={rel.image_alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <h3 className="font-serif text-lg font-semibold text-[#173F40] leading-snug">
                      {rel.title}
                    </h3>
                    <div className="mt-4 flex items-center justify-between gap-2 text-xs text-[#4b5856]">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{rel.date}</span>
                      </span>
                      <span className="w-7 h-7 rounded-full bg-[#A8BDB0]/30 group-hover:bg-[#173F40] text-[#173F40] group-hover:text-white flex items-center justify-center transition-colors">
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
