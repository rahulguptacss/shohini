import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { MeetShohiniSectionData } from "../../types";

export default function AboutBio({
  data,
  blogCtaText,
  contactEyebrow,
}: {
  data: MeetShohiniSectionData;
  blogCtaText: string;
  contactEyebrow: string;
}) {
  return (
    <section className="py-12 sm:py-16 bg-gradient-to-b from-[#A8BDB0]/20 via-[#F7F4ED] to-[#F7F4ED] border-b border-[#173F40]/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Sticky Doctor Profile Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-[88px]">
            <div className="rounded-2xl bg-[#fbfaf7] border border-[#173F40]/12 p-4 sm:p-5 shadow-md">
              <div className="relative w-full aspect-[4/4.2] rounded-xl overflow-hidden bg-[#A8BDB0]/25">
                <Image
                  src={data.image}
                  alt={data.image_alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 400px"
                  className="object-cover object-top"
                />
              </div>

              <div className="pt-4 pb-1 text-center">
                <h2 className="font-serif text-2xl font-semibold text-[#173F40]">
                  {data.doctor_name}
                </h2>
                <p className="text-xs font-medium tracking-wide text-[#3c5758] mt-1">
                  {data.doctor_degree}
                </p>
              </div>

              <div className="mt-4 pt-4 border-t border-[#173F40]/10 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {data.highlights.map((item) => (
                  <div
                    key={item}
                    className="rounded-lg bg-[#A8BDB0]/25 px-3 py-2 flex items-center gap-2 text-[11px] font-medium text-[#173F40]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span className="leading-snug">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Editorial Biography */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#3c5758] mb-3">
                <span>{data.eyebrow}</span>
                <span className="w-16 h-px bg-[#173F40]/25" />
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#173F40] leading-[1.12]">
                {data.title}
              </h1>
            </div>

            <blockquote className="rounded-r-xl bg-[#fbfaf7] border-l-4 border-[#173F40] px-5 py-4 font-serif italic text-base sm:text-[17px] text-[#173F40] leading-relaxed shadow-xs">
              {data.description}
            </blockquote>

            <div className="space-y-4 text-sm sm:text-[15px] text-[#354645] leading-[1.75]">
              {data.extended_bio.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 rounded-lg bg-[#173F40] hover:bg-[#102e2f] text-white px-6 py-3 text-xs sm:text-[13px] font-semibold shadow-xs transition-colors"
              >
                <span>{blogCtaText}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-[#173F40]/25 bg-white hover:bg-[#A8BDB0]/25 text-[#173F40] px-6 py-3 text-xs sm:text-[13px] font-semibold transition-colors"
              >
                <span>{contactEyebrow}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
