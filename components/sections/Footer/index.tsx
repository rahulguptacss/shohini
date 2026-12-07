"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { FooterData, LinkType } from "../../types";

function renderSocial(name: string) {
  switch (name.toLowerCase()) {
    case "facebook":
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case "instagram":
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
          <rect width="18" height="18" x="3" y="3" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "linkedin":
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case "youtube":
    default:
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
          <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
        </svg>
      );
  }
}

export default function Footer({
  data,
  menuLinks,
  closeLabel,
}: {
  data: FooterData;
  menuLinks?: LinkType[];
  closeLabel: string;
}) {
  const navLinks = menuLinks ?? data.links;
  const [infoModal, setInfoModal] = useState<"privacy" | "disclaimer" | null>(
    null
  );

  return (
    <>
      <footer id="footer" className="bg-[#173F40] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-3.5">
          {/* Top Row: Brand | Links | Socials */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-3 border-b border-white/15">
            <div className="flex items-center gap-5">
              <Link href="/" className="flex items-center shrink-0">
                <img
                  src={data.logo}
                  alt={`${data.logo_text} ${data.logo_subtext}`}
                  className="h-14 sm:h-16 w-auto object-contain"
                />
              </Link>

              <span
                aria-hidden="true"
                className="hidden md:block h-7 w-px bg-white/25"
              />
            </div>

            <nav className="flex flex-wrap items-center justify-center gap-x-3.5 gap-y-2 sm:gap-x-6 text-[11px] sm:text-xs text-white/90 whitespace-nowrap">
              {navLinks.map((link) => {
                if (link.href === "#privacy" || link.href === "#disclaimer") {
                  return (
                    <button
                      key={link.name}
                      type="button"
                      onClick={() =>
                        setInfoModal(
                          link.href === "#privacy" ? "privacy" : "disclaimer"
                        )
                      }
                      className="hover:text-[#cfe2db] transition-colors cursor-pointer"
                    >
                      {link.name}
                    </button>
                  );
                }

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="hover:text-[#cfe2db] transition-colors"
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2.5 text-white/90">
              {data.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="w-9 h-9 rounded-full border border-white/25 bg-white/5 flex items-center justify-center hover:border-[#A8BDB0] hover:bg-[#A8BDB0] hover:text-[#173F40] hover:-translate-y-1 hover:scale-105 hover:shadow-md transition-all duration-200"
                >
                  {renderSocial(s.name)}
                </a>
              ))}
            </div>
          </div>

          {/* Bottom Centered Disclaimer & Copyright */}
          <div className="pt-3.5 text-center space-y-1.5">
            <p className="text-[11px] text-white/75 leading-relaxed max-w-3xl mx-auto">
              {data.disclaimer}
            </p>
            <p className="text-xs font-medium text-white/90 pt-1">
              {data.copyright}{" "}
              <a
                href={data.powered_by.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#A8BDB0] hover:text-white underline font-semibold transition-colors"
              >
                {data.powered_by.name}
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* Privacy / Disclaimer Info Modal */}
      <AnimatePresence>
        {infoModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setInfoModal(null)}
            className="fixed inset-0 z-50 bg-[#0d2224]/70 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl bg-[#fbfaf7] text-[#122728] p-6 sm:p-7 shadow-2xl border border-[#173F40]/15"
            >
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#173F40]/10">
                <h3 className="font-serif text-2xl font-semibold">
                  {infoModal === "privacy"
                    ? data.privacy_title
                    : data.disclaimer_title}
                </h3>
                <button
                  type="button"
                  onClick={() => setInfoModal(null)}
                  aria-label={closeLabel}
                  className="p-1.5 rounded-full hover:bg-[#A8BDB0] text-[#173F40] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="mt-4 text-sm text-[#3f4c4a] leading-relaxed">
                {infoModal === "privacy" ? data.privacy_body : data.disclaimer}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
