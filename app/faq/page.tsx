import type { ReactNode } from "react";
import SiteShell from "../../components/SiteShell";
import Breadcrumb from "../../components/ui/Breadcrumb";
import FaqSection from "../../components/sections/Faq";
import { pages, sections } from "../../components/types";

const sectionMap: Record<string, ReactNode> = {
  Faq: <FaqSection data={sections.faq} />,
};

export const metadata = {
  title: pages.faq.metadata.title,
  description: pages.faq.metadata.description,
};

export default function FaqPage() {
  return (
    <SiteShell>
      <Breadcrumb items={[{ label: pages.faq.title }]} />
      {pages.faq.components.map((block) => (
        <div key={block.key}>{sectionMap[block.component]}</div>
      ))}
    </SiteShell>
  );
}
