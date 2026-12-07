import type { ReactNode } from "react";
import SiteShell from "../../components/SiteShell";
import Breadcrumb from "../../components/ui/Breadcrumb";
import CategoriesOverview from "../../components/sections/CategoriesOverview";
import { pages, sections } from "../../components/types";

const sectionMap: Record<string, ReactNode> = {
  CategoriesOverview: (
    <CategoriesOverview
      data={sections.categories}
      ctaText={sections.hero.button_text}
    />
  ),
};

export const metadata = {
  title: pages.categories.metadata.title,
  description: pages.categories.metadata.description,
};

export default function CategoriesPage() {
  return (
    <SiteShell>
      <Breadcrumb items={[{ label: pages.categories.title }]} />
      {pages.categories.components.map((block) => (
        <div key={block.key}>{sectionMap[block.component]}</div>
      ))}
    </SiteShell>
  );
}
