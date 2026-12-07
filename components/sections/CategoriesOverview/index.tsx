import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CategoryIcon } from "../Categories";
import type { CategoriesSectionData } from "../../types";

export default function CategoriesOverview({
  data,
  ctaText,
}: {
  data: CategoriesSectionData;
  ctaText: string;
}) {
  return (
    <section className="py-14 sm:py-18 bg-[#F7F4ED]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#3c5758] mb-3">
            <span className="w-10 h-px bg-[#173F40]/25" />
            <span>{data.eyebrow}</span>
            <span className="w-10 h-px bg-[#173F40]/25" />
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#173F40]">
            {data.page_title}{" "}
            <span className="italic font-medium">
              {data.page_title_highlight}
            </span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#354645]">
            {data.page_subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.items.map((item) => (
            <Link
              key={item.id}
              href={`/blog?category=${encodeURIComponent(item.title)}`}
              className="group relative overflow-hidden rounded-2xl border border-[#173F40]/12 bg-[#fbfaf7] hover:border-[#173F40]/35 p-6 flex flex-col justify-between shadow-xs hover:shadow-md transition-all"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-3 -right-3 w-28 h-16 rounded-tl-[56px] bg-[#A8BDB0]/35 group-hover:bg-[#A8BDB0]/55 transition-colors"
              />

              <div className="relative z-10 space-y-4">
                <CategoryIcon icon={item.icon} />
                <h2 className="font-serif text-2xl font-semibold text-[#173F40]">
                  {item.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#4b5856] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="relative z-10 mt-6 inline-flex items-center gap-2 text-xs font-semibold text-[#173F40]">
                <span>{ctaText}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
