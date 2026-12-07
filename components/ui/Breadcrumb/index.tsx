import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { common } from "../../types";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export default function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <div className="bg-[#eeeae0]/70 border-b border-[#173F40]/10">
      <nav
        aria-label="Breadcrumb"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center gap-2 text-xs"
      >
        <Link
          href="/"
          className="font-medium text-[#4b5856] hover:text-[#173F40] transition-colors"
        >
          {common.Breadcrumb.home_label}
        </Link>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <span key={item.label} className="inline-flex items-center gap-2">
              <ChevronRight className="w-3.5 h-3.5 text-[#173F40]/40 shrink-0" />
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="font-medium text-[#4b5856] hover:text-[#173F40] transition-colors"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="font-semibold text-[#173F40] truncate max-w-[240px] sm:max-w-md">
                  {item.label}
                </span>
              )}
            </span>
          );
        })}
      </nav>
    </div>
  );
}
