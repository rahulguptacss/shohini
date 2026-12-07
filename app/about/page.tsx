import type { ReactNode } from "react";
import SiteShell from "../../components/SiteShell";
import Breadcrumb from "../../components/ui/Breadcrumb";
import AboutBio from "../../components/sections/AboutBio";
import AboutPillars from "../../components/sections/AboutPillars";
import { pages, sections } from "../../components/types";

const sectionMap: Record<string, ReactNode> = {
  AboutBio: (
    <AboutBio
      data={sections.meet_shohini}
      blogCtaText={sections.hero.button_text}
      contactEyebrow={sections.contact.eyebrow}
    />
  ),
  AboutPillars: <AboutPillars data={sections.meet_shohini} />,
};

export const metadata = {
  title: pages.about.metadata.title,
  description: pages.about.metadata.description,
};

export default function AboutPage() {
  return (
    <SiteShell>
      <Breadcrumb items={[{ label: pages.about.title }]} />
      {pages.about.components.map((block) => (
        <div key={block.key}>{sectionMap[block.component]}</div>
      ))}
    </SiteShell>
  );
}
