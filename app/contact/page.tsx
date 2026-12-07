import type { ReactNode } from "react";
import SiteShell from "../../components/SiteShell";
import Breadcrumb from "../../components/ui/Breadcrumb";
import ContactSection from "../../components/sections/Contact";
import { pages, sections } from "../../components/types";

const sectionMap: Record<string, ReactNode> = {
  Contact: <ContactSection data={sections.contact} />,
};

export const metadata = {
  title: pages.contact.metadata.title,
  description: pages.contact.metadata.description,
};

export default function ContactPage() {
  return (
    <SiteShell>
      <Breadcrumb items={[{ label: pages.contact.title }]} />
      {pages.contact.components.map((block) => (
        <div key={block.key}>{sectionMap[block.component]}</div>
      ))}
    </SiteShell>
  );
}
