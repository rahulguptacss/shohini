import type { ReactNode } from "react";
import Header from "./sections/Header";
import Footer from "./sections/Footer";
import BackToTop from "./ui/BackToTop";
import { common } from "./types";

export default function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F7F4ED] text-[#122728]">
      <Header data={common.Header} />
      <main className="flex-1">{children}</main>
      <Footer
        data={common.Footer}
        menuLinks={common.Header.links}
        closeLabel={common.Header.close_aria}
      />
      <BackToTop data={common.BackToTop} />
    </div>
  );
}
