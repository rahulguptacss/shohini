"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import type { HeaderData } from "../../types";

export default function Header({ data }: { data: HeaderData }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full border-t-[3px] border-[#A8BDB0] transition-all duration-200 h-[72px] flex items-center ${
          scrolled
            ? "bg-[#F7F4ED]/95 backdrop-blur-md border-b border-[#173F40]/12 shadow-sm"
            : "bg-[#F7F4ED] border-b border-[#173F40]/10"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center justify-between gap-6">
          {/* Left Brand Logo */}
          <Link href="/" className="flex items-center shrink-0">
            <img
              src={data.logo}
              alt={`${data.logo_text} ${data.logo_subtext}`}
              className="h-16 sm:h-[68px] w-auto object-contain"
            />
          </Link>

          {/* Center-Right Desktop Navigation (Slightly inward from right edge) */}
          <nav className="hidden lg:flex items-center gap-8 xl:gap-10 lg:mr-20 xl:mr-28">
            {data.links.map((link) => {
              const isActive = isRouteActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`group relative py-2 text-[14px] font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? "text-[#173F40]"
                      : "text-[#2c3c3a] hover:text-[#173F40]"
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive ? (
                    <motion.span
                      layoutId="shohini-nav-underline"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#173F40]"
                    />
                  ) : (
                    <span className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#173F40] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={data.menu_toggle_aria}
            aria-expanded={open}
            className="lg:hidden flex h-9 w-9 items-center justify-center rounded-lg border border-[#173F40]/20 bg-white text-[#173F40] cursor-pointer"
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-[#0d2224]/45 backdrop-blur-xs lg:hidden"
            />
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="fixed top-[78px] inset-x-4 z-50 rounded-2xl bg-[#fbfaf7] border border-[#173F40]/15 shadow-2xl p-5 lg:hidden"
            >
              <nav className="divide-y divide-[#173F40]/10">
                {data.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between py-3 text-sm font-medium ${
                      isRouteActive(link.href)
                        ? "text-[#173F40] font-semibold"
                        : "text-[#122728] hover:text-[#173F40]"
                    }`}
                  >
                    <span>{link.name}</span>
                    <ArrowRight className="w-4 h-4 text-[#173F40]" />
                  </Link>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
